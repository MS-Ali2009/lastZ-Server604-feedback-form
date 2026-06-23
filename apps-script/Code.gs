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

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      throw new Error("Invalid request: no POST body received.");
    }

    let data;
    try {
      data = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      throw new Error("Invalid request: malformed JSON body.");
    }

    if (!data.ign || !data.allianceName) {
      throw new Error("Missing required fields: ign and allianceName are required.");
    }

    if (!SPREADSHEET_ID || SPREADSHEET_ID.includes("YOUR_SPREADSHEET_ID_HERE")) {
      throw new Error("Spreadsheet ID is not configured. Update SPREADSHEET_ID in Code.gs.");
    }

    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getActiveSheet();

    // Append to Google Sheet
    sheet.appendRow([
      new Date(),
      data.allianceName,
      data.ign,
      data.powerLevel,
      data.role,
      data.problems,
      data.affectedMost,
      data.communication,
      data.improvements,
      data.unity,
      data.enjoyed,
      data.heard,
      data.napRules,
      data.leadership,
      data.finalMessage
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
    Logger.log("Discord webhook not configured — skipping notification.");
    return;
  }

  const payload = {
    embeds: [{
      title: "🚀 New Feedback Received from " + data.ign,
      color: 0x7c3aed, // Neon Purple
      fields: [
        { name: "Alliance", value: data.allianceName || "N/A", inline: true },
        { name: "Role", value: data.role || "N/A", inline: true },
        { name: "Season 1 Enjoyed", value: data.enjoyed ? data.enjoyed.substring(0, 1024) : "N/A" },
        { name: "Key Suggestion", value: data.improvements ? data.improvements.substring(0, 1024) : "N/A" }
      ],
      timestamp: new Date().toISOString(),
      footer: { text: "Lastz Feedback Terminal" }
    }]
  };
  
  const options = {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };
  
  try {
    const response = UrlFetchApp.fetch(DISCORD_WEBHOOK_URL, options);
    const statusCode = response.getResponseCode();
    if (statusCode < 200 || statusCode >= 300) {
      Logger.log("Discord webhook returned HTTP " + statusCode + ": " + response.getContentText());
    }
  } catch (err) {
    Logger.log("Discord notification failed (non-fatal): " + err.toString());
  }
}

function doGet(e) {
  return ContentService.createTextOutput("Lastz Backend Terminal is Active");
}
