import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {
    browserLocalPersistence,
    createUserWithEmailAndPassword,
    getAuth,
    GoogleAuthProvider,
    onAuthStateChanged,
    setPersistence,
    signInWithEmailAndPassword,
    signInWithPopup,
    sendPasswordResetEmail as firebaseSendPasswordResetEmail,
    signOut,
    updateProfile,
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import FIREBASE_CONFIG from "./firebase-config.js";

export const USER_PROFILE_STORAGE_KEY = "weatherUserProfile";

export const firebaseConfigured = [
    FIREBASE_CONFIG.apiKey,
    FIREBASE_CONFIG.authDomain,
    FIREBASE_CONFIG.projectId,
    FIREBASE_CONFIG.appId,
].every(value => value && !value.startsWith("YOUR_"));

export const firebaseApp = firebaseConfigured ? initializeApp(FIREBASE_CONFIG) : null;
export const auth = firebaseApp ? getAuth(firebaseApp) : null;

export const authReady = auth
    ? setPersistence(auth, browserLocalPersistence)
    : Promise.resolve();

export function saveUserProfile(user) {
    if (!user) {
        localStorage.removeItem(USER_PROFILE_STORAGE_KEY);
        return;
    }

    localStorage.setItem(USER_PROFILE_STORAGE_KEY, JSON.stringify({
        uid: user.uid,
        displayName: user.displayName || "",
        email: user.email || "",
        photoURL: user.photoURL || "",
    }));
}

export async function signInWithGoogle() {
    await authReady;
    if (!auth) throw new Error("Firebase is not configured. Add your Firebase web app settings first.");
    return signInWithPopup(auth, new GoogleAuthProvider());
}

export async function signInWithEmail(email, password) {
    await authReady;
    if (!auth) throw new Error("Firebase is not configured. Add your Firebase web app settings first.");
    return signInWithEmailAndPassword(auth, email, password);
}

export async function createEmailAccount(email, password, displayName) {
    await authReady;
    if (!auth) throw new Error("Firebase is not configured. Add your Firebase web app settings first.");

    const credential = await createUserWithEmailAndPassword(auth, email, password);
    if (displayName) {
        await updateProfile(credential.user, { displayName });
    }
    return credential;
}

export async function sendPasswordResetEmail(email) {
    await authReady;
    if (!auth) throw new Error("Firebase is not configured. Add your Firebase web app settings first.");
    return firebaseSendPasswordResetEmail(auth, email);
}

export async function signOutUser() {
    await authReady;
    if (!auth) {
        saveUserProfile(null);
        return;
    }
    await signOut(auth);
}

export { onAuthStateChanged };
