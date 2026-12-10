# People Like Us (PLU) — Official Website

> **"We Think With Data."**
> A premium, classic, professional website for **People Like Us (PLU)**, the premier community for data analysts.

---

## 1. Verified Official Business Contact Details

- **Business Name**: People Like Us (PLU)
- **Official Phone Number**: `08131326315` (Clickable via `tel:+2348131326315`)
- **Official WhatsApp Number**: `+2348131326315` (Clickable via `https://wa.me/2348131326315`)
- **Official Email**: `info@peoplelikeus.org`
- **Pan-African Community Hubs**: Lagos, Nigeria · Cameroon · Rwanda

---

## 2. Google Sheets & WhatsApp Integration Workflow

The contact form implements an automated, secure multi-step sequence:

```
[ Visitor fills contact form ]
             ↓
[ Client-side & Server-side Validation ]
             ↓
[ Express Backend Proxy (/api/contact) ]
             ↓
[ Google Apps Script Web App Endpoint ]
             ↓
[ Appends New Row to Google Sheet (Never overwrites) ]
             ↓
[ Confirms Row Creation to Website ]
             ↓
[ Success Banner Renders + WhatsApp Opens with Pre-filled Message ]
             ↓
[ Visitor reviews inquiry & taps Send in WhatsApp (+2348131326315) ]
```

*Note: If the Google Sheets operation fails or the endpoint is unavailable, the website displays an actionable error message and does **not** falsely claim success or redirect to WhatsApp.*

---

## 3. Google Sheets Integration Setup Guide

Follow these 6 steps to link your Google Sheet:

### Step 1: Create the Google Sheet
1. Visit [sheets.new](https://sheets.new) in your web browser.
2. Title the sheet: `People Like Us - Inquiries`.

### Step 2: Column Headings
Ensure Row 1 has these exact column headings (the script will also create and format them automatically if the sheet is blank):

| Column A | Column B | Column C | Column D | Column E | Column F |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Submission Date and Time** | **Full Name** | **Email Address** | **Subject** | **Message** | **Submission Source** |

### Step 3: Create the Google Apps Script
1. Inside your Google Sheet, click **Extensions &gt; Apps Script**.
2. Delete any boilerplate code and paste the following production script:

```javascript
/**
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
        error: "Missing required fields (fullName, email, subject, message)"
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Timestamp in West Africa Time (GMT+1)
    var timestamp = Utilities.formatDate(new Date(), "GMT+1", "yyyy-MM-dd HH:mm:ss");
    
    // Append as a new separate row (never overwrites previous entries)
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
}
```

### Step 4: Deploy as a Web App
1. Click the blue **Deploy** button at top right &rarr; **New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Fill in:
   - **Description**: `PLU Contact Form Webhook`
   - **Execute as**: `Me (your Google email)`
   - **Who has access**: `Anyone` *(Crucial: allows the website form to submit)*
4. Click **Deploy**. Authorize Google permissions if prompted.
5. Copy the **Web App URL** (format: `https://script.google.com/macros/s/AKfycb.../exec`).

### Step 5: Configure the Endpoint in the Website
Add the Web App URL to your environment variables:
```bash
# In .env file
GOOGLE_SHEETS_SCRIPT_URL="https://script.google.com/macros/s/YOUR_DEPLOYED_ID/exec"
```
Or paste it directly into the **Google Sheets Setup** modal on the Contact page.

### Step 6: Test Submissions
1. In the **Google Sheets Setup** modal on the website, click **"Test & Save URL"**.
2. Check your Google Sheet: a diagnostic row will appear immediately.
3. Submit a real inquiry from the contact form:
   - Check that a new row is appended with the timestamp, name, email, subject, message, and source.
   - Verify that multiple submissions create sequential rows without overwriting.
   - Verify that WhatsApp automatically opens with the pre-filled inquiry.

---

## 4. WhatsApp Handoff Details

When a submission is saved to Google Sheets, the website generates a click-to-chat URL:
```
https://wa.me/2348131326315?text=Hello%20People%20Like%20Us%20(PLU)...
```

The pre-filled message format:
```
Hello People Like Us (PLU),

My name is [Full Name].
Email: [Email Address]
Subject: [Subject]

Message:
[Message]

(Submitted via PLU Website Contact Form — Saved to Google Sheet)
```

The visitor reviews the pre-composed message and taps **Send** in WhatsApp to deliver it directly to `+2348131326315`.

### Optional Future Expansion: WhatsApp Business Platform / Cloud API
If automated background notifications directly to business phone numbers are required in the future without visitor manual confirmation:
1. Register a Meta Developer account and set up a **WhatsApp Business Cloud API** app.
2. Generate a permanent System User Access Token.
3. Store the token in server environment variables (e.g. `WHATSAPP_CLOUD_API_TOKEN`). Never expose tokens in frontend code.
4. Call `POST https://graph.facebook.com/v18.0/PHONE_NUMBER_ID/messages` inside the backend `server.ts` handler to transmit approved WhatsApp templates automatically.

---

## 5. Running the Application

### Development (Full-Stack Express + Vite)
```bash
npm run dev
```
Starts full-stack Express server on port 3000 with Vite middleware mounted.

### Production Build
```bash
npm run build
npm run start
```
Compiles optimized production bundle into `dist` and serves via Express.
