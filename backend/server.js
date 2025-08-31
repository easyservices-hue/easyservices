import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/easyservices";
const PORT = process.env.PORT || 8080;

// ----- Mongo Models -----
const serviceSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  category: { type: String, default: "service" },
  features: [String],
  active: { type: Boolean, default: true },
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  category: { type: String, default: "electronics" },
  image: String,
  active: { type: Boolean, default: true },
  stock: { type: Number, default: 100 }
}, { timestamps: true });

const orderSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  address: String,
  itemType: { type: String, enum: ["service","product"], required: true },
  itemId: { type: mongoose.Schema.Types.ObjectId, required: true },
  itemTitle: String,
  paymentMethod: { type: String, enum: ["Advance 20%","Cash on Delivery"], default: "Advance 20%" },
  notes: String,
}, { timestamps: true });

const Service = mongoose.model("Service", serviceSchema);
const Product = mongoose.model("Product", productSchema);
const Order = mongoose.model("Order", orderSchema);

// ----- Connect Mongo -----
async function connectDB() {
  await mongoose.connect(MONGODB_URI);
  console.log("MongoDB connected");
}
connectDB().catch(err => {
  console.error("Mongo connection error:", err.message);
  process.exit(1);
});

// ----- Email Transport (optional) -----
let transporter = null;
if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || "587", 10),
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  });
}

// ----- Routes -----
app.get("/", (req, res) => res.json({ ok: true, message: "EasyServices API running" }));

app.get("/api/services", async (req,res) => {
  const items = await Service.find({ active: true }).sort({ price: 1 });
  res.json(items);
});

app.get("/api/products", async (req,res) => {
  const items = await Product.find({ active: true }).sort({ price: 1 });
  res.json(items);
});

app.post("/api/orders", async (req,res) => {
  try {
    const { name, phone, email, address, itemType, itemId, itemTitle, paymentMethod, notes } = req.body;
    if (!name || !phone || !itemType || !itemId) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const order = await Order.create({ name, phone, email, address, itemType, itemId, itemTitle, paymentMethod, notes });

    // Send email (optional)
    if (transporter && process.env.NOTIFY_EMAIL) {
      const html = `
        <h2>New Order Received</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Type:</b> ${itemType}</p>
        <p><b>Item:</b> ${itemTitle}</p>
        <p><b>Payment:</b> ${paymentMethod}</p>
        <p><b>Address:</b> ${address || "-"}</p>
        <p><b>Notes:</b> ${notes || "-"}</p>
      `;
      try {
        await transporter.sendMail({
          from: `EasyServices <${process.env.SMTP_USER}>`,
          to: process.env.NOTIFY_EMAIL,
          subject: "New Order — EasyServices",
          html
        });
      } catch (e) {
        console.warn("Email send failed:", e.message);
      }
    }

    res.json({ ok: true, order });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Server error" });
  }
});

// Seed default items if collection is empty
app.post("/api/seed", async (req,res) => {
  try {
    const serviceCount = await Service.countDocuments();
    const productCount = await Product.countDocuments();

    if (serviceCount === 0) {
      await Service.insertMany([
        { title: "Logo Design", description: "Custom logo with source files.", price: 3499, features: ["3 concepts","2 revisions","PNG/SVG/AI"] },
        { title: "Resume Writing", description: "ATS-friendly CV + Cover Letter.", price: 1999, features: ["ATS format","Editable DOCX","1 revision"] },
        { title: "Video Editing (Shorts)", description: "15–60 sec Reels/TikTok with captions.", price: 2499, features: ["Captions","SFX","Color grade"] },
        { title: "YouTube Thumbnail", description: "CTR-focused thumbnail design.", price: 799, features: ["2 variants","PSD included"] },
        { title: "Instagram Post Pack (10)", description: "Editable Canva posts with hashtags.", price: 1499, features: ["10 posts","Captions","Hashtags"] },
        { title: "Facebook Post Pack (10)", description: "Branding-aligned static posts.", price: 1299, features: ["10 posts","Scheduling guide"] },
        { title: "TikTok Post Ideation (15)", description: "Hooks + scripts + descriptions.", price: 1199, features: ["15 hooks","Scripts","SEO tags"] },
        { title: "Ad Creative (Static/Video)", description: "High-converting ad creative package.", price: 2999, features: ["3 variants","Copy + CTA"] }
      ]);
    }

    if (productCount === 0) {
      await Product.insertMany([
        { title: "Wireless Earbuds", description: "BT 5.3, long battery.", price: 3999, image: "https://images.unsplash.com/photo-1585386959984-a4155223168f" },
        { title: "Smart Watch", description: "Heart rate + notifications.", price: 4999, image: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f" },
        { title: "LED Strip Lights", description: "RGB 5m kit.", price: 1499, image: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d" },
        { title: "Phone Case (Universal)", description: "Shockproof TPU.", price: 699, image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796" }
      ]);
    }

    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Seed failed" });
  }
});

app.listen(PORT, () => console.log(`API listening on ${PORT}`));
