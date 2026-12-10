// Firebase settings for Raid Night Planner (see raid/README.md for the 5-minute setup).
// Paste the firebaseConfig object from Firebase console > Project settings > Your apps > Web app.
// These values are not secrets: Firebase web config is meant to be public, and
// firestore.rules is what protects the data.
//
// While this is null the planner runs in demo mode: planners only live in this browser.
window.RAID_FIREBASE = null;

/* Example:
window.RAID_FIREBASE = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.firebasestorage.app",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef"
};
*/
