# EasyServices — Full-Stack (React + Node + Mongo)

A professional website combining **Digital Services** and a simple **Shop**, with orders saved to MongoDB.

## Your Payment Details (already placed on /payment page)
- JazzCash: 03006447909 (Muhammad ALi)
- Easypaisa: 03006447909 (Muhammad Ali)
- SadaPay: 03068196464 (Fawad Haider)
- NayaPay: 03146977215 (Hamza Akbar)

## Quick Start (Local)
### 1) Backend
```
cd backend
cp .env.example .env
# Edit .env and set MONGODB_URI (MongoDB Atlas connection string)
npm install
npm run dev
```
The API runs on http://localhost:8080

Seed default items:
```
curl -X POST http://localhost:8080/api/seed
```

### 2) Frontend
```
cd frontend
cp .env.example .env
# If backend not on localhost, set VITE_API_URL to your backend URL
npm install
npm run dev
```
Frontend on http://localhost:5173

## Deploy (Same Day)
### Backend → Render (free)
1. Create a new **Web Service** on https://render.com
2. Connect your repo or upload `backend` folder.
3. Set **Build Command**: `npm install`
4. Set **Start Command**: `npm start`
5. Set env vars:
   - `MONGODB_URI` = your Atlas string
   - (Optional) `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `NOTIFY_EMAIL`
6. After deploy, note your API URL, e.g. `https://easyservices-api.onrender.com`
7. Seed items once:
   - POST `https://.../api/seed`

### Frontend → Netlify (free)
1. Drag-drop the `frontend` folder into Netlify (or connect repo).
2. Set **Build** = `npm run build` and **Publish directory** = `dist`
3. Set env var in Netlify:
   - `VITE_API_URL` = your backend URL from Render
4. Deploy. You get a public URL like `https://easyservices.netlify.app`

## API
- GET `/api/services` — list services
- GET `/api/products` — list products
- POST `/api/orders` — create order:
```
{
  "name": "Ali",
  "phone": "0300...",
  "email": "a@b.com",
  "address": "Lahore",
  "itemType": "service",
  "itemId": "<_id>",
  "itemTitle": "Logo Design",
  "paymentMethod": "Advance 20%",
  "notes": "Any details"
}
```

## Notes
- Email notifications will send only if SMTP is configured.
- Images in the shop are stock placeholders; replace with your own.
- Update pricing/text in backend seed route or edit in DB.
