# Aditya Singh — Portfolio

A responsive, static portfolio site built from the supplied resume. It uses plain HTML, CSS, and JavaScript, with no build step or dependencies. GitHub Actions publishes the site to GitHub Pages after a push to `main` or `master`.

## Add the project demo URLs

Edit `projectLinks` in `script.js`:

```js
const projectLinks = {
  claims: "https://your-medical-claims-demo.example",
  roads: "https://your-road-damage-demo.example",
};
```

The corresponding “Live demo” shortcuts are already on each project card. The site displays them as pending until each URL is set.

## Publish with GitHub Pages

1. Create a GitHub repository for the portfolio and push this folder to its `main` or `master` branch.
2. In the repository settings, open **Pages** and choose **GitHub Actions** as the build and deployment source.
3. The `Deploy portfolio to GitHub Pages` workflow will publish each push. The deployment job shows the published URL.

The resume lists a personal email address and phone number. They are not included in this public site. Add contact details only if you want them published.
