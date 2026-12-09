
// ============================================================
// إعدادات Firebase + مكتبات التصدير
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyCnSz0eWIeOYdylBASOEOpyE48tLmXtxHk",
  authDomain: "dataschool-55acb.firebaseapp.com",
  projectId: "dataschool-55acb",
  storageBucket: "dataschool-55acb.firebasestorage.app",
  messagingSenderId: "657934251122",
  appId: "1:657934251122:web:c52c96bc2cbf0939e07eeb"
};

const firebaseScripts = [
  'https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore-compat.js'
];

let db = null;
let firebaseReady = false;

function initFirebase(callback) {
  let loaded = 0;
  firebaseScripts.forEach(src => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => {
      loaded++;
      if (loaded === firebaseScripts.length) {
        try {
          if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
          db = firebase.firestore();
          firebaseReady = true;
          console.log('✅ Firebase متصل:', firebaseConfig.projectId);
          if (callback) callback();
        } catch (err) {
          console.error('❌ Firebase error:', err);
          if (callback) callback(err);
        }
      }
    };
    s.onerror = () => console.error('فشل تحميل:', src);
    document.head.appendChild(s);
  });
}

// تحميل مكتبات التصدير (PDF + XLSX)
function loadExportLibraries(callback) {
  const libs = [
    'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'
  ];
  let loaded = 0;
  libs.forEach(src => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => {
      loaded++;
      if (loaded === libs.length && callback) callback();
    };
    s.onerror = () => console.error('فشل تحميل:', src);
    document.head.appendChild(s);
  });
}

// نظام إشعارات احترافي (Toast)
function showToast(message, type = 'info', duration = 4000) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.style.cssText = `
      position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
      z-index: 99999; display: flex; flex-direction: column; gap: 10px;
      pointer-events: none; max-width: 90%;
    `;
    document.body.appendChild(container);
  }
  const colors = {
    success: { bg: '#27ae60', icon: '✅' },
    error:   { bg: '#e74c3c', icon: '❌' },
    warning: { bg: '#f39c12', icon: '⚠️' },
    info:    { bg: '#2d7dd2', icon: 'ℹ️' }
  };
  const c = colors[type] || colors.info;
  const toast = document.createElement('div');
  toast.style.cssText = `
    background: ${c.bg}; color: white; padding: 14px 22px;
    border-radius: 10px; box-shadow: 0 8px 25px rgba(0,0,0,0.25);
    font-family: 'Tajawal', sans-serif; font-weight: 500;
    min-width: 280px; display: flex; align-items: center; gap: 10px;
    animation: toastIn 0.3s ease; pointer-events: auto;
    white-space: pre-line; font-size: 0.92rem;
  `;
  toast.innerHTML = `<span style="font-size: 1.2rem;">${c.icon}</span><span>${message}</span>`;
  container.appendChild(toast);
  
  if (!document.getElementById('toast-style')) {
    const style = document.createElement('style');
    style.id = 'toast-style';
    style.textContent = `
      @keyframes toastIn { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes toastOut { from { opacity: 1; } to { opacity: 0; transform: translateY(-20px); } }
    `;
    document.head.appendChild(style);
  }
  
  setTimeout(() => {
    toast.style.animation = 'toastOut 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}
