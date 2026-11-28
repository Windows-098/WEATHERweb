import {
    auth,
    authReady,
    firebaseConfigured,
    onAuthStateChanged,
    saveUserProfile,
    signOutUser,
} from "./firebase-auth.js";

const authButton = document.getElementById("authBtnContainer");
const profile = document.getElementById("userProfileContainer");
const name = document.getElementById("loggedUsername");
const avatar = document.getElementById("avatarInitial");

function renderProfile(user) {
    if (!user) {
        authButton.style.display = "block";
        profile.style.display = "none";
        saveUserProfile(null);
        return;
    }

    const displayName = user.displayName || user.email || "Account";
    authButton.style.display = "none";
    profile.style.display = "flex";
    name.textContent = displayName;
    avatar.textContent = displayName.charAt(0).toUpperCase();
    saveUserProfile(user);
}

window.logoutUser = async function () {
    try {
        await signOutUser();
    } catch (error) {
        window.alert(`Could not sign out: ${error.message}`);
    }
};

if (firebaseConfigured) {
    authReady
        .then(() => onAuthStateChanged(auth, renderProfile))
        .catch(error => window.alert(`Could not restore sign-in: ${error.message}`));
} else {
    renderProfile(null);
}
