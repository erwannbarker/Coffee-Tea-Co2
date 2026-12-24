# Learn UI test automation by prompting Claude

An interactive course in Java, Maven and Selenium. It uses the Coffee & Tea Co2 shop as the site to test.

## Run it

You need two terminals.

1. In the `Coffee-Tea-Co2` folder, start the shop. Run `npm install` first if you haven't before.

   ```bash
   npm run dev
   ```

2. In the `Coffee-Tea-Co2/tutorial` folder, start the course. There's nothing to install.

   ```bash
   npm start
   ```

Then open http://localhost:3001. The shop is at http://localhost:3000.

If port 3001 is taken, choose another. In PowerShell: `$env:PORT=3005; npm start`

## Good to know

- Progress, notes and anything typed into a prompt are saved in the browser, on that computer only. Clearing the browser's data deletes them.
- The Java tests written during the course go in `Coffee-Tea-Co2/ui-tests`.

## Change the course

| File | What's there |
| --- | --- |
| `public/steps.js` | The steps, prompts, checks and shop facts |
| `public/practice.js` | The 18 exercises |
| `public/app.js` | How the pages work |
