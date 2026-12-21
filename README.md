# Coffee & Tea Co2

An online shop for coffee and tea, with one-off orders and subscription packages. Built with Next.js, TypeScript and MUI.

## Run it

You need Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Other commands: `npm run build`, `npm start` and `npm run lint`.

## What it does

- Browse, search, filter and sort coffee and tea
- Choose a size, a grind or tea style, and a quantity
- Subscribe to a Solo, Duo or Household package every 1, 2 or 4 weeks
- Create an account with a username and password
- Check out, then see past orders
- Skip, pause, resume or cancel a subscription

## Where things are

| Path | What's there |
| --- | --- |
| `src/app` | Pages |
| `src/components` | Interface |
| `src/lib/catalogue.ts` | Products, packages and prices (sample data) |
| `src/lib/storage.ts` | The only code that touches local storage |
| `src/lib/auth.ts` | Accounts and login |
| `src/lib/shop.ts` | Basket, orders and subscriptions |

## Before this goes live

This is a demo. Everything is saved in the visitor's own browser, so data doesn't move between devices and clearing the browser deletes it.

- **Accounts aren't secure yet.** Passwords are salted and hashed, but login is checked in the browser and can be bypassed. Move it to a server when the database is added.
- **Prices are worked out in the browser.** A server must recalculate them before any payment.
- **No payment is taken**, and subscriptions don't create repeat orders.
