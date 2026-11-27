import { mkdirSync, writeFileSync } from 'node:fs';

const defaults = {
  apiKey: 'AIzaSyCW7L3cKX3kBoD9rJbFUd9Ah9GCSQpbprc',
  authDomain: 'children-sin-barreras.firebaseapp.com',
  projectId: 'children-sin-barreras',
  storageBucket: 'children-sin-barreras.firebasestorage.app',
  messagingSenderId: '43645399725',
  appId: '1:43645399725:web:7bf611b14d6ce9eac4cc24',
  measurementId: 'G-94BZEZS90C',
  appCheckSiteKey: ''
};

const envNames = {
  apiKey: 'FIREBASE_API_KEY',
  authDomain: 'FIREBASE_AUTH_DOMAIN',
  projectId: 'FIREBASE_PROJECT_ID',
  storageBucket: 'FIREBASE_STORAGE_BUCKET',
  messagingSenderId: 'FIREBASE_MESSAGING_SENDER_ID',
  appId: 'FIREBASE_APP_ID',
  measurementId: 'FIREBASE_MEASUREMENT_ID',
  appCheckSiteKey: 'FIREBASE_APPCHECK_SITE_KEY'
};

const config = Object.fromEntries(Object.entries(defaults).map(([key, value]) => [key, process.env[envNames[key]] || value]));
mkdirSync(new URL('./js', import.meta.url), { recursive: true });
writeFileSync(new URL('./js/firebase-env.js', import.meta.url), `window.__FIREBASE_CONFIG__ = ${JSON.stringify(config, null, 2)};\n`);
console.log('Firebase web config preparada para Vercel.');
