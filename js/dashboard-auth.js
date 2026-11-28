import {
    auth,
    authReady,
    firebaseConfigured,
    onAuthStateChanged,
    saveUserProfile,
    signOutUser,
} from "./firebase-auth.js";

function showProfile(user) {
    const name = user.displayName || user.email || "Signed-in user";
    const initials = name.trim().charAt(0).toUpperCase() || "U";
    document.getElementById("authenticatedUserName").textContent = name;
    document.getElementById("userAvatarInitial").textContent = initials;
    document.getElementById("authenticatedUserEmail").textContent = user.email || "";
}

window.logoutUser = async function () {
    const button = document.getElementById("logoutButton");
    button.disabled = true;
    try {
        await signOutUser();
        window.location.replace("home.html");
    } catch (error) {
        button.disabled = false;
        window.alert(`Could not sign out: ${error.message}`);
    }
};

if (!firebaseConfigured) {
    window.location.replace("login.html?reason=configure-firebase");
} else {
    authReady
        .then(() => onAuthStateChanged(auth, user => {
            saveUserProfile(user);
            if (!user) {
                window.location.replace("login.html?next=dashboard");
                return;
            }

            showProfile(user);
            document.body.classList.remove("auth-pending");
        }))
        .catch(error => {
            window.location.replace(`login.html?reason=${encodeURIComponent(error.message)}`);
        });
}
