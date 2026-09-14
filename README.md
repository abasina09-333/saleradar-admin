# SaleRadar Pakistan — Admin Dashboard

Modern web-based Admin Dashboard for **SaleRadar Pakistan** ("Never Miss a Sale").

Allows brand managers and platform administrators to manage fashion brands, publish sales with push notifications, create calendar events, and monitor platform metrics.

## Tech Stack
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS & Lucide React icons
- **Icons**: Lucide React
- **API Client**: Axios / Fetch integration with `saleradar-backend`

## Key Modules
1. **Overview Dashboard**: High-level metrics (Total Brands, Active Sales, Upcoming Sales, Users, Notifications Sent).
2. **Brands Management**: Add, view, edit fashion brands (Sapphire, Khaadi, Outfitters, J., etc.) with logos, website URLs, categories, and active status.
3. **Sales Manager**: Create and publish sales with discount badges, dates, cover images, and official store URLs. Automatic push notification trigger.
4. **Events Calendar**: Organize exhibition galas, seasonal sales, and midnight fashion launches.
5. **Push Notifications**: Dispatch targeted alerts (e.g. "Sapphire Live", "Khaadi 50% Off") to user segments (All Users, Women's Wear, Lawn Enthusiasts).

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Dashboard opens at `http://localhost:5173`.

### 3. Build for Production
```bash
npm run build
```
Production build artifacts will be generated in `dist/`.
