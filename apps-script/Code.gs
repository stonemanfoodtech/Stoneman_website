// =====================================================
// STONEMAN FOOD AND BEVERAGES
// WEBSITE LEAD MANAGEMENT API
// =====================================================

const CONFIG = {
  COMPANY_NAME: "Stoneman Food and Beverages",
  SPREADSHEET_ID: "1dd0K-3Eig8AQ9efvI2iAqp--o81fy-AyzgDjc32ltaw",
  SHEET_NAME: "StonemanWebLead",
  ADMIN_EMAIL: "stonemanfoodbeverages@gmail.com",
  TIME_ZONE: "Asia/Kolkata",
};

const HEADERS = [
  "Timestamp",
  "Lead ID",
  "Full Name",
  "Email",
  "Phone Number",
  "Company / Brand",
  "Interested Service",
  "Requirement",
  "Source Page",
  "Lead Status",
  "Customer Email Status",
  "Company Email Status",
];

// =====================================================
// 1. GOOGLE SHEET SETUP
// =====================================================

function setupSheet() {
  const ss = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);

  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  } else {
    const existing = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];

    if (JSON.stringify(existing) !== JSON.stringify(HEADERS)) {
      // Allow replacing an old header-only sheet.
      // Never delete existing customer records.

      if (sheet.getLastRow() === 1) {
        sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
      } else {
        throw new Error(
          "Existing sheet has a different structure. " +
            "Back up and migrate existing leads before continuing.",
        );
      }
    }
  }

  // Format headers

  sheet
    .getRange(1, 1, 1, HEADERS.length)
    .setBackground("#174D36")
    .setFontColor("#FFFFFF")
    .setFontWeight("bold")
    .setFontSize(11)
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle");

  sheet.setFrozenRows(1);
  sheet.setRowHeight(1, 40);

  ss.setSpreadsheetTimeZone(CONFIG.TIME_ZONE);

  sheet.getRange("A2:A").setNumberFormat("dd-MMM-yyyy hh:mm:ss");

  sheet.getRange("E2:E").setNumberFormat("@");

  sheet.getRange("H2:H").setWrap(true);

  const widths = [180, 320, 180, 250, 160, 200, 250, 400, 280, 150, 190, 190];

  widths.forEach(function (width, index) {
    sheet.setColumnWidth(index + 1, width);
  });

  // Lead status dropdown

  const rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(
      [
        "New",
        "Contacted",
        "Follow Up",
        "Interested",
        "Quotation Sent",
        "Converted",
        "Closed",
        "Not Interested",
      ],
      true,
    )
    .setAllowInvalid(false)
    .build();

  sheet.getRange("J2:J").setDataValidation(rule);

  if (!sheet.getFilter()) {
    sheet.getRange(1, 1, sheet.getMaxRows(), HEADERS.length).createFilter();
  }

  Logger.log("Spreadsheet connected successfully");

  Logger.log("Sheet Name: " + sheet.getName());

  Logger.log("Remaining email quota: " + MailApp.getRemainingDailyQuota());

  Logger.log("Stoneman setup completed successfully");
}

// =====================================================
// 2. GET GOOGLE SHEET
// =====================================================

function getSheet_() {
  // openById works in deployed web applications.

  const ss = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);

  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME);

  if (!sheet) {
    throw new Error("StonemanWebLead sheet not found.");
  }

  const existing = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];

  if (JSON.stringify(existing) !== JSON.stringify(HEADERS)) {
    throw new Error("Run setupSheet before submitting leads.");
  }

  return sheet;
}

// =====================================================
// 3. GET API - HEALTH CHECK AND STATUS VERIFICATION
// =====================================================

function doGet(e) {
  const params = (e && e.parameter) || {};

  const requestId = String(params.requestId || "");

  const callback = String(params.callback || "");

  // API health check

  if (!requestId) {
    return json_({
      success: true,

      company: CONFIG.COMPANY_NAME,

      version: "2.0.0",

      message: "Stoneman Lead API is running.",
    });
  }

  let status = "unknown";

  if (validRequestId_(requestId)) {
    try {
      const cache = CacheService.getScriptCache();

      status = cache.get("stoneman_" + requestId) || "unknown";

      if (status !== "saved") {
        const sheet = getSheet_();

        const row = findLead_(sheet, "STN-" + requestId);

        if (row) {
          status = "saved";
        }
      }
    } catch (error) {
      console.error(error.message);
    }
  }

  const result = {
    status: status,
  };

  // Read-only JSONP fallback.
  // No personal customer details are returned.

  if (/^stoneman_[a-f0-9]{32}$/.test(callback)) {
    return ContentService.createTextOutput(
      callback + "(" + JSON.stringify(result) + ");",
    ).setMimeType(ContentService.MimeType.JAVASCRIPT);
  }

  return json_(result);
}

