# Deploy To GitHub Pages

## Option A: Existing Repository

1. Put `github-gumroad-funnel/` in your repo.
2. Rename folder to `docs/` if you want classic GitHub Pages setup.
3. Commit and push.
4. Go to GitHub repository settings.
5. Open **Pages**.
6. Set source branch to `main`.
7. Set folder to `/docs`.
8. Save.

## Option B: New Repository

1. Create repo: `bandana-business-funnel`.
2. Copy these files into repo root:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `config.js`
   - `assets/`
3. Commit and push.
4. Enable GitHub Pages from root.

## Update Gumroad Link

When Gumroad product is live, edit `config.js`:

```js
gumroadUrl: "https://yourname.gumroad.com/l/bandana-business"
```

## Custom Domain Later

After first sales, add a domain:

- `bandanabusiness.com`
- `pettailorkit.com`
- `tinytailorfunnel.com`

Point domain to GitHub Pages in repo Pages settings.

## Pre-Publish Checklist

- [ ] Gumroad URL set or waitlist email correct.
- [ ] Hero image loads.
- [ ] Buttons work.
- [ ] Mobile layout checked.
- [ ] Legal/source wording visible.
- [ ] Product ZIP uploaded to Gumroad.
- [ ] Test purchase completed on Gumroad.
