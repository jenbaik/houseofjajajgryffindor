# 🏠 House of JAJAJ — Points Scoreboard

A magical house points tracker for Jack, Jackson, Alex, Austin, and Jen. Built with an Avatar: The Last Airbender × Quidditch aesthetic.

## Tech Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** for styling
- **Vercel KV** (Redis) for persistence
- **canvas-confetti** for point celebration animations
- **Cinzel** font (Google Fonts) for display headings

---

## Local Development

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Vercel KV environment variables

Create a `.env.local` file in the project root:

```env
KV_URL=your_kv_url_here
KV_REST_API_URL=your_kv_rest_api_url_here
KV_REST_API_TOKEN=your_kv_rest_api_token_here
KV_REST_API_READ_ONLY_TOKEN=your_kv_rest_api_read_only_token_here
```

To get these values:
1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Create a new KV (Redis) store or connect an existing one
3. In the store settings, find the **`.env.local` snippet** and copy it

### 3. Add your logo

Drop your `logo.png` into the `/public` folder. The header uses `<img src="/logo.png" />`.

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deployment to Vercel

### Option A: Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. When asked about environment variables, add the four KV vars above.

### Option B: GitHub Integration

1. Push this repo to GitHub
2. Import it at [vercel.com/new](https://vercel.com/new)
3. In **Environment Variables**, add the four `KV_*` values
4. Deploy!

---

## Features

- **Scoreboard** — ranked housemate cards with element-themed styling (earth, water, air, fire)
- **Give Points modal** — 3-step flow: pick giver → pick recipient → amount + description
- **Confetti + Golden Snitch** animation on point submission
- **Person detail pages** — full point history with expandable entries
- **Avatar elements**: Jack=Earth 🪨, Jackson=Water 💧, Alex=Air 💨, Austin=Fire 🔥, Jen=Water(teal) 🌊
- **Trophy 🏆** treatment for the #1 ranked housemate
- **Dark mode** by default

---

## API Routes

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/scores` | All housemates with total points + rank |
| `GET` | `/api/history/[id]` | Point history for one person (reverse-chron) |
| `POST` | `/api/points` | Add a point entry |

### POST /api/points body

```json
{
  "recipientId": "jack",
  "giverId": "jen",
  "amount": 10,
  "description": "Amazing dinner cooking"
}
```

Valid `recipientId` / `giverId` values: `jack`, `jackson`, `alex`, `austin`, `jen`
