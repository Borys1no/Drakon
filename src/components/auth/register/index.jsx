import React, { useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../../contexts/authContext";
import { signUpWithEmail, signInWithGoogle } from "../../../services/authService";
import "./register.css";

const Register = () => {
  const { t } = useTranslation();
  const { userLoggedIn, loading } = useAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [infoMessage, setInfoMessage] = useState("");
  const [cedula, setCedula] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setInfoMessage("");

    if (password !== confirmPassword) {
      setErrorMessage(t("registerPasswordsDontMatch"));
      return;
    }

    setIsRegistering(true);
    try {
      const { data, error } = await signUpWithEmail({
        email,
        password,
        fullName,
        cedula,
      });
      if (error) {
        setErrorMessage(error.message);
      } else {
        // Store cedula in user metadata on sign up by including it in full name flow is not ideal;
        // simplest: metadata already handled in service. For cedula, we include it in a follow-up update when session exists.
        // If email confirmation is enabled, session may be null.
        if (data?.session) {
          // User is signed in (email confirmation disabled).
          setInfoMessage("Cuenta creada correctamente.");
        } else {
          setInfoMessage(
            "Cuenta creada. Revisa tu correo para confirmar tu cuenta antes de iniciar sesión."
          );
        }
      }
    } catch (error) {
      setErrorMessage(t("registerError", { error: error.message }));
    } finally {
      setIsRegistering(false);
    }
  };

  const onGoogleSignUp = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setInfoMessage("");
    if (isRegistering) return;
    setIsRegistering(true);
    try {
      const { error } = await signInWithGoogle();
      if (error) {
        setErrorMessage(error.message);
        setIsRegistering(false);
      }
      // OAuth redirects.
    } catch (error) {
      setErrorMessage(error.message);
      setIsRegistering(false);
    }
  };

  if (loading) return <div>Cargando...</div>;
  if (userLoggedIn) return <Navigate to="/home" replace />;

  return (
    <>
      <main className="R-main">
        <div className="R-container">
          <div className="R-header">
            <h3 className="R-title">{t("registerTitle")}</h3>
          </div>
          <form onSubmit={onSubmit} className="R-form">
            <div>
              <label className="R-label">{t("registerFullName")}</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="R-input"
              />
            </div>
            <div>
              <label className="R-label">{t("registerCedula")}</label>
              <input
                type="text"
                required
                value={cedula}
                onChange={(e) => setCedula(e.target.value)}
                className="R-input"
              />
            </div>

            <div>
              <label className="R-label">{t("registerEmail")}</label>
              <input
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="R-input"
              />
            </div>

            <div>
              <label className="R-label">{t("registerPassword")}</label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="R-input"
              />
            </div>

            <div>
              <label className="R-label">{t("registerConfirmPassword")}</label>
              <input
                type="password"
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="R-input"
              />
            </div>

            {errorMessage && <span className="R-errorMessage">{errorMessage}</span>}
            {infoMessage && (
              <span className="R-errorMessage" style={{ color: "#2e7d32" }}>
                {infoMessage}
              </span>
            )}

            <button type="submit" disabled={isRegistering} className="R-button">
              {isRegistering ? t("registerSigningUp") : t("registerSignUp")}
            </button>

            <button
              type="button"
              onClick={onGoogleSignUp}
              disabled={isRegistering}
              className="R-button"
              style={{ marginTop: "10px" }}
            >
              Continuar con Google
            </button>

            <div className="R-textCenter">
              {t("registerAlreadyHaveAccount")}{" "}
              <Link to="/login" className="R-link">
                {t("registerContinue")}
              </Link>
            </div>
          </form>
        </div>
      </main>
    </>
  );
};

export default Register;
