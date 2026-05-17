import { createContext, useEffect, useMemo, useState } from "react";
import { authService } from "../services/authService";

export const Appcontex = createContext();

export const Appcontexprovider = ({ children }) => {
  const [user, setuser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [books, setbooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLogin, setisLogin] = useState(Boolean(user));

  useEffect(() => {
    const loadSession = async () => {
      try {
        const { data } = await authService.me();
        if (data.success) {
          setuser(data.user);
          setisLogin(true);
          localStorage.setItem("user", JSON.stringify(data.user));
        }
      } catch (error) {
        setuser(null);
        setisLogin(false);
        localStorage.removeItem("user");
      } finally {
        setLoading(false);
      }
    };

    loadSession();
  }, []);

  const value = useMemo(
    () => ({
      user,
      setuser,
      isLogin,
      setisLogin,
      books,
      setbooks,
      loading,
    }),
    [books, isLogin, loading, user]
  );

  return <Appcontex.Provider value={value}>{children}</Appcontex.Provider>;
};
