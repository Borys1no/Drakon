import React, { useEffect, useState } from "react";
import { useAuth } from "../../contexts/authContext";
import { getCurrentUser, updateUserPassword } from "../../services/authService";
import { supabase } from "../../lib/supabaseClient";
import "./userProfile.css";

const UserProfile = () => {
  const { currentUser, isGoogleUser } = useAuth();
  const [userData, setUserData] = useState({
    nombre: "",
    cedula: "",
    email: "",
  });
  const [passwords, setPasswords] = useState({ new: "", confirm: "" });
  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      const { user } = await getCurrentUser();
      const source = user || currentUser;
      if (source) {
        setUserData({
          nombre:
            source.user_metadata?.full_name ||
            source.user_metadata?.name ||
            "",
          cedula: source.user_metadata?.cedula || "",
          email: source.email || "",
        });
      }
    };
    load();
  }, [currentUser]);

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  const updateProfile = async () => {
    setMessage("");
    setError("");
    const { error: updateError } = await supabase.auth.updateUser({
      data: {
        full_name: userData.nombre,
        cedula: userData.cedula,
      },
    });
    if (updateError) {
      setError(updateError.message);
      return;
    }
    setMessage("Perfil actualizado correctamente.");
    setEditing(false);
  };

  const changePassword = async () => {
    setMessage("");
    setError("");
    if (passwords.new.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }
    if (passwords.new !== passwords.confirm) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    const { error: passError } = await updateUserPassword(passwords.new);
    if (passError) {
      setError(passError.message);
      return;
    }
    setMessage("Contraseña actualizada correctamente.");
    setPasswords({ new: "", confirm: "" });
  };

  return (
    <div>
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <h2>Perfil de Usuario</h2>

      <label>Nombre:</label>
      <input
        type="text"
        name="nombre"
        value={userData.nombre || ""}
        onChange={handleChange}
        disabled={!editing}
      />

      <label>Cédula:</label>
      <input
        type="text"
        name="cedula"
        value={userData.cedula}
        onChange={handleChange}
        disabled={!editing}
      />

      <label>Email:</label>
      <input type="email" name="email" value={userData.email} disabled />

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <button className="btnEditar" onClick={() => setEditing(!editing)}>
        {editing ? "Cancelar" : "Editar"}
      </button>
      {editing && <button onClick={updateProfile}>Actualizar</button>}

      {!isGoogleUser && (
        <>
          <h3>Cambiar Contraseña</h3>

          <label>Nueva Contraseña:</label>
          <input
            type="password"
            name="new"
            value={passwords.new}
            onChange={handlePasswordChange}
          />

          <label>Confirmar Nueva Contraseña:</label>
          <input
            type="password"
            name="confirm"
            value={passwords.confirm}
            onChange={handlePasswordChange}
          />

          <button className="btnActualizar" onClick={changePassword}>
            Actualizar Contraseña
          </button>
        </>
      )}
    </div>
  );
};

export default UserProfile;
