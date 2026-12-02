# Shree Ganesha Farm website

Gujarati-first React site built from the FigCraft design.

## Run locally

\`\`\`powershell
npm install
npm run dev
\`\`\`

Create a production build with \`npm run build\`; preview it locally with \`npm run preview\`.

The booking form opens a WhatsApp enquiry with the submitted details. Venue photos are stored in \`public/images\`.

## GitHub Pages

The build uses relative asset paths so the site can run at a GitHub Pages repository URL. The workflow at \`.github/workflows/deploy.yml\` builds \`dist\` and deploys it with GitHub Pages when changes are pushed to \`main\`.

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.