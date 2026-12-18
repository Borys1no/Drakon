import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/authContext";
import { getSession, updateUserPassword } from "../../services/authService";
import "./login/login.css";

const ResetPassword = () => {
  const navigate = useNavigate();
  const { currentUser, loading } = useAuth();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [infoMessage, setInfoMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [hasRecoverySession, setHasRecoverySession] = useState(false);

  useEffect(() => {
    const check = async () => {
      const { session } = await getSession();
      setHasRecoverySession(!!session);
    };
    check();
  }, [currentUser]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setInfoMessage("");

    if (password.length < 6) {
      setErrorMessage("La contraseña debe tener al menos 6 caracteres.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage("Las contraseñas no coinciden.");
      return;
    }

    setSaving(true);
    const { error } = await updateUserPassword(password);
    setSaving(false);

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setInfoMessage("Contraseña actualizada correctamente. Ya puedes iniciar sesión.");
    setPassword("");
    setConfirmPassword("");
    setTimeout(() => navigate("/login"), 1500);
  };

  if (loading) return <div>Cargando...</div>;

  return (
    <main className="L-main">
      <div className="L-container">
        <div className="L-textCenter">
          <h3 className="L-title">Restablecer contraseña</h3>
        </div>

        {!hasRecoverySession && (
          <p className="L-errorMessage">
            Abre el enlace de recuperación enviado a tu correo para continuar.
          </p>
        )}

        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <label className="L-label">Nueva contraseña</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="L-input"
            />
          </div>
          <div>
            <label className="L-label">Confirmar contraseña</label>
            <input
              type="password"
              required
              minLength={6}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="L-input"
            />
          </div>

          {errorMessage && <span className="L-errorMessage">{errorMessage}</span>}
          {infoMessage && (
            <span className="L-errorMessage" style={{ color: "#2e7d32" }}>
              {infoMessage}
            </span>
          )}

          <button type="submit" disabled={saving || !hasRecoverySession} className="L-button">
            {saving ? "Actualizando..." : "Actualizar contraseña"}
          </button>
        </form>

        <div className="L-textCenter L-textSm" style={{ marginTop: "12px" }}>
          <Link to="/login" className="L-link">
            Volver a iniciar sesión
          </Link>
        </div>
      </div>
    </main>
  );
};

export default ResetPassword;
