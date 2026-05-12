# Jason Manning Personal Website

An ultra-basic static personal site for `jasonmanning.me`.

## Run Locally

```bash
npm start
```

Open `http://127.0.0.1:3000`.

## Edit Content

- Main page markup: `public/index.html`
- Styles: `public/styles.css`
- Project cards and photo list: `public/app.js`
- Photography files: `public/photos/`

To add a photo, put the image in `public/photos/`, then add it to `photoManifest` in `public/app.js`:

```js
{
  src: "/photos/my-photo.jpg",
  alt: "Short accessible description",
  caption: "Photo caption"
}
```

## Deploy

The cleanest low-maintenance path is GitHub Pages:

1. Create a GitHub repository for this folder.
2. Push the site code.
3. Enable GitHub Pages for the repository.
4. In GoDaddy DNS, point `jasonmanning.me` to GitHub Pages.

This project has no build step, so the `public/` folder can also be deployed to Netlify, Vercel, Cloudflare Pages, or any static web host.
