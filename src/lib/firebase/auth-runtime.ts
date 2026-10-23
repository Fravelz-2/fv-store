"use client";

import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  updateProfile,
  type Auth,
  type User,
  type Unsubscribe,
} from "firebase/auth";

import {
  firebaseClientConfig,
  isFirebaseClientConfigured,
} from "@/lib/firebase/config";

import type { SessionUser } from "@/lib/firebase/session-user";

export type { SessionUser };

let authInstance: Auth | null = null;

function getFirebaseApp(): FirebaseApp {
  if (getApps().length > 0) {
    return getApp();
  }
  return initializeApp(firebaseClientConfig);
}

function getFirebaseAuth(): Auth {
  if (!isFirebaseClientConfigured()) {
    throw new Error("Firebase client is not configured");
  }
  if (!authInstance) {
    authInstance = getAuth(getFirebaseApp());
  }
  return authInstance;
}

function toSessionUser(user: User): SessionUser {
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    getIdToken: (forceRefresh?: boolean) => user.getIdToken(forceRefresh),
  };
}

export function subscribeAuth(
  onUser: (user: SessionUser | null) => void,
  onError: (error: unknown) => void,
): Unsubscribe {
  const auth = getFirebaseAuth();
  return onAuthStateChanged(
    auth,
    (nextUser) => {
      onUser(nextUser ? toSessionUser(nextUser) : null);
    },
    onError,
  );
}

export async function signInWithEmail(
  email: string,
  password: string,
): Promise<SessionUser> {
  const auth = getFirebaseAuth();
  const credential = await signInWithEmailAndPassword(
    auth,
    email.trim(),
    password,
  );
  return toSessionUser(credential.user);
}

export async function signUpWithEmail(
  email: string,
  password: string,
  displayName: string,
): Promise<SessionUser> {
  const auth = getFirebaseAuth();
  const credential = await createUserWithEmailAndPassword(
    auth,
    email.trim(),
    password,
  );
  if (displayName.trim()) {
    await updateProfile(credential.user, {
      displayName: displayName.trim(),
    });
  }
  return toSessionUser(credential.user);
}

export async function signInWithGoogle(): Promise<SessionUser> {
  const auth = getFirebaseAuth();
  const provider = new GoogleAuthProvider();
  const credential = await signInWithPopup(auth, provider);
  return toSessionUser(credential.user);
}

export async function signOutAuth(): Promise<void> {
  await firebaseSignOut(getFirebaseAuth());
}
