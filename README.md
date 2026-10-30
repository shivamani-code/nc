# 📈 NexTrade

A crypto **paper-trading** platform: sign up, get **$100,000 in virtual funds**, and buy/sell crypto at live market prices with portfolio tracking, charts and a cinematic landing page.

🔗 **Live demo:** https://nc-brown.vercel.app

## ✨ Features

- **Auth** – sign up, log in, forgot password and OAuth callback via Supabase Auth; route protection that sends signed-out users to `/login`
- **Onboarding** – experience level and trading-interest steps, then a $100k virtual starting balance
- **Trade** – BTC, ETH, SOL, AVAX, MATIC, XRP and BNB pairs with:
  - Live prices from the Binance public API
  - TradingView chart widget
  - Order book, recent executions and open positions panels
  - Market buy/sell executed **atomically** through a Postgres RPC (`execute_paper_trade`) that checks balance, updates positions and logs the trade + transaction
- **Dashboard** – portfolio summary, positions, recent transactions, trending assets/watchlist and global market overview (CoinGecko)
- **Portfolio, Analytics & Settings** pages
- **Admin panel** – overview, users, markets, trading, compliance, security and system pages (UI with sample data)
- **Landing page** – animated hero, word reveal, particles and cursor-reactive effects (Framer Motion)
- Light/dark theme

## 🛠️ Tech Stack

| Area | Tech |
|------|------|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, shadcn/ui (Radix UI), Lucide icons |
| Animation | Framer Motion |
| Charts | Recharts, TradingView widget |
| Forms | React Hook Form + Zod |
| Backend | Supabase (Postgres, Auth, RPC) |
| Market data | Binance API, CoinGecko API |

## 📁 Project Structure

```
nc-trade/
├── app/
│   ├── page.tsx              # Landing page
│   ├── login/ signup/ forgot-password/ onboarding/
│   ├── auth/callback/        # Supabase auth callback
│   ├── dashboard/            # Overview, trade, portfolio, analytics, settings
│   └── admin/                # Admin panel pages
├── components/               # shadcn/ui components + TradingView chart
├── hooks/                    # useAuth, useDashboardData, …
├── services/                 # Market, trades, positions, portfolio, watchlist…
├── lib/supabase/             # Browser/server clients + session middleware
├── supabase/
│   ├── schema.sql            # Tables: profiles, portfolios, trades, positions, watchlists, transactions
│   └── rpc_execute_paper_trade.sql
├── types/database.types.ts
└── proxy.ts                  # Auth/session route guard
```

## 🚀 Run Locally

**Prerequisites:** Node.js 18+, pnpm (or npm), a Supabase project.

```bash
git clone https://github.com/shivamani-code/nc-trade.git
cd nc-trade
pnpm install
cp .env.example .env.local   # then fill in your Supabase keys
```

Set up the database: in the Supabase SQL editor run `supabase/schema.sql`, then `supabase/rpc_execute_paper_trade.sql`.

```bash
pnpm dev        # http://localhost:3000
```

Other scripts: `pnpm build`, `pnpm start`, `pnpm lint`.

## 🔑 Environment Variables

See `.env.example`:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_ENABLE_ANALYTICS=true
NEXT_PUBLIC_MAINTENANCE_MODE=false
```

> ⚠️ Paper trading only – no real money or real orders are involved.
