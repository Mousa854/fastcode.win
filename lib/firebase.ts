import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, type Auth } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer, type Firestore } from 'firebase/firestore';
import firebaseConfig from '@/firebase-applet-config.json';

let appInstance: FirebaseApp | null = null;
let dbInstance: Firestore | null = null;
let authInstance: Auth | null = null;
let googleProviderInstance: GoogleAuthProvider | null = null;
let connectionChecked = false;

export function getClientApp(): FirebaseApp {
  if (typeof window === 'undefined') {
    throw new Error('Firebase client SDK can only be initialized in the browser.');
  }
  if (!appInstance) {
    appInstance = getApps().length ? getApp() : initializeApp(firebaseConfig);
  }
  return appInstance;
}

export function getClientDb(): Firestore {
  if (!dbInstance) {
    // CRITICAL: Always pass firebaseConfig.firestoreDatabaseId (never default to '(default)')
    dbInstance = getFirestore(getClientApp(), firebaseConfig.firestoreDatabaseId);
    if (!connectionChecked) {
      connectionChecked = true;
      void testConnection();
    }
  }
  return dbInstance;
}

export function getClientAuth(): Auth | null {
  if (typeof window === 'undefined') return null;
  if (!authInstance) {
    authInstance = getAuth(getClientApp());
  }
  return authInstance;
}

export function getGoogleProvider(): GoogleAuthProvider | null {
  if (typeof window === 'undefined') return null;
  if (!googleProviderInstance) {
    googleProviderInstance = new GoogleAuthProvider();
  }
  return googleProviderInstance;
}

export async function testConnection() {
  if (typeof window === 'undefined') return;
  try {
    await getDocFromServer(doc(getClientDb(), 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