// =====================================================
// 4. POST API - RECEIVE WEBSITE LEAD
// =====================================================

function doPost(e) {
  let requestId = "";
  let leadId = "";
  let saved = false;

  try {
    if (!e || !e.postData) {
      return json_({
        success: false,
        message: "No request data received.",
      });
    }

    let data;

    // Support text/plain JSON requests
    // and URL-encoded requests from Postman.

    const raw = String(e.postData.contents || "").trim();

    if (raw.charAt(0) === "{") {
      data = JSON.parse(raw);
    } else {
      data = e.parameter || {};
    }

    if (!data || typeof data !== "object") {
      return json_({
        success: false,
        message: "Invalid request body.",
      });
    }

    requestId = String(data.requestId || "");

    if (!validRequestId_(requestId)) {
      return json_({
        success: false,

        message: "Invalid request ID.",
      });
    }

    leadId = "STN-" + requestId;

    // Receive frontend data

    const form = {
      name: String(data.name || "").trim(),

      email: String(data.email || "")
        .trim()
        .toLowerCase(),

      phone: String(data.phone || "").trim(),

      company: String(data.company || "").trim(),

      service: String(data.service || "").trim(),

      message: String(data.message || "").trim(),

      website: String(data.website || "").trim(),

      page: String(data.page || "").trim(),
    };

    // Server-side validation

    const errorMessage = validate_(form);

    if (errorMessage) {
      cacheStatus_(requestId, "error");

      return json_({
        success: false,

        message: errorMessage,
      });
    }

    const sheet = getSheet_();

    const timestamp = new Date();

    // Prevent duplicate leads

    const lock = LockService.getScriptLock();

    lock.waitLock(15000);

    try {
      const existingRow = findLead_(sheet, leadId);

      if (existingRow) {
        cacheStatus_(requestId, "saved");

        return json_({
          success: true,

          leadId: leadId,

          message: "Enquiry already received.",
        });
      }

      // Save lead to Google Sheet

      sheet.appendRow([
        timestamp,

        leadId,

        safeCell_(form.name),

        safeCell_(form.email),

        safeCell_(form.phone),

        safeCell_(form.company),

        safeCell_(form.service),

        safeCell_(form.message),

        safeCell_(form.page),

        "New",

        "Pending",

        "Pending",
      ]);

      SpreadsheetApp.flush();

      saved = true;
    } finally {
      lock.releaseLock();
    }

    // Confirm that lead has been saved

    cacheStatus_(requestId, "saved");

    // Send company email

    const companyEmailStatus = sendSafely_(function () {
      sendCompanyEmail_(form, leadId, timestamp);
    });

    updateEmailStatus_(leadId, 12, companyEmailStatus);

    // Send customer acknowledgement

    const customerEmailStatus = sendSafely_(function () {
      sendCustomerEmail_(form, leadId);
    });

    updateEmailStatus_(leadId, 11, customerEmailStatus);

    return json_({
      success: true,

      message: "Enquiry submitted successfully.",

      leadId: leadId,

      customerEmailStatus: customerEmailStatus,

      companyEmailStatus: companyEmailStatus,
    });
  } catch (error) {
    console.error("POST ERROR: " + error.message);

    if (saved && validRequestId_(requestId)) {
      cacheStatus_(requestId, "saved");
    }

    return json_({
      success: saved,

      leadId: saved ? leadId : "",

      message: saved
        ? "Enquiry saved successfully."
        : "Unable to process enquiry.",
    });
  }
}

// =====================================================
// 5. SERVER SIDE VALIDATION
// =====================================================

function validate_(form) {
  // Hidden anti-spam honeypot

  if (form.website) {
    return "Invalid submission.";
  }

  if (form.name.length < 2 || form.name.length > 120) {
    return "Please enter a valid name.";
  }

  if (
    form.email.length > 254 ||
    !/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(form.email)
  ) {
    return "Please enter a valid email.";
  }

  if (form.phone && !/^[+\d][\d\s-]{7,15}$/.test(form.phone)) {
    return "Please enter a valid phone number.";
  }

  if (form.company.length > 200) {
    return "Company name is too long.";
  }

  if (!form.service || form.service.length > 150) {
    return "Please select a valid service.";
  }

  if (form.message.length < 10 || form.message.length > 3000) {
    return "Requirement must contain 10 to 3000 characters.";
  }

  if (form.page.length > 1000) {
    return "Invalid source page.";
  }

  return "";
}

