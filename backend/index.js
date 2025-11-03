import express from "express";
import mysql from "mysql2/promise";
import cron from "node-cron";
import axios from "axios";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from 'url';
import moment from "moment";


// Fix for ES modules __dirname equivalent
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from project root (one level up from backend)
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const app = express();
// const awsServerlessExpress = require('aws-serverless-express');
app.use(cors());
app.use(express.json());

// Debug: Check if environment variables are loaded
console.log('🔧 Environment Variables Status:');
console.log('DB_HOST:', process.env.DB_HOST || 'UNDEFINED');
console.log('DB_USER:', process.env.DB_USER || 'UNDEFINED');
console.log('DB_NAME:', process.env.DB_NAME || 'UNDEFINED');
console.log('DB_PASS:', process.env.DB_PASS ? '***' : 'UNDEFINED/EMPTY');
console.log('TARGET_ENDPOINT:', process.env.TARGET_ENDPOINT || 'UNDEFINED');
console.log('PORT:', process.env.PORT || 'UNDEFINED');

const { DB_HOST, DB_USER, DB_PASS, DB_NAME, TARGET_ENDPOINT, PORT } = process.env;

// Database connection
async function getDB() {
  return await mysql.createConnection({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASS,
    database: DB_NAME,
    connectTimeout: 60000,
    acquireTimeout: 60000,
    timeout: 60000,
  });
}

// New: Healthlift DB connection
async function getHealthliftDB() {
  return await mysql.createConnection({
    host: process.env.DB_HOST_4,
    user: process.env.DB_USER_4,
    password: process.env.DB_PASS_4,
    database: process.env.DB_NAME_4,
    connectTimeout: 60000,
    acquireTimeout: 60000,
    timeout: 60000,
  });
}


async function getTurbodebtDB() {
  return await mysql.createConnection({
    host: process.env.DB_HOST_1,
    user: process.env.DB_USER_1,
    password: process.env.DB_PASS_1,
    database: process.env.DB_NAME_1,
    connectTimeout: 60000,
    acquireTimeout: 60000,
    timeout: 60000,
  });
}


// Fetch 7-day-old leads
// async function getSevenDayOldLeads(limit = 500) {
//   let db;
//   try {
//     db = await getDB();
//     const [rows] = await db.execute(
//       "SELECT * FROM window_leads WHERE DATE(created_at) = DATE_SUB(CURDATE(), INTERVAL 7 DAY) LIMIT ?",
//       [limit]
//     );
//     debugger;
//     return rows;
//   } catch (error) {
//     console.error("Database error:", error.message);
//     throw error;
//   } finally {
//     if (db) await db.end();
//   }
// }

// ======= Fetch 18 Oct 2025 leads where jornaya_leadid IS NOT NULL =======
async function getSevenDayOldLeads(limit = 1000) {
  let db;
  try {
    db = await getDB();
    const [rows] = await db.execute(
      `SELECT * 
       FROM window_leads 
       WHERE DATE(timestamp) = '2025-10-18'
       AND jornaya_leadid IS NOT NULL
       AND sent_date IS NOT NULL
       LIMIT ?`,
      [limit]
    );
    console.log(`✅ Found ${rows.length} leads from 2025-10-18`);
    return rows;
  } catch (error) {
    console.error("❌ Database error:", error.message);
    throw error;
  } finally {
    if (db) await db.end();
  }
}

