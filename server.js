
import express from "express";
import bodyParser from "body-parser";
import morgan from "morgan";
import cors from "cors";

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(morgan("tiny"));

// Simple bearer check for safety
app.use((req, res, next) => {
  const required = process.env.SMOKESHOW_API_KEY;
  if (!required) return res.status(500).json({ error: "Server missing SMOKESHOW_API_KEY" });
  const header = req.headers.authorization || "";
  if (header !== `Bearer ${required}`) {
    return res.status(403).json({ error: "Forbidden" });
  }
  next();
});

app.get("/", (req, res) => {
  res.json({ status: "ok", service: "Smokeshow middleware MVP" });
});

// ---- STUB ENDPOINTS ----
// In MVP, we return mock data so you can wire CustomGPT Actions immediately.
// Replace stubs with real HubSpot/Outlook calls when ready.

app.patch("/deals/:dealId/properties", (req, res) => {
  const { dealId } = req.params;
  const properties = req.body || {};
  return res.json({
    ok: true,
    dealId,
    updated: properties,
    note: "Stub: replace with HubSpot API call"
  });
});

app.post("/deals/:dealId/expenses/approve", (req, res) => {
  const { dealId } = req.params;
  const { items = [] } = req.body || {};
  const totals = items.reduce((acc, it) => {
    const key = it.category || "misc";
    acc[key] = (acc[key] || 0) + Number(it.amount || 0);
    return acc;
  }, {});
  return res.json({
    ok: true,
    dealId,
    totals,
    note: "Stub: sums by category; replace with HubSpot property updates"
  });
});

app.get("/deals/:dealId/expenses/summary", (req, res) => {
  const { dealId } = req.params;
  return res.json({
    dealId,
    totals: { airfare: 448.32, hotel: 789.0, ground: 210.0, meals: 190.0, misc: 0 },
    variancePct: 0.18,
    note: "Stub data"
  });
});

app.post("/deals/:dealId/consumption/update", (req, res) => {
  const { dealId } = req.params;
  const { premiumQty=0, traditionalQty=0, premiumRate=0, traditionalRate=0 } = req.body || {};
  const rev = premiumQty * premiumRate + traditionalQty * traditionalRate;
  return res.json({
    dealId, premiumQty, traditionalQty, premiumRate, traditionalRate,
    revenue: rev,
    note: "Stub: compute revenue; replace with HubSpot updates"
  });
});

function fakePdf(name) {
  // Return a deterministic, pretend URL
  return `https://example.com/${name}-${Date.now()}.pdf`;
}

app.post("/itineraries/generate", (req, res) => {
  return res.json({ pdf_url: fakePdf("itinerary"), id: "itn-" + Date.now() });
});

app.post("/invoices/deposit/generate", (req, res) => {
  return res.json({ pdf_url: fakePdf("deposit-invoice"), id: "inv-" + Date.now(), invoiceNumber: "DEP-" + Math.floor(Math.random()*100000) });
});

app.post("/invoices/final/generate", (req, res) => {
  return res.json({ pdf_url: fakePdf("final-invoice"), id: "inv-" + Date.now(), invoiceNumber: "FIN-" + Math.floor(Math.random()*100000) });
});

app.patch("/invoices/:invoiceId/status", (req, res) => {
  const { invoiceId } = req.params;
  const { status="Draft", amountPaid=0, paidDate=null } = req.body || {};
  return res.json({ ok:true, invoiceId, status, amountPaid, paidDate, note:"Stub" });
});

app.post("/reports/monthly/generate", (req, res) => {
  return res.json({ pdf_url: fakePdf("monthly-report"), id: "rpt-" + Date.now() });
});

app.post("/reports/quarterly/generate", (req, res) => {
  return res.json({ pdf_url: fakePdf("quarterly-report"), id: "rpt-" + Date.now() });
});

app.post("/benchmarks/get", (req, res) => {
  const { city="Dallas", eventType="Expo" } = req.body || {};
  return res.json({ city, eventType, nightlyHotelAvg: 210, airfareAvg: 380, groundAvg: 150, mealsAvg: 65 });
});

app.post("/benchmarks/upsert", (req, res) => {
  return res.json({ ok: true, saved: req.body || {} });
});

app.post("/nudges/log", (req, res) => {
  return res.json({ ok: true, logged: req.body || {} });
});

app.post("/files/attach", (req, res) => {
  return res.json({ ok: true, attached: req.body || {} });
});

app.post("/outlook/draft-email", (req, res) => {
  return res.json({ draftId: "draft-" + Date.now(), note:"Stub: real impl uses Microsoft Graph to create a draft" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Smokeshow middleware running on port ${PORT}`);
});
