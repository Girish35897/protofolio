# Sai Girish Makham — Personal Portfolio

A responsive, dark-themed personal portfolio built with HTML, CSS and vanilla JavaScript. It is intentionally static so it can be deployed directly to Netlify without a build step.

## Included
- Responsive portfolio homepage
- Profile photo (`profile.webp`)
- Interactive project case-study dialogs
- Netlify Forms contact form with honeypot spam field
- Submission confirmation page
- SEO title and description, Open Graph metadata
- Netlify security headers

## Preview locally
Open `index.html` in a browser, or run a local static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to Netlify
1. Extract the ZIP.
2. Create a GitHub repository and push the contents of this folder to it.
3. In Netlify, choose **Add new site → Import an existing project**.
4. Connect the GitHub repository.
5. Set the publish directory to `.` and leave the build command empty.
6. Deploy the site.
7. After the first deployment, submit a test enquiry through the live form. Netlify Forms detects forms at deploy time; if the form is not listed, trigger a new deploy after confirming `data-netlify="true"` is present.
8. In Netlify site settings, open Forms and configure email notifications for new submissions.

You can also drag and drop the extracted folder into Netlify's manual deploy area, then check that Forms has detected the form.

## Before public launch — personalize these items
- Verify every achievement metric and its disclosure permission.
- Add your LinkedIn profile URL to the footer/header once confirmed.
- Add a current resume PDF and a download link if you want one.
- Review role titles, employment dates and project descriptions.
- Consider adding a custom domain.
- Add a privacy policy page if you plan to collect and retain leads at scale.

## Contact form
The form is configured for Netlify Forms (`portfolio-enquiry`). Form submissions are stored in Netlify's dashboard. Configure notification emails in Netlify. The email address shown on the site is `girishmakham@gmail.com`.

## Important
The project descriptions are generalized and avoid client names. Review all claims before publishing, particularly production status, throughput, cost reduction and pipeline runtime figures.