// =====================================================
// 6. CUSTOMER ACKNOWLEDGEMENT EMAIL
// =====================================================

function sendCustomerEmail_(form, leadId) {
  const subject = "Enquiry Received | Stoneman Food and Beverages";

  const body = `
Dear Customer,

Thank you for contacting Stoneman Food and Beverages.

We have received your business enquiry.

Reference ID: ${leadId}

Our team will review your enquiry and get back
to you within one working day.

Best Regards,
Team Stoneman
Stoneman Food and Beverages

Email: ${CONFIG.ADMIN_EMAIL}
`;

  const htmlBody = `

<div style="
  font-family:Arial,sans-serif;
  background:#f1f5f2;
  padding:25px;
  color:#243b2e;
">

  <div style="
    max-width:600px;
    margin:auto;
    background:#ffffff;
    border:1px solid #dce7df;
    border-radius:12px;
    overflow:hidden;
  ">

    <div style="
      background:#174D36;
      color:#ffffff;
      padding:30px;
      text-align:center;
    ">

      <h1 style="margin:0;">
        STONEMAN
      </h1>

      <p style="margin:8px 0 0;">
        Food and Beverages
      </p>

    </div>

    <div style="padding:30px;">

      <h2 style="color:#174D36;">
        Thank you for your enquiry!
      </h2>

      <p>Dear Customer,</p>

      <p>
        Thank you for contacting Stoneman Food
        and Beverages. Your business enquiry
        has been received successfully.
      </p>

      <div style="
        background:#edf5ef;
        border-left:4px solid #174D36;
        padding:20px;
        border-radius:6px;
        margin:25px 0;
      ">

        <strong>Reference ID</strong>

        <p style="word-break:break-all;">
          ${escapeHtml_(leadId)}
        </p>

      </div>

      <p>
        Our team will review your requirements
        and get back to you within one working day.
      </p>

      <p>
        We look forward to working with you.
      </p>

      <p>
        Best Regards,<br>
        <strong>Team Stoneman</strong><br>
        Stoneman Food and Beverages
      </p>

      <p>

        <a href="mailto:${CONFIG.ADMIN_EMAIL}"
           style="color:#174D36;">

          ${CONFIG.ADMIN_EMAIL}

        </a>

      </p>

    </div>

    <div style="
      padding:20px;
      background:#f1f5f2;
      font-size:12px;
      text-align:center;
      color:#66776b;
    ">

      This is an automated acknowledgement email.

      <br><br>

      &copy; ${new Date().getFullYear()}
      Stoneman Food and Beverages

    </div>

  </div>

</div>

`;

  MailApp.sendEmail({
    to: form.email,

    subject: subject,

    body: body,

    htmlBody: htmlBody,

    name: CONFIG.COMPANY_NAME,

    replyTo: CONFIG.ADMIN_EMAIL,
  });
}

// =====================================================
// 7. COMPANY NOTIFICATION EMAIL
// =====================================================

