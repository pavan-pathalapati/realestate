# Real Estate Lead Capture Website

A responsive static landing page for plot and villa buyer enquiries.

## Configure n8n
Edit `config.js` and paste your n8n Production Webhook URL into `webhookUrl`. The page sends a JSON POST containing `name`, `email`, and `interest` (an empty string when no interest is selected).

Configure the n8n Webhook node for POST and allow cross-origin requests from your GitHub Pages site, including the `Content-Type` header.

## Publish with GitHub Pages
In GitHub, open Settings → Pages. Choose **Deploy from a branch**, select `main` and `/(root)`, then save. Your site will be published at `https://pavan-pathalapati.github.io/realestate/` after GitHub Pages finishes deploying.

No build step, server, or paid hosting is required. Do not put secret keys in public website files.