# Contact form → Google Sheet + Email (Google Apps Script)

1. Create a new Google Sheet (e.g. "Stoneman Website Enquiries").
2. In the Sheet: **Extensions → Apps Script**. Delete the sample code and paste `Code.gs`.
3. Change `NOTIFY_EMAIL` if enquiries should go to a different inbox.
4. Click **Deploy → New deployment → Select type: Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Authorise the permissions (Sheets + Gmail) and copy the **Web app URL** (ends in `/exec`).
6. In the website project, create a file `.env` (copy `.env.example`) and set:
   `VITE_GAS_URL=https://script.google.com/macros/s/XXXX/exec`
7. On Vercel: **Project → Settings → Environment Variables** → add `VITE_GAS_URL` with the same URL, then redeploy.

Each submission adds a row to the "Enquiries" tab and sends an email with Reply-To set to the customer.
If you edit `Code.gs` later, use **Deploy → Manage deployments → Edit → New version** so the same URL keeps working.
