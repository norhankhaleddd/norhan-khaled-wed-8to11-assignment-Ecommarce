import { createContext, useContext, useState } from "react";
import { decodeToken } from "../utils/helpers";

const AuthContext = createContext();

// Read the saved token and make sure it is not expired
function getSavedToken() {
  const token = localStorage.getItem("userToken");
  if (!token) return null;

  const data = decodeToken(token);
  if (data && data.exp && data.exp * 1000 < Date.now()) {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userData");
    return null;
  }
  return token;
}

function getSavedUser() {
  try {
    return JSON.parse(localStorage.getItem("userData"));
  } catch (error) {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(getSavedToken());
  const [user, setUser] = useState(getSavedUser());

  // Save the token (and user info) after login / register / change password
  function login(newToken, userData) {
    localStorage.setItem("userToken", newToken);
    setToken(newToken);
    if (userData) {
      localStorage.setItem("userData", JSON.stringify(userData));
      setUser(userData);
    }
  }

  function updateUser(userData) {
    localStorage.setItem("userData", JSON.stringify(userData));
    setUser(userData);
  }

  function logout() {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userData");
    setToken(null);
    setUser(null);
  }

  const tokenData = token ? decodeToken(token) : null;
  const userId = tokenData ? tokenData.id : null;
  const userName = (user && user.name) || (tokenData && tokenData.name) || "";

  const value = { token, user, userId, userName, login, logout, updateUser };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
