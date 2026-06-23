/**
 * Google Apps Script for Lastz Feedback Terminal
 * 
 * INSTRUCTIONS:
 * 1. Create a new Google Sheet.
 * 2. Go to Extensions > Apps Script.
 * 3. Paste this code and update the DISCORD_WEBHOOK_URL.
 * 4. Deploy as a Web App (Excute as: Me, Who has access: Anyone).
 * 5. Copy the Web App URL and use it in your React frontend.
 */

const SPREADSHEET_ID = "YOUR_SPREADSHEET_ID_HERE";
const DISCORD_WEBHOOK_URL = "YOUR_DISCORD_WEBHOOK_URL_HERE";

const MAX_TEXT_LENGTH = 100;
const MAX_TEXTAREA_LENGTH = 2000;
const ALLOWED_ROLES = ["R5", "R4", "R3", "R2", "R1"];

function sanitize(str, maxLen) {
  if (typeof str !== "string") return "";
  return str.trim().substring(0, maxLen);
}

function validatePayload(data) {
  if (!data || typeof data !== "object") {
    throw new Error("Invalid payload");
  }
  if (!data.allianceName || !data.ign || !data.role) {
    throw new Error("Missing required fields: allianceName, ign, role");
  }
  if (!ALLOWED_ROLES.includes(data.role)) {
    throw new Error("Invalid role value");
  }
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    validatePayload(data);

    if (!SPREADSHEET_ID || SPREADSHEET_ID.includes("YOUR_SPREADSHEET_ID_HERE")) {
      throw new Error("Spreadsheet ID is not configured. Update SPREADSHEET_ID in Code.gs.");
    }

    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getActiveSheet();

    // Sanitize and append to Google Sheet
    sheet.appendRow([
      new Date(),
      sanitize(data.allianceName, MAX_TEXT_LENGTH),
      sanitize(data.ign, MAX_TEXT_LENGTH),
      sanitize(String(data.powerLevel || ""), 15),
      sanitize(data.role, 5),
      sanitize(data.problems, MAX_TEXTAREA_LENGTH),
      sanitize(data.affectedMost, MAX_TEXTAREA_LENGTH),
      sanitize(data.communication, MAX_TEXTAREA_LENGTH),
      sanitize(data.improvements, MAX_TEXTAREA_LENGTH),
      sanitize(data.unity, MAX_TEXTAREA_LENGTH),
      sanitize(data.enjoyed, MAX_TEXTAREA_LENGTH),
      sanitize(data.heard, MAX_TEXTAREA_LENGTH),
      sanitize(data.napRules, MAX_TEXTAREA_LENGTH),
      sanitize(data.leadership, MAX_TEXTAREA_LENGTH),
      sanitize(data.finalMessage, MAX_TEXTAREA_LENGTH)
    ]);

    // Send to Discord only when a valid webhook is configured
    sendToDiscord(data);

    return ContentService.createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function sendToDiscord(data) {
  if (!DISCORD_WEBHOOK_URL || DISCORD_WEBHOOK_URL.includes("YOUR_DISCORD_WEBHOOK_URL_HERE")) {
    return;
  }

  const safeIgn = sanitize(data.ign, MAX_TEXT_LENGTH);
  const safeAlliance = sanitize(data.allianceName, MAX_TEXT_LENGTH) || "N/A";
  const safeRole = sanitize(data.role, 5) || "N/A";
  const safeEnjoyed = sanitize(data.enjoyed, 1024) || "N/A";
  const safeSuggestion = sanitize(data.improvements, 1024) || "N/A";

  const payload = {
    embeds: [{
      title: "New Feedback Received from " + safeIgn,
      color: 0x7c3aed,
      fields: [
        { name: "Alliance", value: safeAlliance, inline: true },
        { name: "Role", value: safeRole, inline: true },
        { name: "Season 1 Enjoyed", value: safeEnjoyed },
        { name: "Key Suggestion", value: safeSuggestion }
      ],
      timestamp: new Date().toISOString(),
      footer: { text: "Lastz Feedback Terminal" }
    }]
  };
  
  const options = {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(payload)
  };
  
  UrlFetchApp.fetch(DISCORD_WEBHOOK_URL, options);
}

function doGet(e) {
  return ContentService.createTextOutput("Lastz Backend Terminal is Active");
}
