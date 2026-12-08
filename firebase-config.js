// ============================================================
// إعدادات Firebase المشتركة بين الصفحتين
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

function initFirebase(callback) {
  let loaded = 0;
  firebaseScripts.forEach(src => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => {
      loaded++;
      if (loaded === firebaseScripts.length) {
        if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
        db = firebase.firestore();
        console.log('✅ Firebase متصل:', firebaseConfig.projectId);
        if (callback) callback();
      }
    };
    document.head.appendChild(s);
  });
}

// تحميل مكتبات التصدير
function loadExportLibraries(callback) {
  const libs = [
    'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
  ];
  let loaded = 0;
  libs.forEach(src => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => {
      loaded++;
      if (loaded === libs.length && callback) callback();
    };
    document.head.appendChild(s);
  });
}
