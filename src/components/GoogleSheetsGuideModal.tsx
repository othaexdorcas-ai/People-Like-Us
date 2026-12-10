/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Check, Copy, ExternalLink, Table, ShieldCheck, MessageCircle, AlertCircle, RefreshCw, Send } from 'lucide-react';
import { PLU_CONTACT } from '../types.ts';

interface GoogleSheetsGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentScriptUrl: string;
  onUpdateScriptUrl: (url: string) => void;
}

export const GoogleSheetsGuideModal: React.FC<GoogleSheetsGuideModalProps> = ({
  isOpen,
  onClose,
  currentScriptUrl,
  onUpdateScriptUrl
}) => {
  const [copiedScript, setCopiedScript] = useState(false);
  const [testUrl, setTestUrl] = useState(currentScriptUrl);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  if (!isOpen) return null;

  const appsScriptCode = `/**
 * People Like Us (PLU) - Official Google Sheets Webhook
 * Automatically appends website contact submissions into Google Sheets.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  // Wait up to 30 seconds for concurrent requests to prevent row overwriting
  lock.tryLock(30000);
  
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Auto-create column headers on row 1 if sheet is brand new
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Submission Date and Time",
        "Full Name",
        "Email Address",
        "Subject",
        "Message",
        "Submission Source"
      ]);
      // Style header row: PLU Navy background, bold white text
      sheet.getRange(1, 1, 1, 6)
        .setFontWeight("bold")
        .setBackground("#000078")
        .setFontColor("#FFFFFF");
    }
    
    var data = {};
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (parseErr) {
        data = e.parameter || {};
      }
    } else {
      data = e.parameter || {};
    }
    
    var fullName = (data.fullName || data.name || "").toString().trim();
    var email = (data.email || "").toString().trim();
    var subject = (data.subject || "").toString().trim();
    var message = (data.message || "").toString().trim();
    var source = (data.source || "PLU Website Contact Page").toString().trim();
    
    // Validate required fields
    if (!fullName || !email || !subject || !message) {
      return ContentService.createTextOutput(JSON.stringify({
        result: "error",
        error: "Missing required fields"
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Format timestamp in West Africa Time (GMT+1)
    var timestamp = Utilities.formatDate(new Date(), "GMT+1", "yyyy-MM-dd HH:mm:ss");
    
    // Append as a new distinct row (never overwriting previous entries)
    sheet.appendRow([
      timestamp,
      fullName,
      email,
      subject,
      message,
      source
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({
      result: "success",
      status: "success",
      message: "Row appended successfully",
      timestamp: timestamp,
      rowNumber: sheet.getLastRow()
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      result: "error",
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: "active",
    message: "PLU Google Sheets Webhook is active and listening for POST submissions."
  })).setMimeType(ContentService.MimeType.JSON);
}`;

  const copyScript = () => {
    navigator.clipboard.writeText(appsScriptCode);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2500);
  };

  const handleTestConnection = async () => {
    const target = testUrl.trim();
    if (!target) {
      setTestResult({
        success: false,
        message: 'Please paste your Google Apps Script Web App URL first.'
      });
      return;
    }

    if (!target.startsWith('https://script.google.com/macros/s/')) {
      setTestResult({
        success: false,
        message: 'Invalid URL. Must begin with https://script.google.com/macros/s/... and end with /exec'
      });
      return;
    }

    setTesting(true);
    setTestResult(null);

    try {
      const res = await fetch('/api/test-sheets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scriptUrl: target })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setTestResult({
          success: true,
          message: 'Connection verified! A test row was appended to your Google Sheet.'
        });
        onUpdateScriptUrl(target);
      } else {
        setTestResult({
          success: false,
          message: data.error || 'Failed to connect to Google Apps Script. Check permissions (Who has access: Anyone).'
        });
      }
    } catch (err: any) {
      setTestResult({
        success: false,
        message: `Network error: ${err.message}`
      });
    } finally {
      setTesting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn"
    >
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#000078]/15 flex flex-col">
        {/* Header */}
        <div className="sticky top-0 bg-[#000078] text-white px-6 py-5 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-[#33FF32]">
              <Table className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-white leading-tight">
                Google Sheets & WhatsApp Setup Guide
              </h2>
              <p className="text-xs text-white/70">
                Automated Row Creation, Data Sanitization & WhatsApp Handoff
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8 text-[#000078]">
          {/* Section: Live Endpoint Configuration & Test */}
          <div className="bg-[#EFEFFF] border border-[#000078]/20 rounded-xl p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#000078]">
                Active Web App Endpoint
              </span>
              <span className="text-xs font-medium px-2 py-0.5 rounded bg-white text-[#000078] border border-[#000078]/10">
                Step 5 & 6
              </span>
            </div>
            <p className="text-xs text-[#000078]/80 mb-4 leading-relaxed">
              Paste your deployed Google Apps Script Web App URL below to test and connect your Google Sheet.
            </p>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="url"
                value={testUrl}
                onChange={(e) => setTestUrl(e.target.value)}
                placeholder="https://script.google.com/macros/s/AKfycb.../exec"
                className="flex-1 px-3.5 py-2.5 text-xs font-mono bg-white border border-[#000078]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#000078]"
              />
              <button
                type="button"
                onClick={handleTestConnection}
                disabled={testing}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#33FF32] hover:bg-[#28e627] text-[#000078] rounded-lg transition-colors shrink-0 disabled:opacity-50"
              >
                {testing ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Testing...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Test & Save URL</span>
                  </>
                )}
              </button>
            </div>

            {testResult && (
              <div
                className={`mt-3 p-3 rounded-lg text-xs flex items-start gap-2 ${
                  testResult.success
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}
              >
                {testResult.success ? (
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                )}
                <span>{testResult.message}</span>
              </div>
            )}
          </div>

          {/* 6 Step Guide */}
          <div className="space-y-6">
            <h3 className="font-serif font-bold text-lg text-[#000078]">
              Step-by-Step Setup Instructions
            </h3>

            {/* Step 1 */}
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-[#000078] text-[#33FF32] flex items-center justify-center text-xs font-bold font-mono shrink-0 mt-0.5">
                1
              </span>
              <div>
                <h4 className="text-sm font-bold text-[#000078]">Create the Google Sheet</h4>
                <p className="text-xs text-[#000078]/80 mt-1 leading-relaxed">
                  Go to <a href="https://sheets.new" target="_blank" rel="noopener noreferrer" className="text-[#00BFBF] underline font-medium">sheets.new</a> to create a new spreadsheet. Name it <code className="bg-[#EFEFFF] px-1 rounded">People Like Us - Inquiries</code>.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-[#000078] text-[#00BFBF] flex items-center justify-center text-xs font-bold font-mono shrink-0 mt-0.5">
                2
              </span>
              <div>
                <h4 className="text-sm font-bold text-[#000078]">Add the Required Column Headings</h4>
                <p className="text-xs text-[#000078]/80 mt-1 leading-relaxed">
                  Row 1 will automatically be generated by our script, but you can also manually label columns A through F:
                </p>
                <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] font-mono text-[#000078]">
                  <span className="bg-[#EFEFFF] px-2 py-1 rounded border border-[#000078]/10">A: Submission Date and Time</span>
                  <span className="bg-[#EFEFFF] px-2 py-1 rounded border border-[#000078]/10">B: Full Name</span>
                  <span className="bg-[#EFEFFF] px-2 py-1 rounded border border-[#000078]/10">C: Email Address</span>
                  <span className="bg-[#EFEFFF] px-2 py-1 rounded border border-[#000078]/10">D: Subject</span>
                  <span className="bg-[#EFEFFF] px-2 py-1 rounded border border-[#000078]/10">E: Message</span>
                  <span className="bg-[#EFEFFF] px-2 py-1 rounded border border-[#000078]/10">F: Submission Source</span>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-[#000078] text-white flex items-center justify-center text-xs font-bold font-mono shrink-0 mt-0.5">
                3
              </span>
              <div className="w-full">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-[#000078]">Create the Google Apps Script</h4>
                  <button
                    onClick={copyScript}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold bg-[#000078] text-[#33FF32] rounded hover:bg-[#00005a] transition-colors"
                  >
                    {copiedScript ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedScript ? 'Copied Script!' : 'Copy Code'}</span>
                  </button>
                </div>
                <p className="text-xs text-[#000078]/80 mt-1 leading-relaxed">
                  In your Google Sheet, click <strong>Extensions &gt; Apps Script</strong>. Delete any starter code in the editor and paste this production-ready script:
                </p>
                <div className="mt-2 relative max-h-52 overflow-y-auto bg-[#00005a] text-white p-3 rounded-lg font-mono text-[11px] leading-relaxed">
                  <pre>{appsScriptCode}</pre>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-[#000078] text-[#33FF32] flex items-center justify-center text-xs font-bold font-mono shrink-0 mt-0.5">
                4
              </span>
              <div>
                <h4 className="text-sm font-bold text-[#000078]">Deploy as a Web App</h4>
                <ol className="list-decimal list-inside space-y-1 text-xs text-[#000078]/80 mt-1 leading-relaxed pl-1">
                  <li>In the Apps Script editor, click <strong>Deploy &gt; New deployment</strong>.</li>
                  <li>Click the gear icon next to "Select type" and select <strong>Web app</strong>.</li>
                  <li>Set <strong>Execute as:</strong> <code className="bg-[#EFEFFF] px-1 rounded">Me (your email)</code>.</li>
                  <li>Set <strong>Who has access:</strong> <code className="bg-[#EFEFFF] px-1 rounded font-bold">Anyone</code>. (Crucial: Allows the website form to submit).</li>
                  <li>Click <strong>Deploy</strong> and copy the <strong>Web App URL</strong> (ends in <code className="font-mono text-[11px]">/exec</code>).</li>
                </ol>
              </div>
            </div>

            {/* Step 5 */}
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-[#000078] text-[#00BFBF] flex items-center justify-center text-xs font-bold font-mono shrink-0 mt-0.5">
                5
              </span>
              <div>
                <h4 className="text-sm font-bold text-[#000078]">Configure the Endpoint in the Website</h4>
                <p className="text-xs text-[#000078]/80 mt-1 leading-relaxed">
                  You can paste the URL into the "Active Web App Endpoint" box at the top of this guide, or add it to your server's <code className="bg-[#EFEFFF] px-1 rounded">.env</code> file:
                </p>
                <code className="block mt-1 p-2 bg-[#EFEFFF] text-[#000078] font-mono text-xs rounded border border-[#000078]/15">
                  GOOGLE_SHEETS_SCRIPT_URL="https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec"
                </code>
              </div>
            </div>

            {/* Step 6 */}
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-[#000078] text-white flex items-center justify-center text-xs font-bold font-mono shrink-0 mt-0.5">
                6
              </span>
              <div>
                <h4 className="text-sm font-bold text-[#000078]">Confirm Google Sheets + WhatsApp Handoff</h4>
                <p className="text-xs text-[#000078]/80 mt-1 leading-relaxed">
                  Submit the contact form. The website confirms row creation in Google Sheets, then opens WhatsApp with the pre-filled message ready to deliver to <strong>{PLU_CONTACT.phoneDisplay} ({PLU_CONTACT.whatsappInternational})</strong>!
                </p>
              </div>
            </div>
          </div>

          {/* Section: Future WhatsApp Business Platform API Notice */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-[#000078]" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#000078]">
                WhatsApp Business Platform / Cloud API (Optional Future Expansion)
              </h4>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              The current integration utilizes standard WhatsApp Click-to-Chat (<code className="font-mono text-[11px]">https://wa.me/{PLU_CONTACT.whatsappRaw}</code>), which opens WhatsApp directly on the visitor's device with their inquiry pre-filled.
            </p>
            <p className="text-xs text-slate-700 leading-relaxed">
              If automatic background notifications directly to the business phone without visitor confirmation are required in the future:
            </p>
            <ul className="list-disc list-inside text-xs text-slate-600 pl-2 space-y-1">
              <li>Register on Meta for Developers & create a WhatsApp Business Cloud app.</li>
              <li>Store your system access token securely in server environment variables (never in frontend code).</li>
              <li>Trigger template messages via Meta's Graph API (<code className="font-mono text-[11px]">graph.facebook.com/v18.0/PHONE_NUMBER_ID/messages</code>) inside the server's <code className="font-mono text-[11px]">/api/contact</code> handler.</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-[#EFEFFF] border-t border-[#000078]/10 px-6 py-4 flex items-center justify-between">
          <span className="text-xs text-[#000078]/70">
            Verified for: {PLU_CONTACT.businessName}
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-[#000078] bg-white hover:bg-slate-50 border border-[#000078]/20 rounded-lg transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
