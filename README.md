# Switch Off. Think Green.

A small, static, mobile-friendly energy-awareness webpage for the University of Vocational Technology student group project. It needs no installation or build process.

## Files

- `index.html`: editable page content
- `styles.css`: layout, colour and responsive styles
- `app.js`: optional daily checklist saved only in the visitor's browser
- `wristband-updated.jpg`: the exact user-selected wristband design image
- `energy-saving.gif`: animated campaign graphic shown in the "One switch. A better tomorrow." section
- `.nojekyll`: tells GitHub Pages to serve these static files without Jekyll

## Preview

Open `index.html` in a browser. The advice works without JavaScript. Checklist persistence depends on the browser allowing local storage.

## Publish with GitHub Pages

1. Choose a repository in the intended GitHub account. A public repository works with GitHub Free.
2. Upload this folder's contents to the repository root on the `main` branch. Ensure `index.html`, `.nojekyll`, the CSS/JS files and the wristband image are included.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, then **Save**.
5. Wait for deployment to finish and use **Visit site** to open the published page. Copy the exact live address from GitHub Pages. The repository address itself is not the webpage address.
6. Open the live page on a phone. Confirm the advice, images and checklist work before printing a QR code.

Official instructions: [creating a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) and [configuring the publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## QR code and artwork

Generate the production QR code from the exact, working, public HTTPS webpage address. Keep that address stable after printing. The QR shown in the supplied concept image is not a verified production code. Do not claim that it opens this page until its destination and scanability have been checked.

At the supplier stage, verify the official University of Vocational Technology logo and check the final printed QR on a sample wristband. A digital scan does not establish that a curved, printed 12.7 mm-wide band will scan reliably.

## Content and privacy

The page is a student campaign, not an official university policy. It makes no energy or financial savings claims. Lab procedures and staff instructions take priority. Checklist ticks are saved in local browser storage. When a student presses **Submit today's checklist**, their registration number and the five ticks are sent to the campaign's Google Form, and Google adds a timestamped row to the linked Google Sheet. Nothing is sent before Submit is pressed. There are no analytics, accounts or external fonts.

## Checklist results (Google Form)

The submit settings are at the top of `app.js` (`SUBMIT`). The form needs six questions in this order: a short-answer "Registration number" and five Yes/No multiple-choice questions, one per checklist item. Set `action` to the form's `.../formResponse` address and fill in each question's `entry.` number from the form's pre-filled link. If `action` is empty, the Submit section stays hidden.

The page's further-reading links identify the primary energy guidance used. The wristband artwork was supplied by the user for this project.

