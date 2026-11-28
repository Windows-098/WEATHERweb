import {
    auth,
    authReady,
    createEmailAccount,
    firebaseConfigured,
    onAuthStateChanged,
    saveUserProfile,
    sendPasswordResetEmail,
    signInWithEmail,
    signInWithGoogle as firebaseGoogleSignIn,
} from "./firebase-auth.js";

const authStatus = document.getElementById("authStatus");
const loginSubmit = document.getElementById("loginSubmit");
const signupSubmit = document.getElementById("signupSubmit");

function showAuthStatus(message, type = "error") {
    authStatus.textContent = message;
    authStatus.className = type === "error"
        ? "mb-4 rounded-lg border border-error/40 bg-error-container/30 px-3 py-2 text-sm text-error"
        : "mb-4 rounded-lg border border-tertiary/40 bg-tertiary/10 px-3 py-2 text-sm text-tertiary";
    authStatus.hidden = false;
}

function describeAuthError(error) {
    const messages = {
        "auth/invalid-credential": "The email or password is incorrect.",
        "auth/email-already-in-use": "An account already uses this email.",
        "auth/invalid-email": "Enter a valid email address.",
        "auth/weak-password": "Choose a password with at least 6 characters.",
        "auth/popup-closed-by-user": "The Google sign-in window was closed before finishing.",
        "auth/popup-blocked": "Your browser blocked the Google sign-in window. Allow pop-ups and try again.",
        "auth/unauthorized-domain": "Add this website's hostname to Firebase Authentication's authorized domains.",
        "auth/operation-not-allowed": "Enable this sign-in method in Firebase Authentication settings.",
        "auth/network-request-failed": "Network error. Check your connection and try again.",
    };
    return messages[error.code] || error.message || "Sign-in failed. Please try again.";
}

async function handleAuthSubmit(event, mode) {
    event.preventDefault();
    const submitButton = mode === "signup" ? signupSubmit : loginSubmit;
    submitButton.disabled = true;
    authStatus.hidden = true;

    try {
        if (mode === "signup") {
            const name = document.getElementById("signup-name").value.trim();
            const email = document.getElementById("signup-email").value.trim();
            const password = document.getElementById("signup-password").value;
            await createEmailAccount(email, password, name);
        } else {
            const email = document.getElementById("login-email").value.trim();
            const password = document.getElementById("login-password").value;
            await signInWithEmail(email, password);
        }

        await authReady;
        window.location.replace("dashboard.html");
    } catch (error) {
        showAuthStatus(describeAuthError(error));
    } finally {
        submitButton.disabled = false;
    }
}

async function signInWithGoogle() {
    authStatus.hidden = true;
    try {
        if (window.location.protocol === "file:") {
            throw new Error("Run this site from http://localhost or an HTTPS host to use Firebase Google sign-in.");
        }
        await firebaseGoogleSignIn();
        window.location.replace("dashboard.html");
    } catch (error) {
        showAuthStatus(describeAuthError(error));
    }
}

async function resetPassword() {
    const email = document.getElementById("login-email").value.trim();
    if (!email) {
        showAuthStatus("Enter your email address first, then choose Forgot password.");
        return;
    }

    try {
        await sendPasswordResetEmail(email);
        showAuthStatus("If an account exists for this email, Firebase will send a password reset link.", "success");
    } catch (error) {
        showAuthStatus(describeAuthError(error));
    }
}

function switchAuthTab(tab) {
    const paneLogin = document.getElementById("pane-login");
    const paneSignup = document.getElementById("pane-signup");
    const tabLogin = document.getElementById("tab-login");
    const tabSignup = document.getElementById("tab-signup");

    paneLogin.classList.toggle("hidden", tab !== "login");
    paneSignup.classList.toggle("hidden", tab !== "signup");
    tabLogin.className = tab === "login"
        ? "flex-1 py-2 text-center rounded-md font-label-code text-label-code transition-all duration-200 bg-surface-container-high text-primary shadow-sm flex items-center justify-center gap-1.5"
        : "flex-1 py-2 text-center rounded-md font-label-code text-label-code transition-all duration-200 text-on-surface-variant hover:text-on-surface flex items-center justify-center gap-1.5";
    tabSignup.className = tab === "signup"
        ? "flex-1 py-2 text-center rounded-md font-label-code text-label-code transition-all duration-200 bg-surface-container-high text-primary shadow-sm flex items-center justify-center gap-1.5"
        : "flex-1 py-2 text-center rounded-md font-label-code text-label-code transition-all duration-200 text-on-surface-variant hover:text-on-surface flex items-center justify-center gap-1.5";
    authStatus.hidden = true;
}

function togglePasswordVisibility(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);
    input.type = input.type === "password" ? "text" : "password";
    icon.textContent = input.type === "password" ? "visibility" : "visibility_off";
}

function checkPasswordStrength(value) {
    const bars = [1, 2, 3].map(index => document.getElementById(`bar-${index}`));
    const label = document.getElementById("strength-label");
    const characters = Array.from(value);
    const characterTypes = [
        /[a-z]/.test(value),
        /[A-Z]/.test(value),
        /\d/.test(value),
        /[^a-zA-Z0-9]/.test(value),
    ].filter(Boolean).length;
    const characterCounts = new Map();
    characters.forEach(character => {
        characterCounts.set(character, (characterCounts.get(character) || 0) + 1);
    });
    const mostRepeatedRatio = characters.length
        ? Math.max(...characterCounts.values()) / characters.length
        : 0;
    const distinctCharacters = characterCounts.size;
    const repetitive = mostRepeatedRatio >= 0.5 && distinctCharacters < 8;
    const strength = !value
        ? 0
        : !repetitive && (
            (characters.length >= 10 && characterTypes >= 3)
            || (characters.length >= 20 && distinctCharacters >= 8)
        )
            ? 3
            : characters.length >= 6 && characterTypes >= 2 && !repetitive
                ? 2
                : 1;
    const classes = ["bg-error", "bg-secondary-container", "bg-tertiary"];

    bars.forEach((bar, index) => {
        bar.className = "h-full w-1/3 rounded-full transition-colors duration-300";
        if (index < strength) bar.classList.add(classes[strength - 1]);
        else bar.classList.add("bg-surface-variant");
    });

    label.textContent = value.length === 0
        ? "Strength: Enter password"
        : ["", "Strength: Weak", "Strength: Moderate", "Strength: Strong"][strength];
    label.className = strength === 1
        ? "text-error"
        : strength === 3 ? "text-tertiary" : strength === 2 ? "text-secondary" : "text-outline";
}

window.switchAuthTab = switchAuthTab;
window.togglePasswordVisibility = togglePasswordVisibility;
window.checkPasswordStrength = checkPasswordStrength;
window.handleAuthSubmit = handleAuthSubmit;
window.signInWithGoogle = signInWithGoogle;
window.resetPassword = resetPassword;

if (!firebaseConfigured) {
    showAuthStatus(window.location.protocol === "file:"
        ? "Firebase sign-in requires localhost or HTTPS. Serve the project, then configure js/firebase-config.js."
        : "Firebase is not configured yet. Add your Firebase web app settings in js/firebase-config.js.");
} else {
    authReady
        .then(() => onAuthStateChanged(auth, user => {
            saveUserProfile(user);
            if (user) window.location.replace("dashboard.html");
        }))
        .catch(error => showAuthStatus(describeAuthError(error)));
}

const initialAuthMode = new URLSearchParams(window.location.search).get("mode");
if (initialAuthMode === "signup") switchAuthTab("signup");
const authReason = new URLSearchParams(window.location.search).get("reason");
if (authReason) showAuthStatus(authReason);
