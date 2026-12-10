/**
 * Stewart Team website leads -> "Website Leads" Google Sheet + email alert.
 *
 * SETUP (one time, about 5 minutes):
 * 1. Open the "Website Leads" Google Sheet.
 * 2. Extensions > Apps Script. Delete what's there and paste this whole file. Save.
 * 3. Deploy > New deployment > Select type: Web app.
 *      Execute as: Me
 *      Who has access: Anyone
 *    Click Deploy, approve the permissions, and copy the Web app URL.
 * 4. Send that URL to Claude (or paste it into LEADS_URL at the top of assets/site.js).
 *
 * To change who gets the email alerts, edit NOTIFY_TO below, then
 * Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy.
 */

const NOTIFY_TO = 'kevin@stewartteam.com, adriana@stewartteam.com';
const SHEET_NAME = 'Leads';

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Spam trap: real visitors never see or fill the "website" field.
    if (d.website) return ok_();

    const clean = v => {
      let s = String(v == null ? '' : v).slice(0, 2000);
      // Stop anything that looks like a spreadsheet formula from running.
      if (/^[=+\-@]/.test(s)) s = "'" + s;
      return s;
    };

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
    sheet.appendRow([
      new Date(),
      clean(d.form),
      clean(d.name),
      clean(d.email),
      clean(d.phone),
      clean(d.property),
      clean(d.details),
      clean(d.message),
      clean(d.page),
      d.consent ? 'Yes' : 'No',
      'New',
      '',
      ''
    ]);

    const lines = [
      'New website lead: ' + clean(d.form),
      '',
      'Name: ' + clean(d.name),
      'Email: ' + clean(d.email),
      'Phone: ' + clean(d.phone),
      d.property ? 'Property / open house: ' + clean(d.property) : '',
      d.details ? 'Details: ' + clean(d.details) : '',
      d.message ? 'Message: ' + clean(d.message) : '',
      'Consent to texts & calls: ' + (d.consent ? 'Yes' : 'No'),
      'Page: ' + clean(d.page),
      '',
      'All leads: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl()
    ].filter(Boolean);

    MailApp.sendEmail({
      to: NOTIFY_TO,
      replyTo: d.email ? clean(d.email) : undefined,
      subject: 'Website lead: ' + clean(d.form) + ' - ' + clean(d.name),
      body: lines.join('\n')
    });

    return ok_();
  } catch (err) {
    console.error(err);
    return ContentService.createTextOutput(JSON.stringify({ ok: false }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function ok_() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
