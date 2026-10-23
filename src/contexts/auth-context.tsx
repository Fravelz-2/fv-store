"use client";

import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
} from "react";

import { isFirebaseClientConfigured } from "@/lib/firebase/config";
import type { SessionUser } from "@/lib/firebase/session-user";

type AuthContextValue = {
  user: SessionUser | null;
  loading: boolean;
  configured: boolean;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (
    email: string,
    password: string,
    displayName: string,
  ) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  getIdToken: () => Promise<string | null>;
};

type AuthState = {
  user: SessionUser | null;
  loading: boolean;
};

type AuthAction =
  | { type: "ready"; user: SessionUser | null }
  | { type: "auth_error" };

const AuthContext = createContext<AuthContextValue | null>(null);

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "ready":
      return { user: action.user, loading: false };
    case "auth_error":
      return { ...state, loading: false };
    default:
      return state;
  }
}

function mapAuthError(error: unknown): string {
  if (error instanceof TypeError) {
    return "No se pudo conectar con Firebase. Reinicia el servidor de desarrollo y comprueba tu conexión o bloqueadores en localhost.";
  }

  const code =
    error && typeof error === "object" && "code" in error
      ? String(error.code)
      : "";

  switch (code) {
    case "auth/invalid-email":
      return "El correo no es válido.";
    case "auth/user-disabled":
      return "Esta cuenta está deshabilitada.";
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Correo o contraseña incorrectos.";
    case "auth/email-already-in-use":
      return "Ya existe una cuenta con ese correo.";
    case "auth/weak-password":
      return "La contraseña debe tener al menos 6 caracteres.";
    case "auth/popup-closed-by-user":
      return "Inicio de sesión cancelado.";
    case "auth/network-request-failed":
      return "Error de red al contactar Firebase. Desactiva bloqueadores de anuncios para localhost e inténtalo de nuevo.";
    case "auth/operation-not-allowed":
      return "Este método de inicio de sesión aún no está habilitado en Firebase.";
    default:
      return "No se pudo completar la autenticación.";
  }
}

async function syncSessionCookie(idToken: string): Promise<void> {
  const response = await fetch("/api/auth/session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken }),
  });

  if (!response.ok) {
    throw new Error("No se pudo crear la sesión en el servidor.");
  }
}

async function clearSessionCookie(): Promise<void> {
  await fetch("/api/auth/session", { method: "DELETE" });
}

async function loadAuthRuntime() {
  return import("@/lib/firebase/auth-runtime");
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const configured = isFirebaseClientConfigured();
  const [{ user, loading }, dispatch] = useReducer(authReducer, {
    user: null,
    loading: configured,
  });

  useEffect(() => {
    if (!configured) return;

    let cancelled = false;
    let unsubscribe: (() => void) | undefined;

    void loadAuthRuntime()
      .then((runtime) => {
        if (cancelled) return;
        unsubscribe = runtime.subscribeAuth(
          (nextUser) => {
            if (cancelled) return;
            dispatch({ type: "ready", user: nextUser });

            if (nextUser) {
              void nextUser
                .getIdToken()
                .then((idToken) => syncSessionCookie(idToken))
                .catch(() => undefined);
            }
          },
          (error) => {
            if (cancelled) return;
            console.warn("Firebase auth listener error:", error);
            dispatch({ type: "auth_error" });
          },
        );
      })
      .catch((error) => {
        if (cancelled) return;
        console.warn("Firebase auth init error:", error);
        dispatch({ type: "auth_error" });
      });

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [configured]);

  const getIdToken = useCallback(async () => {
    if (!user) return null;
    return user.getIdToken();
  }, [user]);

  const signInWithEmail = useCallback(
    async (email: string, password: string) => {
      try {
        const runtime = await loadAuthRuntime();
        const sessionUser = await runtime.signInWithEmail(email, password);
        const idToken = await sessionUser.getIdToken();
        await syncSessionCookie(idToken);
      } catch (error) {
        throw new Error(mapAuthError(error));
      }
    },
    [],
  );

  const signUpWithEmail = useCallback(
    async (email: string, password: string, displayName: string) => {
      try {
        const runtime = await loadAuthRuntime();
        const sessionUser = await runtime.signUpWithEmail(
          email,
          password,
          displayName,
        );
        const idToken = await sessionUser.getIdToken(true);
        await syncSessionCookie(idToken);
      } catch (error) {
        throw new Error(mapAuthError(error));
      }
    },
    [],
  );

  const signInWithGoogle = useCallback(async () => {
    try {
      const runtime = await loadAuthRuntime();
      const sessionUser = await runtime.signInWithGoogle();
      const idToken = await sessionUser.getIdToken();
      await syncSessionCookie(idToken);
    } catch (error) {
      throw new Error(mapAuthError(error));
    }
  }, []);

  const signOut = useCallback(async () => {
    if (configured) {
      const runtime = await loadAuthRuntime();
      await runtime.signOutAuth();
    }
    await clearSessionCookie();
  }, [configured]);

  const value = useMemo(
    () => ({
      user,
      loading,
      configured,
      signInWithEmail,
      signUpWithEmail,
      signInWithGoogle,
      signOut,
      getIdToken,
    }),
    [
      user,
      loading,
      configured,
      signInWithEmail,
      signUpWithEmail,
      signInWithGoogle,
      signOut,
      getIdToken,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = use(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