function sendCompanyEmail_(form, leadId, timestamp) {
  const date = Utilities.formatDate(
    timestamp,

    CONFIG.TIME_ZONE,

    "dd-MMM-yyyy hh:mm a",
  );

  const subject = "New Website Enquiry | " + leadId;

  const sheetUrl =
    "https://docs.google.com/spreadsheets/d/" +
    CONFIG.SPREADSHEET_ID +
    "/edit?gid=0";

  const details = [
    ["Lead ID", leadId],

    ["Received On", date],

    ["Name", form.name],

    ["Email", form.email],

    ["Phone", form.phone || "Not provided"],

    ["Company", form.company || "Not provided"],

    ["Service", form.service],

    ["Source Page", form.page || "Not provided"],

    ["Lead Status", "New"],
  ];

  const rows = details
    .map(function (item) {
      return `

      <tr>

        <td style="
          padding:12px;
          border-bottom:1px solid #dce7df;
          background:#f1f5f2;
          width:35%;
          font-weight:bold;
        ">

          ${escapeHtml_(item[0])}

        </td>

        <td style="
          padding:12px;
          border-bottom:1px solid #dce7df;
          word-break:break-word;
        ">

          ${escapeHtml_(item[1])}

        </td>

      </tr>

    `;
    })
    .join("");

  const body = `
Dear Stoneman Team,

A new website enquiry has been received.

Lead ID: ${leadId}
Date: ${date}

Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Company: ${form.company}
Service: ${form.service}

Requirement:
${form.message}

Source:
${form.page}

View Google Sheet:
${sheetUrl}

Regards,
Stoneman Website Lead System
`;

  const htmlBody = `

<div style="
  font-family:Arial,sans-serif;
  background:#f1f5f2;
  padding:25px;
  color:#243b2e;
">

  <div style="
    max-width:650px;
    margin:auto;
    background:#ffffff;
    border:1px solid #dce7df;
    border-radius:12px;
    overflow:hidden;
  ">

    <div style="
      background:#174D36;
      color:#ffffff;
      padding:25px;
    ">

      <h2 style="margin:0;">
        New Website Enquiry
      </h2>

      <p>
        Stoneman Food and Beverages
      </p>

    </div>

    <div style="padding:25px;">

      <p>Dear Stoneman Team,</p>

      <p>
        A new business enquiry has been received
        through the Stoneman website.
      </p>

      <table style="
        width:100%;
        border-collapse:collapse;
        font-size:14px;
      ">

        ${rows}

      </table>

      <h3 style="color:#174D36;">
        Customer Requirement
      </h3>

      <div style="
        background:#f1f5f2;
        padding:20px;
        line-height:1.6;
        border-radius:6px;
        word-break:break-word;
      ">

        ${escapeHtml_(form.message).replace(/\n/g, "<br>")}

      </div>

      <p>
        Please review the enquiry and contact
        the customer.
      </p>

      <div style="
        text-align:center;
        margin:30px 0;
      ">

        <a href="${sheetUrl}"
          style="
            background:#174D36;
            color:#ffffff;
            padding:14px 25px;
            text-decoration:none;
            border-radius:7px;
            display:inline-block;
          ">

          View Google Sheet

        </a>

      </div>

      <p>
        Regards,<br>
        <strong>Stoneman Website Lead System</strong>
      </p>

    </div>

  </div>

</div>

`;

  MailApp.sendEmail({
    to: CONFIG.ADMIN_EMAIL,

    subject: subject,

    body: body,

    htmlBody: htmlBody,

    name: "Stoneman Website Leads",

    replyTo: form.email,
  });
}

// =====================================================
// 8. UPDATE EMAIL STATUS
// =====================================================

function updateEmailStatus_(leadId, column, status) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(15000);

    const sheet = getSheet_();

    const row = findLead_(sheet, leadId);

    if (row) {
      sheet.getRange(row, column).setValue(status);

      SpreadsheetApp.flush();
    }
  } catch (error) {
    console.error("Email status update failed: " + error.message);
  } finally {
    if (lock.hasLock()) {
      lock.releaseLock();
    }
  }
}

// =====================================================
// 9. FIND EXISTING LEAD
// =====================================================

function findLead_(sheet, leadId) {
  const lastRow = sheet.getLastRow();

  if (lastRow < 2) return 0;

  const result = sheet

    .getRange(2, 2, lastRow - 1, 1)

    .createTextFinder(leadId)

    .matchEntireCell(true)

    .findNext();

  return result ? result.getRow() : 0;
}

// =====================================================
// 10. EMAIL ERROR HANDLING
// =====================================================

function sendSafely_(fn) {
  try {
    if (MailApp.getRemainingDailyQuota() < 1) {
      return "Quota Exceeded";
    }

    fn();

    return "Sent";
  } catch (error) {
    console.error("EMAIL ERROR: " + error.message);

    return "Failed";
  }
}

// =====================================================
// 11. CACHE SUBMISSION STATUS
// =====================================================

function cacheStatus_(requestId, status) {
  try {
    CacheService.getScriptCache().put("stoneman_" + requestId, status, 600);
  } catch (error) {
    console.error("Cache unavailable.");
  }
}

// =====================================================
// 12. HELPER FUNCTIONS
// =====================================================

function validRequestId_(id) {
  return /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(
    id,
  );
}

function safeCell_(value) {
  const text = String(value || "");

  return /^[=+\-@\t\r\n]/.test(text) ? "'" + text : text;
}

function escapeHtml_(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")

    .replace(/</g, "&lt;")

    .replace(/>/g, "&gt;")

    .replace(/"/g, "&quot;")

    .replace(/'/g, "&#39;");
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data))

    .setMimeType(ContentService.MimeType.JSON);
}

// =====================================================
// 13. TEST BACKEND CONNECTION
// =====================================================

function testConnection() {
  const sheet = getSheet_();

  Logger.log("Spreadsheet connected successfully.");

  Logger.log("Sheet Name: " + sheet.getName());

  Logger.log("Total Rows: " + sheet.getLastRow());

  Logger.log("Remaining Email Quota: " + MailApp.getRemainingDailyQuota());

  Logger.log("All backend services are accessible.");
}
