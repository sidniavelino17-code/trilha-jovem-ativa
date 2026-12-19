import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  onAuthStateChanged,
  type User,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

type AppProfile = {
  email: string;
  role: "admin" | "user";
  privateAccess: boolean;
};

type AuthContextValue = {
  user: User | null;
  profile: AppProfile | null;
  loading: boolean;
  firebaseReady: boolean;
  authError: string;
};

const AuthContext = createContext<AuthContextValue>({
  user: null,
  profile: null,
  loading: true,
  firebaseReady: false,
  authError: "",
});

async function ensureUserProfile(user: User) {
  if (!db) return null;
  const profileRef = doc(db, "users", user.uid);
  const snapshot = await getDoc(profileRef);

  if (!snapshot.exists()) {
    const profile: AppProfile = {
      email: user.email ?? "",
      role: "user",
      privateAccess: false,
    };
    await setDoc(profileRef, profile);
    return profile;
  }

  return snapshot.data() as AppProfile;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<AppProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    if (!auth || !db) {
      setLoading(false);
      return;
    }

    return onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setProfile(null);
      setAuthError("");

      if (!nextUser) {
        setLoading(false);
        return;
      }

      try {
        const nextProfile = await ensureUserProfile(nextUser);
        setProfile(nextProfile);
      } catch (error) {
        console.error("Não foi possível carregar o perfil Firebase.", error);
        setProfile(null);
        setAuthError("Não foi possível carregar seu perfil no Firestore. Confirme se o banco foi criado e se as regras firestore.rules foram publicadas.");
      } finally {
        setLoading(false);
      }
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        firebaseReady: Boolean(auth && db),
        authError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAppAuth() {
  return useContext(AuthContext);
}
