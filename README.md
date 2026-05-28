# GitHub To Gumroad Funnel

Static funnel site for the Bandana-To-Business Seller Kit.

## What This Does

- Hosts persuasive landing page on GitHub Pages.
- Routes ready buyers to Gumroad checkout.
- Uses fallback email CTA until Gumroad product exists.
- Keeps source PDF/legal notes honest.

## Quick Start

1. Open `index.html` locally to preview.
2. Set Gumroad product URL in `config.js`.
3. Commit folder to GitHub.
4. Enable GitHub Pages.
5. Add final GitHub Pages URL to Gumroad product description/profile.

## Gumroad Not Ready Yet

Leave `gumroadUrl` blank in `config.js`. Buttons open email waitlist CTA.

When Gumroad is ready:

```js
window.FUNNEL_CONFIG = {
  gumroadUrl: "https://yourname.gumroad.com/l/bandana-business"
};
```

## Files

- `index.html` - landing page.
- `styles.css` - responsive visual design.
- `script.js` - Gumroad/waitlist button behavior.
- `config.js` - product settings.
- `GUMROAD_SETUP.md` - Gumroad setup checklist.
- `DEPLOY_TO_GITHUB_PAGES.md` - GitHub Pages deployment.
- `assets/hero-product.png` - product mockup image.
