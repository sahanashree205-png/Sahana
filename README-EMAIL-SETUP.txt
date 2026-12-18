SAHANA SHREE C N — PORTFOLIO (EMAIL FIXED)
================================================

WHAT WAS FIXED
- The old contact form only created a mailto link. It depended on the visitor's
  computer having a default email application configured, so it often appeared
  not to work.
- The form now submits through FormSubmit's AJAX email service.
- Submissions are delivered to sahanashree205@gmail.com, with the visitor's
  email set as Reply-To so you can reply directly from your inbox.
- If that service is unavailable, the page displays a Gmail compose fallback
  with the recipient, subject, and message already filled in.
- Existing portfolio sections and asset files are preserved.

IMPORTANT: ONE-TIME EMAIL ACTIVATION
1. Open this folder in VS Code.
2. Install/use the "Live Server" extension.
3. Right-click index.html and choose "Open with Live Server".
4. Submit a real test message from the Contact section.
5. For the first submission, FormSubmit sends an activation/confirmation email
   to sahanashree205@gmail.com. Open that inbox and click the activation link.
6. After activation, submit another test message. It should arrive by email.
7. Check Spam/Junk if the message is not in Inbox.

The first-time activation is required by FormSubmit and cannot be completed
inside this ZIP. The website does not need an email password or API key.
The form needs an internet connection and the FormSubmit service.

RUN IN VS CODE
1. Extract the ZIP.
2. Open the extracted "Sahana-Portfolio-Fixed" folder in VS Code.
3. Open index.html with Live Server.
Do not open the ZIP directly.

EMAIL RECIPIENT
sahanashree205@gmail.com

TROUBLESHOOTING
- If the activation email does not arrive, check Spam/Junk and confirm the
  recipient address in script.js.
- If automatic sending fails, use the "Open Gmail to send the message" link
  shown below the form.
- If the form waits for more than 15 seconds, it stops waiting and shows the
  Gmail fallback. A timeout means delivery was not confirmed; check your inbox
  before resending to avoid duplicates.
- Gmail fallback requires you to be signed in to Gmail and click Send yourself.
- Do not add an email password to the HTML or JavaScript files.

NOTE
This is a static HTML/CSS/JavaScript portfolio. The email service is provided
by FormSubmit; the site itself does not run a private server.
