(function () {
  const VIEWERS = (window.FIREBASE_ACCESS && window.FIREBASE_ACCESS.viewers || []).map(normalizeEmail);
  const EDITORS = (window.FIREBASE_ACCESS && window.FIREBASE_ACCESS.editors || []).map(normalizeEmail);
  const DATA_DOC = "familyFinance/main";
  let readyCallbacks = [];
  let role = null;
  let db = null;
  let unsubscribe = null;
  let readyNotified = false;

  function normalizeEmail(email) {
    return String(email || "").trim().toLowerCase();
  }

  function isConfigured() {
    const config = window.FIREBASE_CONFIG || {};
    return config.apiKey && config.apiKey !== "YOUR_API_KEY" && config.projectId && config.projectId !== "YOUR_PROJECT_ID";
  }

  function showAuthError(message) {
    document.getElementById("firebase-auth-error").textContent = message;
  }

  function setAppVisible(visible) {
    document.body.classList.toggle("firebase-auth-pending", !visible);
    document.getElementById("firebase-auth-overlay").style.display = visible ? "none" : "flex";
  }

  function applyRoleUi(user) {
    const email = normalizeEmail(user.email);
    role = EDITORS.includes(email) ? "editor" : (VIEWERS.includes(email) ? "viewer" : null);

    if (!role) {
      firebase.auth().signOut();
      showAuthError("This account does not have access.");
      setAppVisible(false);
      return;
    }

    document.body.classList.toggle("firebase-viewer", role === "viewer");
    document.getElementById("firebase-role-status").style.display = "inline-flex";
    document.getElementById("firebase-role-status").textContent =
      role === "editor" ? "Editor" : "Viewer";
    document.getElementById("btn-firebase-signout").style.display = "inline-flex";
    setAppVisible(true);
  }

  function notifyReady() {
    readyCallbacks.splice(0).forEach(function (callback) { callback(); });
  }

  function onReady(callback) {
    if (typeof callback === "function") readyCallbacks.push(callback);
  }

  function getDocRef() {
    return db.doc(DATA_DOC);
  }

  async function loadAndListen() {
    const ref = getDocRef();
    try {
      const snapshot = await ref.get();
      if (snapshot.exists) {
        const data = snapshot.data().data;
        if (data && typeof data === "object") {
          window.__FIREBASE_DATA = data;
          if (typeof window.applyFirebaseData === "function") {
            window.applyFirebaseData(data);
          } else if (typeof refreshAll === "function") {
            refreshAll();
          }
        }
      }
    } catch (error) {
      showAuthError("Không tải được dữ liệu Firebase. Kiểm tra mạng và Firestore Rules.");
      console.error(error);
    }
    if (!readyNotified) {
      readyNotified = true;
      notifyReady();
    }

    unsubscribe = ref.onSnapshot(function (snapshot) {
      if (!snapshot.exists) return;
      const data = snapshot.data().data;
      if (!data || typeof data !== "object") return;
      window.__FIREBASE_DATA = data;
      if (typeof window.applyFirebaseData === "function") {
        window.applyFirebaseData(data);
      } else if (typeof refreshAll === "function") {
        refreshAll();
      }
    }, function (error) {
      console.error("Firebase realtime update failed:", error);
      showAuthError("Không thể nhận cập nhật tự động từ Firebase.");
    });
  }

  async function saveData(data) {
    if (role !== "editor") {
      throw new Error("This account has view-only access.");
    }
    await getDocRef().set({
      data: data,
      updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
      updatedBy: firebase.auth().currentUser ? firebase.auth().currentUser.email : null
    }, { merge: true });
  }

  if (!isConfigured()) {
    showAuthError("Chưa cấu hình Firebase. Hãy cập nhật firebase-config.js.");
    setAppVisible(false);
  } else {
    firebase.initializeApp(window.FIREBASE_CONFIG);
    const auth = firebase.auth();
    db = firebase.firestore();

    document.getElementById("firebase-auth-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      showAuthError("");
      const button = document.getElementById("firebase-login-btn");
      button.disabled = true;
      try {
        await auth.signInWithEmailAndPassword(
          document.getElementById("firebase-email").value.trim(),
          document.getElementById("firebase-password").value
        );
      } catch (error) {
        showAuthError(error.code === "auth/invalid-credential"
          ? "Incorrect email or password."
          : "Sign-in failed: " + (error.message || "Please try again."));
      } finally {
        button.disabled = false;
      }
    });

    document.getElementById("btn-firebase-signout").addEventListener("click", function () {
      if (unsubscribe) unsubscribe();
      auth.signOut();
    });

    auth.onAuthStateChanged(function (user) {
      if (!user) {
        role = null;
        setAppVisible(false);
        return;
      }
      applyRoleUi(user);
      if (role) loadAndListen();
    });
  }

  window.FirebaseFinanceData = {
    isConfigured: isConfigured,
    getRole: function () { return role; },
    onReady: onReady,
    saveData: saveData
  };
})();
