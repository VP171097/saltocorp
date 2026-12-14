/**
 * SaltoCorp resume upload receiver (Google Apps Script). NOT live - parked for later.
 * Saves the uploaded PDF to a Drive folder, logs a row in a sheet, emails HR.
 * Setup: see README.md in this folder.
 */
const FOLDER_ID = 'PASTE_DRIVE_FOLDER_ID';      // the "Resumes" folder
const SHEET_ID = 'PASTE_SHEET_ID';              // the "Applications" sheet (tab named Applications)
const NOTIFY_EMAIL = 'mail@saltocorp.com';
const MAX_BYTES = 5 * 1024 * 1024;

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.botcheck) return out({ ok: true });
    if (!d.name || !d.email || !d.file || !d.file.data) return out({ ok: false, error: 'Missing fields' });
    if (d.file.type !== 'application/pdf') return out({ ok: false, error: 'PDF only' });
    const bytes = Utilities.base64Decode(d.file.data);
    if (bytes.length > MAX_BYTES) return out({ ok: false, error: 'File too large (max 5 MB)' });

    const safe = String(d.name).replace(/[^\w\- ]/g, '').slice(0, 60);
    const blob = Utilities.newBlob(bytes, 'application/pdf', `${new Date().toISOString().slice(0, 10)} - ${safe} - ${d.role || 'General'}.pdf`);
    const file = DriveApp.getFolderById(FOLDER_ID).createFile(blob);

    SpreadsheetApp.openById(SHEET_ID).getSheetByName('Applications')
      .appendRow([new Date(), d.name, d.phone || '', d.email, d.jobType || '', d.role || '', file.getUrl()]);

    MailApp.sendEmail(NOTIFY_EMAIL, `New application: ${d.role || 'General'} (${d.name})`,
      `Name: ${d.name}\nPhone: ${d.phone || ''}\nEmail: ${d.email}\nRole: ${d.role || ''}\nResume: ${file.getUrl()}`);
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
