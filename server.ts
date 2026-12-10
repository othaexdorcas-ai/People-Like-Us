/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

// Middleware for parsing JSON and form bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let runtimeGoogleScriptUrl: string = process.env.GOOGLE_SHEETS_SCRIPT_URL || 'https://script.google.com/macros/s/AKfycbzgX5EcbYzas_2-6fuoTmd_izh5DKMhISnMXXnJzP9hamX_gkXjQuVuOgI6_6tEUGh1CQ/exec';

// Official PLU Contact constants
const OFFICIAL_WHATSAPP_NUMBER = '+2348131326315';
const OFFICIAL_WHATSAPP_DIGITS = '2348131326315';
const OFFICIAL_PHONE_NUMBER = '08131326315';

/**
 * Health and Configuration Check
 */
app.get('/api/config', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    googleSheetsConfigured: Boolean(runtimeGoogleScriptUrl || process.env.GOOGLE_SHEETS_SCRIPT_URL),
    configuredUrl: runtimeGoogleScriptUrl
      ? `${runtimeGoogleScriptUrl.substring(0, 35)}...`
      : null,
    phone: OFFICIAL_PHONE_NUMBER,
    whatsapp: OFFICIAL_WHATSAPP_NUMBER
  });
});

/**
 * Configure or Update Google Sheets Web App URL at runtime
 */
app.post('/api/config/sheets-url', (req: Request, res: Response): void => {
  const { scriptUrl } = req.body;
  if (!scriptUrl || typeof scriptUrl !== 'string') {
    res.status(400).json({ success: false, error: 'A valid Google Apps Script URL is required.' });
    return;
  }

  const cleanUrl = scriptUrl.trim();
  if (!cleanUrl.startsWith('https://script.google.com/macros/s/')) {
    res.status(400).json({
      success: false,
      error: 'Invalid Google Apps Script URL. Expected format: https://script.google.com/macros/s/.../exec'
    });
    return;
  }

  runtimeGoogleScriptUrl = cleanUrl;
  res.json({
    success: true,
    message: 'Google Sheets Web App URL updated successfully.',
    googleSheetsConfigured: true
  });
});

/**
 * Test Google Sheets Web App Endpoint
 */
app.post('/api/test-sheets', async (req: Request, res: Response): Promise<void> => {
  try {
    const targetUrl = (req.body.scriptUrl || runtimeGoogleScriptUrl || process.env.GOOGLE_SHEETS_SCRIPT_URL || '').trim();

    if (!targetUrl) {
      res.status(400).json({
        success: false,
        error: 'No Google Apps Script URL provided. Please enter or configure your Web App URL.'
      });
      return;
    }

    if (!targetUrl.startsWith('https://script.google.com/macros/s/')) {
      res.status(400).json({
        success: false,
        error: 'Invalid URL. Must be a Google Apps Script Web App URL ending in /exec.'
      });
      return;
    }

    const testPayload = {
      fullName: 'PLU Connection Test',
      email: 'test@peoplelikeus.org',
      subject: 'Google Sheets Integration Health Check',
      message: 'Verifying automated row creation and column mapping from PLU website.',
      source: 'PLU Website Diagnostic Test'
    };

    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(testPayload),
      redirect: 'follow'
    });

    const text = await response.text();
    let data: any = {};
    try {
      data = JSON.parse(text);
    } catch {
      data = { rawText: text };
    }

    if (response.ok && (data.result === 'success' || data.status === 'success' || text.includes('success'))) {
      runtimeGoogleScriptUrl = targetUrl;
      res.json({
        success: true,
        message: 'Successfully verified! Test row appended to Google Sheet.',
        details: data
      });
    } else {
      res.status(502).json({
        success: false,
        error: data.error || data.message || `Endpoint returned status ${response.status}: ${text.slice(0, 200)}`
      });
    }
  } catch (err: any) {
    res.status(500).json({
      success: false,
      error: `Network error reaching Google Apps Script: ${err.message}`
    });
  }
});

