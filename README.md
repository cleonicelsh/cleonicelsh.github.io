# Cleonice Lim — Portfolio Website

A plain HTML / CSS / JavaScript site. No build step, no frameworks, no accounts needed.

## What's in the folder

| File | What it does |
|---|---|
| `index.html` | The page skeleton. You rarely need to touch it. |
| **`content.js`** | **All the text.** Edit this to change anything you read on the site. |
| `styles.css` | Colours, fonts, spacing. Brand colours are at the very top (`:root`). |
| `main.js` | Builds the page from `content.js` and runs the animations. |
| `assets/` | Images from your portfolio deck. |

## Editing the content (no coding needed)

1. Open `content.js` in any text editor (VS Code, Notepad, TextEdit in plain-text mode).
2. Change the words between the quotation marks.
3. Save, then open `index.html` in your browser to check it.

Tips
- To add a job / project / skill: copy a whole `{ ... },` block and paste it after another.
- To remove one: delete its whole `{ ... },` block.
- Keep the commas, quotes and brackets exactly as they are. If the page goes blank, a comma or quote is missing: press F12 in the browser to see which line.
- To swap an image: replace the file in `assets/` with one of the same name, or change the filename in `content.js`.
- To change the colours: edit `--wine` (burgundy), `--wine-d` (deep burgundy), `--rose` (soft pink) and `--soft` (blush white) at the top of `styles.css`.
- The three "demos" in the AI section (copy hub, terminal, pipeline) use fictional sample text. The copy-hub sample lives in `main.js` under `SAMPLES`.

## Putting it online (all free, none need Claude)

- **Netlify Drop**: go to app.netlify.com/drop and drag this whole folder in. Done in 30 seconds.
- **Cloudflare Pages / Vercel**: create a project and upload the folder.
- **GitHub Pages**: put the files in a repository, then Settings → Pages → deploy from the main branch.
- Your own domain can be pointed at any of these later.

Fonts load from Google Fonts, so the site needs an internet connection to look exactly right. It falls back to system fonts offline.

## Before you publish (important)

This site mentions Disney+ work and quotes a recommendation from your manager. Before it goes live:
- Get brand / legal sign-off if your internship agreement or Disney policy requires it.
- The testimonial is shown without a name ("My manager at Disney+"). The quote text comes from your written recommendation, so still check your manager is comfortable with it being used.
- Everything on the site is high-level. No internal links, IDs, tokens, copy drafts or unreleased titles are included. The demo copy uses a fictional title.
- Your phone number is deliberately left off. Add it in `content.js` (`person`) if you want it shown.
