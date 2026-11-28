const functions = require("firebase-functions/v1");
const { defineInt, defineSecret, defineString } = require("firebase-functions/params");
const nodemailer = require("nodemailer");

const smtpHost = defineString("SMTP_HOST");
const smtpPort = defineInt("SMTP_PORT", { default: 587 });
const smtpUsername = defineSecret("SMTP_USERNAME");
const smtpPassword = defineSecret("SMTP_PASSWORD");
const senderEmail = defineString("WELCOME_EMAIL_FROM");
const senderName = defineString("WELCOME_EMAIL_FROM_NAME", { default: "OpenWeather VN" });

function escapeHtml(value) {
    return value.replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;",
    })[character]);
}

exports.sendWelcomeEmail = functions
    .runWith({ secrets: [smtpUsername, smtpPassword] })
    .auth.user()
    .onCreate(async user => {
        if (!user.email) {
            functions.logger.info("Skipping welcome email for account without an email address.", {
                uid: user.uid,
            });
            return;
        }

        const port = smtpPort.value();
        const displayName = user.displayName ? user.displayName.trim() : "";
        const greeting = displayName ? `, ${displayName}` : "";
        const safeGreeting = displayName ? `, ${escapeHtml(displayName)}` : "";
        const transporter = nodemailer.createTransport({
            host: smtpHost.value(),
            port,
            secure: port === 465,
            auth: {
                user: smtpUsername.value(),
                pass: smtpPassword.value(),
            },
        });

        await transporter.sendMail({
            from: {
                name: senderName.value(),
                address: senderEmail.value(),
            },
            to: user.email,
            subject: "Welcome to OpenWeather VN",
            text: `Welcome${greeting}!\n\nYour OpenWeather VN account is ready. Sign in to explore the Vietnam weather dashboard.`,
            html: `<p>Welcome${safeGreeting}!</p><p>Your OpenWeather VN account is ready. Sign in to explore the Vietnam weather dashboard.</p>`,
        });

        functions.logger.info("Welcome email sent.", { uid: user.uid });
    });
