import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/authContext";
import { signOutUser } from "../services/authService";
import { assets } from "../assets/assets";
import "../index.css";
import "./Navbar.css";
import { useTranslation } from "react-i18next";
import { User } from "lucide-react";

const Navbar = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const { userLoggedIn } = useAuth();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const handleResize = () => {
    if (window.innerWidth > 1024) {
      setIsMobile(false);
      setIsNavOpen(false);
    } else {
      setIsMobile(true);
    }
  };

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await signOutUser();
      navigate("/login");
    } catch (error) {
      console.error("Error al cerrar sesión: ", error);
    }
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <nav>
      <div className="navbar">
        <a href="/home">
          <img src={assets.LogoDrakon} alt="Logo Drakon" className="logo" />
        </a>

        <div className={`navbar-center ${isNavOpen && isMobile ? "active" : ""}`}>
          <ul className="nav-links">
            <li><a href="/products">{t("products")}</a></li>
            <li><a href="/Cocteles">{t("cocktails")}</a></li>
            <li><a href="/NuestraHistoria">{t("ourHistory")}</a></li>
            <li><a href="/Procesos">{t("process")}</a></li>
            <li><a href="/Reconocimientos">{t("recognitions")}</a></li>
          </ul>
        </div>

        <div className="navbar-right">
          {userLoggedIn ? (
            <div
              className="user-logged-in"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <User size={24} />
              {isDropdownOpen && (
                <div className="dropdown-menu">
                  <ul>
                    <li><a href="/userProfile">{t("settings")}</a></li>
                    <li><button onClick={handleLogout}>{t("logout")}</button></li>
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <a href="/login" className="user-icon">
              <img src={assets.User} alt="Usuario" />
            </a>
          )}

          <div className="language-switcher">
            <button onClick={() => changeLanguage("es")}>
              <span>ES</span>
            </button>
            <button onClick={() => changeLanguage("en")}>
              <span>EN</span>
            </button>
          </div>
        </div>

        {isMobile && (
          <div className="burger" onClick={() => setIsNavOpen(!isNavOpen)}>
            <img src={assets.Burger} alt="Hamburger-Menu" />
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