/**
 * Main Contact Form Submission Endpoint
 * 1. Validates and sanitizes data on server side
 * 2. Forwards to Google Apps Script Web App
 * 3. Confirms row saved in Google Sheet
 * 4. Prepares WhatsApp pre-filled chat link
 */
app.post('/api/contact', async (req: Request, res: Response): Promise<void> => {
  try {
    const { fullName, email, subject, message, scriptUrl } = req.body;

    // Server-side validation
    const cleanName = typeof fullName === 'string' ? fullName.trim() : '';
    const cleanEmail = typeof email === 'string' ? email.trim() : '';
    const cleanSubject = typeof subject === 'string' ? subject.trim() : '';
    const cleanMessage = typeof message === 'string' ? message.trim() : '';

    if (!cleanName || cleanName.length < 2) {
      res.status(400).json({ success: false, error: 'Full name is required (minimum 2 characters).' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!cleanEmail || !emailRegex.test(cleanEmail)) {
      res.status(400).json({ success: false, error: 'A valid email address is required.' });
      return;
    }

    if (!cleanSubject || cleanSubject.length < 3) {
      res.status(400).json({ success: false, error: 'Subject is required (minimum 3 characters).' });
      return;
    }

    if (!cleanMessage || cleanMessage.length < 10) {
      res.status(400).json({ success: false, error: 'Message is required (minimum 10 characters).' });
      return;
    }

    // Determine target Google Apps Script URL
    const targetUrl = (scriptUrl || runtimeGoogleScriptUrl || process.env.GOOGLE_SHEETS_SCRIPT_URL || '').trim();

    if (!targetUrl) {
      res.status(422).json({
        success: false,
        requiresSetup: true,
        error: "We couldn't process your enquiry at the moment. Please try again."
      });
      return;
    }

    const now = new Date();
    // Format timestamp in West Africa Time (GMT+1)
    const timestampFormatted = now.toLocaleString('en-GB', {
      timeZone: 'Africa/Lagos',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });

    const sheetPayload = {
      timestamp: timestampFormatted,
      fullName: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
      source: 'PLU Website Contact Page'
    };

    // Forward to Google Apps Script Web App
    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(sheetPayload),
      redirect: 'follow'
    });

    const responseText = await response.text();
    let resultData: any = {};
    try {
      resultData = JSON.parse(responseText);
    } catch {
      resultData = { rawText: responseText };
    }

    // Verify Google Sheets confirmation
    const isSuccess = response.ok && (
      resultData.result === 'success' ||
      resultData.status === 'success' ||
      responseText.includes('success')
    );

    if (!isSuccess) {
      const errorMsg = resultData.error || resultData.message || `Google Apps Script returned status ${response.status}`;
      res.status(502).json({
        success: false,
        error: "We couldn't process your enquiry at the moment. Please try again."
      });
      return;
    }

    // Build pre-filled WhatsApp message formatted cleanly
    const whatsappText = [
      'Hello People Like Us (PLU),',
      '',
      `My name is ${cleanName}.`,
      `Email: ${cleanEmail}`,
      `Subject: ${cleanSubject}`,
      '',
      'Message:',
      cleanMessage,
      '',
      '(Submitted via PLU Website Contact Form)'
    ].join('\n');

    const whatsappUrl = `https://wa.me/${OFFICIAL_WHATSAPP_DIGITS}?text=${encodeURIComponent(whatsappText)}`;

    res.json({
      success: true,
      message: 'Submission successfully received.',
      timestamp: timestampFormatted,
      submission: {
        fullName: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        message: cleanMessage
      },
      whatsapp: {
        number: OFFICIAL_WHATSAPP_NUMBER,
        formattedMessage: whatsappText,
        url: whatsappUrl
      }
    });

  } catch (err: any) {
    res.status(500).json({
      success: false,
      error: `Server encountered an error while processing submission: ${err.message}`
    });
  }
});

// Mount Vite in dev or static files in production
async function start() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PLU Full-Stack Server running on http://0.0.0.0:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