function formatDateForAPI(date) {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    
    // Get timezone offset in hours only (no minutes, no colon)
    const timezoneOffset = -date.getTimezoneOffset() / 60;
    const sign = timezoneOffset >= 0 ? '+' : '-';
    const timezoneHours = Math.abs(Math.round(timezoneOffset)).toString().padStart(2, '0');
    
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}${sign}${timezoneHours}`;
}


async function sendLeads(leads) {
  if (!leads.length) {
    console.log("⚠️ No leads to send.");
    return { status: "No leads found", sent: 0 };
  }

  // const payloads = leads.map((lead) => ({
  //   ApiToken: "D79D68AD-E6F5-4C38-B1BA-953FE74AF3EC",
  //   Vertical: "Windows",
  //   SubId: lead.o18_tid || "",
  //   UserAgent: lead.user_agent || "",
  //   OriginalUrl: lead.landing_page_url || "",
  //   Source: "Meta",
  //   JornayaLeadId: lead.jornaya_leadid || "",
  //   TrustedForm: lead.trustedform_cert_url || "",
  //   SessionLength: "120",
  //   TcpaText: lead.tcpa_text || "By submitting, I authorize ...",
  //   OriginalCreationDate: lead.timestamp || lead.created_at,
  //   ContactData: {
  //     FirstName: lead.first_name || "",
  //     LastName: lead.last_name || "",
  //     Address: lead.address || "",
  //     City: lead.city || "",
  //     State: lead.state || "",
  //     ZipCode: lead.zip_code || "",
  //     EmailAddress: lead.email || "",
  //     PhoneNumber: lead.phone || "",
  //     DayPhoneNumber: lead.phone || "",
  //     IpAddress: lead.ip_address || "",
  //   },
  //   Person: {
  //     FirstName: lead.first_name || "",
  //     LastName: lead.last_name || "",
  //     BirthDate: "1990-10-23",
  //     Gender:
  //       lead.gender === "Male"
  //         ? "Male"
  //         : lead.gender === "Female"
  //         ? "Female"
  //         : "Unspecified",
  //     BestTimeToCall:
  //       lead.best_time_to_call === "Morning"
  //         ? "Morning"
  //         : lead.best_time_to_call === "Afternoon"
  //         ? "Afternoon"
  //         : lead.best_time_to_call === "Evening"
  //         ? "Evening"
  //         : "Any time",
  //   },
  //   Home: {
  //     ProjectType:
  //       lead.project_type === "Replace"
  //         ? "Replace Unit"
  //         : lead.project_type === "Repair"
  //         ? "Repair"
  //         : "New Unit Installed",
  //     NumberOfWindows:
  //       lead.number_windows >= 10
  //         ? "10+ windows"
  //         : lead.number_windows >= 6
  //         ? "6 to 9 windows"
  //         : lead.number_windows >= 3
  //         ? "3 to 5 windows"
  //         : lead.number_windows === 2
  //         ? "2 windows"
  //         : "1 window",
  //     Ownership: lead.home_owner === "Yes" ? "Own" : "Rented",
  //     AuthorizedToMakeChanges:
  //       lead.authorized_to_make_changes === "Yes" ? "Yes" : "No",
  //     PurchaseTimeframe:
  //       lead.timeframe || "Not Sure",
  //   },
  // }));

  const payloads = leads.map((lead) => {
    const nDate =  new Date(lead.timestamp);
    const formattedDate = formatDateForAPI(nDate);

    return {
      ApiToken: "D79D68AD-E6F5-4C38-B1BA-953FE74AF3EC",
      Vertical: "Windows",
      SubId: lead.o18_tid || "",
      UserAgent: lead.user_agent || "",
      OriginalUrl: lead.landing_page_url || "",
      Source: "Meta",
      JornayaLeadId: lead.jornaya_leadid || "",
      TrustedForm: lead.trustedform_cert_url || "",
      SessionLength: "120",
      TcpaText: lead.tcpa_text || "By submitting this request, I agree to www.homlywindows.com, Terms of use & Privacy Policy and authorize home improvement and marketing companies, their contractors, and partners, to send me offers via email as well as phone and text messages at the provided number. I agree to be contacted by the mentioned groups even if my contacts are registered in the 'Do Not Call' lists. I agree that these marketing communications may be delivered to me with an automatic telephone dialing system or pre-recorded messages. I understand that my consent is not a purchase condition and that I may revoke it at any time.",
      OriginalCreationDate: formattedDate, // ✅ added this field
      ContactData: {
        FirstName: lead.first_name || "",
        LastName: lead.last_name || "",
        Address: lead.address || "",
        City: lead.city || "",
        State: lead.state || "",
        ZipCode: lead.zip_code || "",
        EmailAddress: lead.email || "",
        PhoneNumber: lead.phone || "",
        DayPhoneNumber: lead.phone || "",
        IpAddress: lead.ip_address || "",
      },
      Person: {
        FirstName: lead.first_name || "",
        LastName: lead.last_name || "",
        BirthDate: "1990-10-23",
        Gender:
          lead.gender === "Male"
            ? "Male"
            : lead.gender === "Female"
              ? "Female"
              : "Unspecified",
        BestTimeToCall:
          lead.best_time_to_call === "Morning"
            ? "Morning"
            : lead.best_time_to_call === "Afternoon"
              ? "Afternoon"
              : lead.best_time_to_call === "Evening"
                ? "Evening"
                : "Any time",
      },
      Home: {
        ProjectType:
          lead.project_type === "Replace"
            ? "Replace Unit"
            : lead.project_type === "Repair"
              ? "Repair"
              : "New Unit Installed",
        NumberOfWindows:
          lead.number_windows >= 10
            ? "10+ windows"
            : lead.number_windows >= 6
              ? "6 to 9 windows"
              : lead.number_windows >= 3
                ? "3 to 5 windows"
                : lead.number_windows === 2
                  ? "2 windows"
                  : "1 window",
        Ownership: lead.home_owner === "Yes" ? "Own" : "Rented",
        AuthorizedToMakeChanges: lead.authorized_to_make_changes || "",
        PurchaseTimeframe:
          lead.timeframe === "Immediately"
            ? "Immediately"
            : lead.timeframe === "1-3 months"
              ? "1-3 months"
              : lead.timeframe === "3-6 months"
                ? "3-6 months"
                : lead.timeframe === "Within a Year"
                  ? "Within a Year"
                  : lead.timeframe === "Not Sure"
                    ? "Not Sure"
                    : "Not Sure",
      },
    };
  });

  console.log(`🚀 Sending ${payloads.length} leads to PX...`);

  const BATCH_SIZE = 10;
  let sentCount = 0;
  let failedCount = 0;
  const successIDs = [];

  for (let i = 0; i < payloads.length; i += BATCH_SIZE) {
    const batch = payloads.slice(i, i + BATCH_SIZE);

    await Promise.all(
      batch.map(async (lead, idx) => {
        try {
          const res = await axios.post(process.env.TARGET_ENDPOINT, lead, {
            headers: { "Content-Type": "application/json" },
            timeout: 10000,
          });

          successIDs.push(leads[i + idx].id);

          console.log(
            `✅ Lead ${i + idx + 1}: Success - ${res.data.TransactionId || JSON.stringify(res.data)
            }`
          );
          sentCount++;
        } catch (err) {
          console.error(
            `❌ Lead ${i + idx + 1} failed:`,
            err.response?.data || err.message
          );
          failedCount++;
        }
      })
    );

    // Optional short delay between batches to be polite to PX
    await new Promise((r) => setTimeout(r, 1000));
  }

  console.log(
    `🏁 Done: ${sentCount} sent, ${failedCount} failed (${payloads.length} total)`
  );

  return { sent: sentCount, failed: failedCount, ids: successIDs };
}

// ✅ Update window_leads after sending

async function markLeadsAsSent(sentIds) {
  if (!sentIds || !sentIds.length) return;

  let db;
  try {
    db = await getDB();

    // Try updating both sent + sent_date columns
    try {
      await db.query(
        `UPDATE window_leads SET sent = 1, sent_date = NOW() WHERE id IN (?)`,
        [sentIds]
      );
      console.log(`✅ Updated ${sentIds.length} leads with sent=1 and sent_date.`);
    } catch (err) {
      console.warn("⚠️ sent_date column may not exist, updating only sent flag.");
      await db.query(`UPDATE window_leads SET sent = 1 WHERE id IN (?)`, [sentIds]);
      console.log(`✅ Updated ${sentIds.length} leads with sent=1 only.`);
    }
  } catch (err) {
    console.error("❌ Failed to mark leads as sent:", err.message);
  } finally {
    if (db) await db.end();
  }
}

// ✅ Send leads by custom date
app.post("/send-leads-by-date", async (req, res) => {
  const { date } = req.body;
  if (!date) return res.status(400).json({ success: false, message: "Missing date" });

  try {
    const db = await getDB();
    const [leads] = await db.execute(
      `SELECT * FROM window_leads WHERE DATE(timestamp) = ? AND jornaya_leadid IS NOT NULL AND sent != 1 LIMIT 1000`,
      [date]
    );
    await db.end();

    const result = await sendLeads(leads);
    await markLeadsAsSent(result.ids);

    res.json({
      success: true,
      sent: leads.length,
      message: `Sent ${leads.length} leads for ${date}`,
      data: result,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// ✅ Fetch distinct sent dates and counts
app.get("/sent-history", async (req, res) => {
  try {
    const db = await getDB();
    const [rows] = await db.execute(`
      SELECT DATE(sent_date) AS date, COUNT(*) AS count
      FROM window_leads
      WHERE sent = 1 AND sent_date IS NOT NULL
      GROUP BY DATE(sent_date)
      ORDER BY date DESC
    `);

    await db.end();
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ✅ Fetch all leads sent on a specific date
app.get("/leads-by-date", async (req, res) => {
  const { date } = req.query;
  if (!date) return res.status(400).json({ success: false, message: "Missing date" });

  try {
    const db = await getDB();
    const [rows] = await db.execute(
      `SELECT id, first_name, last_name, email, phone FROM window_leads WHERE DATE(sent_date) = ?`,
      [date]
    );
    await db.end();
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});




// Send leads to endpoint
// async function sendLeads(leads) {
//   if (!leads.length) {
//     return { status: "No leads found", sent: 0 };
//   }

//   try {
//     const response = await axios.post(TARGET_ENDPOINT, { 
//       leads,
//       timestamp: new Date().toISOString(),
//       count: leads.length
//     }, {
//       timeout: 30000
//     });
//     return response.data;
//   } catch (error) {
//     console.error("API call failed:", error.message);
//     throw error;
//   }
// }

// 🕒 CRON JOB - Daily at 11 AM EST
cron.schedule("0 11 * * *", async () => {
  console.log(`[CRON ${new Date().toISOString()}] Starting daily lead export...`);

  try {
    const leads = await getSevenDayOldLeads(500);
    console.log(`[CRON] Found ${leads.length} leads from 7 days ago`);

    if (leads.length > 0) {
      const result = await sendLeads(leads);
      console.log(`[CRON] Successfully sent ${leads.length} leads:`, result);
    } else {
      console.log("[CRON] No leads found to send");
    }
  } catch (error) {
    console.error("[CRON] Job failed:", error.message);
  }
}, {
  timezone: "America/New_York"
});

// ✅ Manual trigger endpoint (GET & POST)
app.get("/send-leads", async (req, res) => {
  try {
    console.log("[MANUAL] Manual trigger via GET");
    const leads = await getSevenDayOldLeads(500);
    const result = await sendLeads(leads);
    await markLeadsAsSent(leads.map(l => l.id));

    res.json({
      success: true,
      sent: leads.length,
      message: `Successfully sent ${leads.length} leads`,
      data: result,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// ✅ Get all Healthlift leads
app.get("/healthlift-leads", async (req, res) => {
  let db;
  try {
    db = await getHealthliftDB();
    const [rows] = await db.execute("SELECT * FROM healthlift_leads ORDER BY id DESC"); // adjust table name if needed
    res.json({
      success: true,
      total: rows.length,
      data: rows,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error fetching Healthlift leads:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  } finally {
    if (db) await db.end();
  }
});

app.get("/turbodebt-leads", async (req, res) => {
  let db;
  try {
    db = await getTurbodebtDB();
    const [rows] = await db.execute("SELECT * FROM debt_leads ORDER BY id DESC"); // adjust table name if needed
    res.json({
      success: true,
      total: rows.length,
      data: rows,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error fetching turbodebt leads:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  } finally {
    if (db) await db.end();
  }
});

app.get("/cred-leads", async (req, res) => {
  let db;
  try {
    db = await getTurbodebtDB();
    const [rows] = await db.execute("SELECT * FROM credique_leads ORDER BY id DESC"); // adjust table name if needed
    res.json({
      success: true,
      total: rows.length,
      data: rows,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error fetching turbodebt leads:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  } finally {
    if (db) await db.end();
  }
});


app.post("/send-leads", async (req, res) => {
  try {
    console.log("[MANUAL] Manual trigger via POST");
    const leads = await getSevenDayOldLeads(500);
    const result = await sendLeads(leads);

    res.json({
      success: true,
      sent: leads.length,
      message: `Successfully sent ${leads.length} leads`,
      data: result,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Health check endpoint
app.get("/", (req, res) => {
  res.json({
    status: "Backend is running 🚀",
    timestamp: new Date().toISOString(),
    endpoints: {
      "GET /": "Health check",
      "GET /send-leads": "Manual trigger (Browser)",
      "POST /send-leads": "Manual trigger (API)"
    },
    cron: {
      schedule: "Daily at 11:00 AM EST",
      description: "Sends 500 leads that are 7 days old",
      timezone: "America/New_York"
    }
  });
});

// const server = awsServerlessExpress.createServer(app);


// exports.handler = (event, context) => {
//   return awsServerlessExpress.proxy(server, event, context);
// };

// Start server
const port = PORT || 3001;
app.listen(port, () => {
  console.log(`🚀 Backend server running on port ${port}`);
  console.log(`⏰ Cron job scheduled: Daily at 11:00 AM EST`);
  console.log(`📍 Health check: http://localhost:${port}`);
});