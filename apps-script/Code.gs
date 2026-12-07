/**
 * Stoneman Food & Beverages – Contact form backend (Google Apps Script)
 * Saves each enquiry to a Google Sheet and emails the team.
 * Setup steps: see apps-script/README.md
 */
const SHEET_NAME = 'Enquiries';
const NOTIFY_EMAIL = 'admin@stonemanfoodtech.com';
const FIELDS = ['name', 'email', 'phone', 'company', 'service', 'message'];

function doPost(e) {
  try {
    const p = (e && e.parameter) || {};

    // Honeypot: bots fill the hidden "website" field
    if (p.website) return json_({ ok: true });

    const data = {};
    FIELDS.forEach(function (f) { data[f] = String(p[f] || '').trim().slice(0, 2000); });
    if (!data.name || !data.email || !data.message) {
      return json_({ ok: false, error: 'Missing required fields' });
    }

    const sheet = getSheet_();
    sheet.appendRow([new Date(), data.name, data.email, data.phone, data.company, data.service, data.message, p.page || '']);

    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      replyTo: data.email,
      subject: 'New website enquiry – ' + data.name + (data.service ? ' (' + data.service + ')' : ''),
      htmlBody:
        '<h2>New enquiry from stonemanfoodtech.com</h2>' +
        FIELDS.map(function (f) {
          return '<p><b>' + f.charAt(0).toUpperCase() + f.slice(1) + ':</b> ' + escape_(data[f]) + '</p>';
        }).join(''),
    });

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function doGet() {
  return json_({ ok: true, service: 'Stoneman contact form' });
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(['Timestamp', 'Name', 'Email', 'Phone', 'Company', 'Service', 'Message', 'Page']);
    sh.setFrozenRows(1);
  }
  return sh;
}

function escape_(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
  });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
