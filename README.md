# TOC Classroom — Theory of Computation

A bilingual, beginner-to-advanced interactive Theory of Computation classroom with 70 lessons, expanded tutor notes, symbol explanations, practice problems, quizzes, and interactive demonstrations. Bengali and English. Separate DIU CSE228 Midterm and Final topic sections.

Developed by **Shahin Faruque Rupom**  
GitHub: https://github.com/shahinfaruquerupom

## Publish on GitHub Pages

This is a self-contained static website: HTML, CSS and JavaScript. No server, dependencies, API keys, or build step are required.

1. Create a repository named `toc-classroom` in your GitHub account. Choose Public if you want a public site and use GitHub Free.
2. Extract the ZIP and upload its **contents** (including `index.html`, all the JS and CSS files, and `.nojekyll`) to the root of the repository's `main` branch. Do not upload only the ZIP or place everything inside an extra folder.
3. Commit the files. Open repository **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, then choose **main** and **/ (root)**. Click Save.
5. Wait until Pages reports the deployment succeeded. The expected URL for that repository is https://shahinfaruquerupom.github.io/toc-classroom/ — verify the actual URL in Settings → Pages.

GitHub Pages help: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## বাংলা নির্দেশনা

ZIP extract করে ভিতরের সব ফাইল GitHub-এর নতুন `toc-classroom` repository-র main branch-এর root-এ upload করো। Settings → Pages → Deploy from a branch → main → / (root) → Save। Deploy সম্পন্ন হলে GitHub যে URL দেখাবে সেটি খুলে দেখো।

## Local preview

For a local test, from this directory run `python3 -m http.server 8000` and open `http://localhost:8000`. Learning progress is stored locally in the browser, not in a server database. GitHub Pages has a different browser origin from the original hosted site, so the original site's local progress will not carry over automatically.
