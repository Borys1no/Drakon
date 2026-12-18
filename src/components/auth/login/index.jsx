import React, { useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../../contexts/authContext";
import {
  signInWithEmail,
  signInWithGoogle,
  resetPasswordForEmail,
} from "../../../services/authService";
import "./login.css";

const Login = () => {
  const { t } = useTranslation();
  const { userLoggedIn, loading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [infoMessage, setInfoMessage] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setInfoMessage("");
    if (isSigningIn) return;

    setIsSigningIn(true);
    try {
      const { error } = await signInWithEmail({ email, password });
      if (error) {
        setErrorMessage(error.message || t("loginError", { error: "" }));
      }
      // On success, auth state listener redirects via PublicRoute/context.
    } catch (error) {
      setErrorMessage(t("loginError", { error: error.message }));
    } finally {
      setIsSigningIn(false);
    }
  };

  const onGoogleSignIn = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setInfoMessage("");
    if (isSigningIn) return;

    setIsSigningIn(true);
    try {
      const { error } = await signInWithGoogle();
      if (error) {
        setErrorMessage(error.message);
        setIsSigningIn(false);
      }
      // OAuth redirects the browser; no local navigation needed.
    } catch (error) {
      setErrorMessage(error.message);
      setIsSigningIn(false);
    }
  };

  const onResetPassword = async () => {
    setErrorMessage("");
    setInfoMessage("");
    if (!email) {
      setErrorMessage("Ingresa tu correo para recuperar la contraseña.");
      return;
    }
    const { error } = await resetPasswordForEmail(email);
    if (error) {
      setErrorMessage(error.message);
    } else {
      setInfoMessage("Te enviamos un correo para restablecer tu contraseña.");
    }
  };

  if (loading) {
    return <div>{t("loginLoading")}</div>;
  }

  if (userLoggedIn) {
    return <Navigate to="/home" replace />;
  }

  return (
    <div>
      <main className="L-main">
        <div className="L-container">
          <div className="L-textCenter">
            <h3 className="L-title">{t("loginWelcomeBack")}</h3>
          </div>
          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label className="L-label">{t("loginEmail")}</label>
              <input
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="L-input"
              />
            </div>

            <div>
              <label className="L-label">{t("loginPassword")}</label>
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="L-input"
              />
            </div>

            {errorMessage && <span className="L-errorMessage">{errorMessage}</span>}
            {infoMessage && <span className="L-errorMessage" style={{ color: "#2e7d32" }}>{infoMessage}</span>}

            <button
              type="submit"
              disabled={isSigningIn}
              className={`L-button ${isSigningIn ? "L-buttonDisabled" : ""}`}
            >
              {isSigningIn ? t("loginSigningIn") : t("loginSignIn")}
            </button>
          </form>

          <div className="L-textCenter L-textSm" style={{ marginTop: "12px" }}>
            <button
              type="button"
              onClick={onResetPassword}
              className="L-link"
              style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
            >
              ¿Olvidaste tu contraseña?
            </button>
          </div>

          <div className="L-textCenter L-textSm">
            {t("loginNoAccount")}{" "}
            <Link to="/register" className="L-link">
              {t("loginSignUp")}
            </Link>
          </div>

          <div className="L-orDivider">
            <span>{t("loginOr")}</span>
          </div>

          <button
            disabled={isSigningIn}
            onClick={onGoogleSignIn}
            className={`L-googleBtn ${isSigningIn ? "L-googleBtnDisabled" : ""}`}
          >
            {t("loginGoogle")}
          </button>
        </div>
      </main>
    </div>
  );
};

export default Login;
