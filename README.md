# Ihwe Ade Mathias — Developer Portfolio

A single-page portfolio built with HTML, CSS, and JavaScript. It presents my software projects, development training, technical skills, and contact details.

## Preview locally

Run this command from the repository root and open [localhost:8000](http://localhost:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Update the site

- Edit biography, skills, project cards, credentials, and contact details in `index.html`. The hero and Contact sections both contain profile links.
- Update project previews alongside the source links when the projects change. The current previews are readable HTML examples based on the project repositories. Store any future screenshot assets in `assets/images/projects/`.
- Update `assets/documents/mathias-cv.pdf` when the public CV changes. Both download buttons use this file.
- Adjust visual styles in `css/style.css` and mobile navigation in `js/script.js`. Instrument Sans is served locally under the [SIL Open Font License](assets/fonts/OFL.txt).

## Deploy with GitHub Pages

In the repository's **Settings → Pages**, choose **Deploy from a branch** and select the default branch and `/ (root)`. After deployment, open the HTTPS URL and verify the portrait, navigation, project links, and CV downloads.

See [requirements.md](requirements.md) for scope, [design.md](design.md) for the approved layout, and [tasks.md](tasks.md) for the launch checklist.
