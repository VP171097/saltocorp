# Resume PDF uploads via Google Drive (parked, not live)

Nothing in this folder is built or deployed.

## One-time setup (about 5 minutes, in the company Google account)
1. Drive: create a folder "Resumes" and copy its ID (the end of the folder URL).
2. Create a Google Sheet with a tab named `Applications`; header row: Date, Name, Phone, Email, Job type, Role, Resume link. Copy the sheet ID from its URL.
3. Go to script.google.com, New project, paste `Code.gs`, fill in FOLDER_ID and SHEET_ID.
4. Deploy, New deployment, type Web app, Execute as: Me, Who has access: Anyone. Authorise when asked. Copy the web app URL.

## Turning it on later
- Add the web app URL as `PUBLIC_RESUME_UPLOAD_URL`.
- In `src/components/ContactForm.astro` (career mode) replace the "Resume (Drive link)" field with a PDF file input (`accept="application/pdf"`, max 5 MB), and in `src/scripts/main.ts` read the file as base64 and POST JSON `{name, phone, email, jobType, role, botcheck, file:{type,data}}` to that URL instead of the mail endpoint.
- Limits: PDF only, 5 MB. Files are private to the Drive folder's sharing list.
