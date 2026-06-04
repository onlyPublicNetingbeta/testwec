import {
  createContext,
  useContext,
  useState,
  ReactNode
} from "react";

interface AuthContextType {
  user: string | null;
  login: (
    username: string,
    accessToken: string,
    refreshToken: string
  ) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(
  null
);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({
  children
}: AuthProviderProps) {

  const [user, setUser] = useState<string | null>(
    localStorage.getItem("user")
  );

  const login = (
    username: string,
    accessToken: string,
    refreshToken: string
  ) => {

    localStorage.setItem("user", username);

    localStorage.setItem(
      "access_token",
      accessToken
    );

    localStorage.setItem(
      "refresh_token",
      refreshToken
    );

    setUser(username);
  };

  const logout = () => {

    localStorage.removeItem("user");

    localStorage.removeItem(
      "access_token"
    );

    localStorage.removeItem(
      "refresh_token"
    );

    setUser(null);

    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {

  const context = useContext(
    AuthContext
  );

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}
