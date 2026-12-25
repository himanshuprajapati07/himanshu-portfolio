# Himanshu Prajapati Portfolio
React, Vite, Tailwind CSS, Framer Motion, Lucide.

Structure: `src/App.jsx` (sections), `src/data.js` (content), `public/` (photo, logo, resume).

    npm install
    npm run dev
    npm run build

## Setup
- Contact details: `src/data.js`.
- Screenshots and demos: set `image` and `demo` in `src/data.js`.

## Deploy (Vercel)
1. Push this folder to a GitHub repo.
2. Vercel > Add New Project > import it (Vite preset, output `dist`).
3. Add the three `VITE_EMAILJS_*` variables under Environment Variables, then deploy.
4. In `index.html`, change `og:image` to the full deployed URL.

## EmailJS setup
1. Sign up at emailjs.com, add a Gmail service for prajapatihimanshu0712@gmail.com.
2. Create a template. To: prajapatihimanshu0712@gmail.com. Reply To: {{reply_to}}. Subject: New Portfolio Contact – {{subject}}. Body:

       You have received a new message through Himanshu Prajapati's portfolio.
       Recruiter Name: {{from_name}}
       Recruiter Email: {{reply_to}}
       Company: {{company}}
       Subject: {{subject}}
       Message:
       {{message}}

3. Copy `.env.example` to `.env` and fill in the service ID, template ID and public key.
4. Add the same variables in Vercel, then redeploy.
5. In EmailJS, restrict allowed domains (if your plan offers it) and keep rate limits or CAPTCHA on. The honeypot and cooldown only run in the browser.
