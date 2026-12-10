// Firebase settings for Raid Night Planner (see raid/README.md for the 5-minute setup).
// Paste the firebaseConfig object from Firebase console > Project settings > Your apps > Web app.
// These values are not secrets: Firebase web config is meant to be public, and
// firestore.rules is what protects the data.
//
// Set this to null to run in demo mode (planners only live in this browser).
window.RAID_FIREBASE = {
  apiKey: "AIzaSyAiIonxvah__7hd0o_I681AJ3z3YcmQL2w",
  authDomain: "raid-tonight.firebaseapp.com",
  projectId: "raid-tonight",
  storageBucket: "raid-tonight.firebasestorage.app",
  messagingSenderId: "560158778541",
  appId: "1:560158778541:web:9c59b345c7938ce9fd9224"
};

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
