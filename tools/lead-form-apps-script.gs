/**
 * Sasco Studios lead form -> Google Sheet + email.
 * Paste this into the Apps Script editor of the Google Sheet that should hold the leads
 * (Extensions > Apps Script), then deploy it as a web app.
 */
const NOTIFY_TO = 'krista@sascostudios.com';
const SHEET_NAME = 'Leads';
const HEADERS = ['Received', 'Name', 'Email', 'Company', 'Website', 'Notes', 'Source', 'Medium', 'Campaign', 'Content', 'Referrer', 'Page'];

function clean_(v, max) {
  v = String(v == null ? '' : v).trim().slice(0, max || 300);
  // Stop spreadsheet formula injection: a leading = + - @ would be run as a formula.
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function doPost(e) {
  const p = (e && e.parameter) || {};
  const name = clean_(p.name, 120);
  const email = clean_(p.email, 200);
  const company = clean_(p.company, 160);
  const website = clean_(p.website, 300);
  const notes = clean_(p.notes, 2000);

  // Ignore empty or malformed submissions.
  if (!name || !company || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return ContentService.createTextOutput('invalid');
  }

  const row = [
    new Date(), name, email, company, website, notes,
    clean_(p.utm_source, 120), clean_(p.utm_medium, 120), clean_(p.utm_campaign, 120),
    clean_(p.utm_content, 120), clean_(p.referrer, 300), clean_(p.page, 300)
  ];

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    }
    sheet.appendRow(row);
  } finally {
    lock.releaseLock();
  }

  const body = [
    'New lead from the Sasco Studios landing page.',
    '',
    'Name: ' + name,
    'Email: ' + email,
    'Company: ' + company,
    'Website: ' + website,
    '',
    'Notes: ' + (notes || '(none)'),
    '',
    'Campaign: ' + (row[8] || '(none)') + (row[6] ? ' / ' + row[6] : ''),
    'Page: ' + row[11],
    '',
    'Reply to this email to reach them directly.'
  ].join('\n');

  MailApp.sendEmail({
    to: NOTIFY_TO,
    replyTo: email,
    subject: 'New audit lead: ' + company + ' (' + name + ')',
    body: body,
    name: 'Sasco Studios lead form'
  });

  return ContentService.createTextOutput('ok');
}

// Optional: run once from the editor (Run > doGet is not needed) to confirm the web app is live.
function doGet() {
  return ContentService.createTextOutput('Sasco Studios lead form is live.');
}
