import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface EnquiryPayload {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  serviceArea: string;
  agencyType: string;
  message: string;
  recipientEmail?: string;
}

interface StoredEnquiry extends EnquiryPayload {
  referenceId: string;
  submittedAt: string;
  targetInbox: string;
}

const recentEnquiries: StoredEnquiry[] = [];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "256kb" }));

  // Consultation enquiry submission endpoint
  app.post("/api/enquiries", (req, res) => {
    const body = req.body as Partial<EnquiryPayload>;

    const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
    const organization = typeof body.organization === "string" ? body.organization.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const serviceArea = typeof body.serviceArea === "string" ? body.serviceArea.trim() : "";
    const agencyType = typeof body.agencyType === "string" ? body.agencyType.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const recipientEmail =
      typeof body.recipientEmail === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.recipientEmail.trim())
        ? body.recipientEmail.trim()
        : "contact@sessonstrategic.com";

    if (!fullName || fullName.length < 2) {
      res.status(400).json({ error: "Please provide your full name." });
      return;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: "Please provide a valid business or agency email address." });
      return;
    }

    if (!phone || phone.replace(/\D/g, "").length < 7) {
      res.status(400).json({ error: "Please provide a valid contact phone number." });
      return;
    }

    if (!serviceArea) {
      res.status(400).json({ error: "Please select a primary service area." });
      return;
    }

    if (!message || message.length < 10) {
      res.status(400).json({ error: "Please include brief details about your mission or training requirement." });
      return;
    }

    const referenceId = `SSS-${Date.now().toString(36).toUpperCase()}`;
    const submittedAt = new Date().toISOString();

    const record: StoredEnquiry = {
      referenceId,
      submittedAt,
      targetInbox: recipientEmail,
      fullName,
      organization: organization || "Not specified",
      email,
      phone,
      serviceArea,
      agencyType: agencyType || "Federal / DoD",
      message,
    };

    recentEnquiries.unshift(record);
    if (recentEnquiries.length > 25) {
      recentEnquiries.pop();
    }

    res.status(201).json({
      success: true,
      referenceId,
      submittedAt,
      targetInbox: recipientEmail,
      summary: {
        fullName: record.fullName,
        organization: record.organization,
        serviceArea: record.serviceArea,
        email: record.email,
      },
    });
  });

  // Vite middleware in development, static dist serving in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Sesson Strategic Solutions server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
