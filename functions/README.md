# Welcome email function

This Firebase Authentication trigger sends a welcome email when a new account is created. It uses SMTP from a Cloud Function; SMTP credentials are stored as Firebase secrets and are never exposed to the browser.

From the `WEb` directory:

1. Set the SMTP credentials as Firebase secrets:

   ```powershell
   firebase functions:secrets:set SMTP_USERNAME --project hello-6dba2
   firebase functions:secrets:set SMTP_PASSWORD --project hello-6dba2
   ```

2. Deploy the function:

   ```powershell
   firebase deploy --only functions:sendWelcomeEmail --project hello-6dba2
   ```

   On first deploy, Firebase prompts for `SMTP_HOST`, `SMTP_PORT`, and `WELCOME_EMAIL_FROM`. `WELCOME_EMAIL_FROM_NAME` defaults to `OpenWeather VN`. Use an SMTP provider and sender address authorized by that provider.
