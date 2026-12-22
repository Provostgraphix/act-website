# ACT website

Pages
- index.html (Home), about.html, work.html, gallery.html, feedback.html, thanks.html, faith.html, leadership.html, news.html, contact.html, donate.html

Other files
- css/style.css: the design
- js/script.js: loads the text from the content folder
- content/site.json and content/news.json: the text the owner can edit
- admin/: the content editor (open /admin on the live site)
- images/: logo and uploaded pictures

Set up the editor
1. Create a GitHub account and a repository, then upload all these files to it.
2. In admin/config.yml, change the repo line to your-username/your-repository.
3. In Netlify, choose Add new project, then Import from Git, and pick the repository.
4. Create a GitHub OAuth application (GitHub Settings, Developer settings, OAuth apps). Use the Netlify site address as the Homepage URL and https://api.netlify.com/auth/done as the callback URL.
5. In Netlify, open Project configuration, Access and security, OAuth, Authentication providers, and install the GitHub provider with the client ID and secret.
6. Open your-site-address/admin and log in with GitHub. Each editor needs a GitHub account and push access to the repository.

Feedback form
- feedback.html uses Netlify Forms. Messages appear in the Forms section of the Netlify project after the first test message.
- In the Netlify project settings, add an email notification for form submissions so each message also arrives by email.

Link previews
- The og:image tag in each page points to https://actintl.netlify.app/images/logo.jpg. Change it if the site address changes.
