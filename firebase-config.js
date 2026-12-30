// Paste the Firebase Web app config from:
// Firebase Console -> Project settings -> Your apps -> Web app -> SDK setup and configuration
window.FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID"
};

// Email allowlists. Keep these values synchronized with firestore.rules.
window.FIREBASE_ACCESS = {
  viewers: ["chutrang190299@gmail.com"],
  editors: ["datnq102@gmail.com"]
};
