# Yatruno School Registration – Google Sheets Setup

The School Registration page submits directly to a Google Apps Script web app. The script appends each registration to a private Google Sheet. Visitors fill in the Yatruno website form; they do not open Google Forms or Google Sheets.

## 1. Create the destination Google Sheet

1. Create a new Google Sheet, for example `Yatruno School Registrations`.
2. Keep the sheet private. Do not share the spreadsheet publicly.
3. Open **Extensions → Apps Script** from that spreadsheet.

## 2. Add the Apps Script

1. Open `google-apps-script/Code.gs` from this project.
2. Copy its complete contents into the Apps Script editor, replacing the starter function.
3. Save the project.

The script creates a tab named `School Registrations` and adds column headers automatically when the first valid registration arrives.

## 3. Deploy as a Web App

1. In Apps Script, choose **Deploy → New deployment**.
2. Select the deployment type **Web app**.
3. Set **Execute as** to **Me**.
4. Set **Who has access** to **Anyone** so schools can submit without signing in.
5. Deploy and approve the requested Google permissions.
6. Copy the Web App URL ending in `/exec`.

The URL is a public submission endpoint. The sheet itself should remain private. Anyone who obtains the endpoint can attempt to submit data, so keep the Apps Script validation and honeypot in place and review registrations periodically. If your Google Workspace administrator does not allow anonymous web apps, use an organisation-approved deployment option.

## 4. Configure the React app

1. In the project root, create a file named `.env`.
2. Add the deployment URL:

```env
VITE_SCHOOL_REGISTRATION_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

3. Replace the example URL with the exact `/exec` URL copied from Apps Script.
4. Restart the Vite development server after changing `.env`:

```bash
npm run dev
```

For production, configure the same `VITE_SCHOOL_REGISTRATION_SCRIPT_URL` environment variable in your hosting provider, then rebuild/redeploy the frontend.

## 5. Test the submission

1. Open `/school-registration` on your website.
2. Submit a test school registration using a test email and mobile number.
3. Check the `School Registrations` tab in your Google Sheet.
4. Confirm the row appears with a submission timestamp and status `New`.

## Data columns stored

Submitted At, School Name, Board, Board (Other), State, City, Official School Email, School Contact Number, Principal / Coordinator Name, Coordinator Mobile Number, Coordinator Designation, Designation (Other), Authorised Submitter, Status.

## Important privacy note

The form collects school and staff contact information. Restrict access to the Google Sheet to authorised Yatruno administrators, do not publish the sheet, and explain to schools how their details will be used. The site form does not automatically publish personal mobile numbers in the public directory.
