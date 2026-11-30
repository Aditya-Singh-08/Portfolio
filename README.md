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

## GitHub Pages

This repository is configured to publish through GitHub Actions. A push to `main` or `master` runs the `Deploy portfolio to GitHub Pages` workflow and updates the live site: <https://aditya-singh-08.github.io/Portfolio/>.

The resume lists a personal email address and phone number. They are not included in this public site. Add contact details only if you want them published.
