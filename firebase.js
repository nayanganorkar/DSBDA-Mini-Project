const firebaseConfig = {
    apiKey: "AIzaSyAGVzIawJkCRygldHU61KqmdWuOO13Kpj4",
    authDomain: "doctor-app-ac2b3.firebaseapp.com",
    databaseURL: "https://doctor-app-ac2b3-default-rtdb.asia-southeast1.firebasedatabase.app/",
    projectId: "doctor-app-ac2b3",
    storageBucket: "doctor-app-ac2b3.firebasestorage.app",
    messagingSenderId: "601556156437",
    appId: "1:601556156437:web:9cbce592c1b9e0b5d88e1c",
    measurementId: "G-N3LLNRYQ4L"
  };

firebase.initializeApp(firebaseConfig);

const database = firebase.database();