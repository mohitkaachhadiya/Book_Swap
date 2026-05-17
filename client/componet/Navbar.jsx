import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { BiSolidBookAlt } from "react-icons/bi";
import { toast } from "react-toastify";
import { Appcontex } from "../contex/Appcontex";
import { authService } from "../services/authService";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, setuser, setisLogin } = useContext(Appcontex);

  const handleLogout = async () => {
    try {
      await authService.logout();
      setuser(null);
      setisLogin(false);
      localStorage.removeItem("user");
      navigate("/");
    } catch (error) {
      toast.error(error.message || "Logout failed");
    }
  };

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => navigate("/home")} style={{ cursor: "pointer" }}>
        BOOK<span style={{ fontWeight: "100" }}>SWAP</span>
      </div>

      <ul className="nav-links">
        <li onClick={() => navigate("/home")}>HOME</li>
        <li onClick={() => navigate("/add-book")}>ADD BOOK</li>
        <li onClick={() => navigate("/books")}>BOOKS</li>
        <li onClick={() => navigate("/notification")}>REQUESTS</li>
      </ul>

      <div className="extras">
        <BiSolidBookAlt onClick={() => navigate("/notification")} style={{ width: "18px", height: "18px", cursor: "pointer" }} />
        <div onClick={() => navigate("/account")} className="account">
          {user?.name || "Account"}
        </div>
        <button onClick={handleLogout} style={{ border: "none", background: "transparent", cursor: "pointer" }}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
