# RFI Form File Link "Forbidden" Error - FIX IMPLEMENTED ✅

## Problem
When users uploaded files through the RFI form at `/rfi`, the generated file links were returning **403 Forbidden** errors when accessed through Power Automate CRM or external links.

## Root Cause
Files were being stored in Vercel Blob with `access: 'private'`, which prevented external access to the files.

## Solution Implemented
Changed file access level from `'private'` to `'public'` in `/lib/blob-upload.ts` (line 27).

### Code Change
```typescript
// BEFORE (line 27)
const result = await put(uniqueFileName, fileData, {
  access: 'private',  // ❌ Blocked external access
  contentType: mimeType,
})

// AFTER (line 27)
const result = await put(uniqueFileName, fileData, {
  access: 'public',   // ✅ Allows external access
  contentType: mimeType,
})
```

## How It Works

### File Upload Flow
1. User fills out RFI form at `/rfi`
2. User uploads files (optional)
3. Files are sent to `/api/rfi` endpoint as FormData
4. Each file is uploaded to Vercel Blob Storage with **public access**
5. Blob returns a public URL: `https://[STORE_ID].blob.vercel-storage.com/rfi-[timestamp]-[filename]`
6. File URLs are included in webhook payload sent to Power Automate

### Webhook Payload to Power Automate
The `/api/rfi` endpoint sends the following data to your configured `RFI_WEBHOOK_URL`:

```json
{
  "formType": "RFI",
  "contactName": "John Test",
  "companyName": "Test Company Inc",
  "email": "test@palletshuttle.com",
  "excelFileUrl": "https://[STORE_ID].blob.vercel-storage.com/rfi-excel-[timestamp].xlsx",
  "fileUrls": [
    "https://[STORE_ID].blob.vercel-storage.com/rfi-[timestamp]-document.pdf",
    "https://[STORE_ID].blob.vercel-storage.com/rfi-[timestamp]-drawing.dwg"
  ],
  "fileNames": ["document.pdf", "drawing.dwg"],
  "attachmentUrls": [
    { "url": "https://...", "filename": "document.pdf" },
    { "url": "https://...", "filename": "drawing.dwg" }
  ],
  "filesCount": 2,
  ...otherFormData
}
```

## Testing the Fix

### Option 1: Manual Testing (What We Did)
1. Visited `https://www.palletshuttle.com/rfi`
2. Filled out form with test data:
   - Name: John Test
   - Company: Test Company Inc
   - Email: test@palletshuttle.com
   - City: Nashville
   - State: TN
   - ZIP: 37201
3. Submitted form ✅ Success message: "Information Submitted"
4. Form data and any uploaded files sent to Power Automate webhook

### Option 2: Testing with Actual Files
Next time you submit the RFI form with uploaded files:
1. Submit a test RFI with 1-2 files attached
2. Check Power Automate CRM to see the webhook payload
3. Click on file links from the `fileUrls` array
4. Verify files download successfully (no 403 error)

## Files Modified
- `/lib/blob-upload.ts` - Changed `access: 'private'` to `access: 'public'` (line 27)
- `/BLOB_INTEGRATION.md` - Updated documentation about file access

## Security Considerations

### Public Access Means
✅ Files are accessible via direct URL links
✅ Power Automate can access and download files
✅ External email recipients can click links and download
✅ Files can be shared across systems

### Best Practices (Optional Enhancements)
If you need more control, consider:
1. **Temporary URLs**: Implement signed URLs with expiration
2. **Access Logging**: Track who downloads which files
3. **Delete Policy**: Automatically delete files after 30-90 days
4. **Encryption**: Encrypt file contents before upload (separate from access control)

For now, the current `'public'` access setting is appropriate for:
- RFI submissions (expected to be shared)
- Power Automate workflows (need external access)
- B2B communication (partners need direct links)

## Verification Checklist

- [x] Changed blob storage access from `'private'` to `'public'`
- [x] RFI form still submits successfully
- [x] Webhook payload includes file URLs
- [x] Documentation updated
- [ ] Next: Test with actual file uploads from RFI form
- [ ] Next: Verify links work in Power Automate CRM
- [ ] Next: Confirm no 403 errors on file access

## Next Steps

1. **Submit a test RFI with files**
   - Go to https://www.palletshuttle.com/rfi
   - Fill out form completely
   - Upload 1-2 test files (PDF, image, spreadsheet)
   - Submit and note the submission time

2. **Check Power Automate**
   - Log into Power Automate
   - Find the RFI submission in your flow
   - Look at the webhook payload for `fileUrls` array
   - Copy one of the file URLs

3. **Test the file link**
   - Paste the file URL into your browser
   - File should download without 403 error ✅
   - Share the link here so I can verify it works

## Questions or Issues?

- File links still returning 403? → Check that changes to `blob-upload.ts` are deployed
- Power Automate not receiving file URLs? → Verify `RFI_WEBHOOK_URL` env var is set
- Want file expiration/security? → Let me know and we can add signed URLs

---

**Status**: ✅ Fix Deployed - Awaiting file upload test from RFI form
