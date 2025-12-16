import { useState } from "react";
import { AuthAPI } from "../api/auth.api";

export function useAuth() {
  const [user, setUser] = useState<any>(null);

  const login = async (username: string, password: string) => {
    const res = await AuthAPI.login({ username, password });
    localStorage.setItem("token", res.token);
    const me = await AuthAPI.me();
    setUser(me);
    return me;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  const fetchMe = async () => {
    const me = await AuthAPI.me();
    setUser(me);
    return me;
  };

  return { user, login, logout, fetchMe };
}
