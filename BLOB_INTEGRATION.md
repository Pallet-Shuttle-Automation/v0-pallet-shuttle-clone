# RFI Form - Vercel Blob Storage Integration

## Overview

The RFI form has been updated to:
1. **Upload the generated Excel file** to Vercel Blob Storage (get a public URL)
2. **Upload user attachments** to Vercel Blob Storage (get public URLs)
3. **Download the Excel file** to the user's machine (original behavior maintained)
4. **Send all file URLs + form data** to Power Automate webhook

## How It Works

### Flow Diagram

```
User Submits Form
    ↓
Upload Project Files → Vercel Blob (get URLs)
    ↓
Generate Excel File
    ↓
Upload Excel → Vercel Blob (get URL)
    ↓
Download Excel to User (browser download)
    ↓
Send to Power Automate (form data + all file URLs)
```

## Components Changed

### 1. **New Utility: `/lib/blob-upload.ts`**
- Handles uploading files to Vercel Blob Storage
- Returns public URL and filename for each file
- Used by both the form component and API endpoints

### 2. **New API Endpoint: `/api/upload`**
- Accepts file uploads via FormData
- Uploads to Vercel Blob Storage
- Returns JSON with URL and filename

### 3. **Updated API: `/api/rfi/route.ts`**
- Uploads generated Excel file to Vercel Blob
- Includes `excelFileUrl` in webhook data sent to Power Automate
- Includes `attachmentUrls` array in webhook data
- Still returns Excel file for browser download (no change to user experience)

### 4. **Updated Form: `/components/rfi-form.tsx`**
- Uploads each attached file to Blob Storage before form submission
- Collects all file URLs and passes to RFI API
- Still downloads Excel file when API responds

## Power Automate Webhook Data

The webhook now receives the following structure:

```json
{
  "formType": "RFI",
  "respondentType": "...",
  "contactName": "...",
  "email": "...",
  // ... all other form fields ...
  "submittedAt": "2026-06-16T10:30:00.000Z",
  "excelFileUrl": "https://blob.vercelusercontent.com/...",
  "attachmentNames": "file1.pdf, file2.dwg, ...",
  "attachmentUrls": [
    {
      "url": "https://blob.vercelusercontent.com/...",
      "filename": "file1.pdf"
    },
    {
      "url": "https://blob.vercelusercontent.com/...",
      "filename": "file2.dwg"
    }
  ]
}
```

## Environment Variables Required

Add these to your Vercel project settings (Settings → Environment Variables):

- `BLOB_READ_WRITE_TOKEN` - Auto-added by Vercel Blob integration (should already exist)
- `RFI_WEBHOOK_URL` - Your Power Automate webhook URL (if using webhook)

## File Access & Security

- All files uploaded to Vercel Blob are **public** (accessible via their URLs)
- This allows Power Automate and external recipients to download files via direct links
- Files are stored with timestamped names to prevent collisions
- Files remain accessible until manually deleted from Blob Storage
- To restrict access, implement authentication/authorization in your application layer

## Testing the Integration

1. Fill out the RFI form
2. Attach project files (PDFs, drawings, etc.)
3. Submit the form
4. The Excel file will:
   - Upload to Blob Storage
   - Download to your computer
5. Project files will:
   - Upload to Blob Storage
   - URLs sent to Power Automate

Check Power Automate logs to verify webhook data includes file URLs.

## Troubleshooting

### Files not uploading to Blob?
- Verify `BLOB_READ_WRITE_TOKEN` is set in environment variables
- Check Vercel Blob integration is connected in Settings

### Webhook not receiving file URLs?
- Ensure `RFI_WEBHOOK_URL` environment variable is set
- Check Power Automate webhook logs for incoming data
- Look at browser console for any upload errors

### Excel file not downloading?
- The API still returns the file for download (behavior unchanged)
- Check browser downloads folder
- Verify no ad blockers are interfering

## No Changes Required For

- Form validation logic
- Excel file formatting and styling
- User UI/UX experience
- File attachment limits or accepted file types
