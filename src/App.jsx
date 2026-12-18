import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { useState } from "react";
import LoginMenu from "./components/auth/login";
import Navbar from "./components/Navbar";
import { AuthProvider } from "./contexts/authContext";
import Home from "./components/home/Home";
import Register from "./components/auth/register";
import ResetPassword from "./components/auth/ResetPassword";
import Products from "./components/Productos/Products";
import DrakonDestilado from "./components/BuyProducts/MalkeVirgen";
import TripleDesrilado from "./components/BuyProducts/DrakonTDestilado";
import NuestraHistoria from "./components/NuestraHistoria/NuestraHistoria";
import Cocteles from "./components/Cocteles/Cocteles";
import Procesos from "./components/Procesos/Procesos";
import Reconocimientos from "./components/Reconocimientos/Reconocimientos";
import PublicRoute from "./components/ProtectedRoute/PublicRoute.jsx";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute.jsx";
import AgeVerificationPopup from "./components/AgeVerificationPopup/AgeVerificationPopup";
import CookieBanner from "./components/Cookie/CookieBanner.jsx";
import "./i18n";
import UserProfile from "./components/setting/userProfile.jsx";
import NotFound from "./components/home/index.jsx";

const App = () => {
  const [isVerified, setIsVerified] = useState(false);

  if (!isVerified) {
    return <AgeVerificationPopup onVerify={() => setIsVerified(true)} />;
  }

  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route element={<WithNavbar />}>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/DrakonDestilado" element={<DrakonDestilado />} />
            <Route path="/TripleDestilado" element={<TripleDesrilado />} />
            <Route path="/NuestraHistoria" element={<NuestraHistoria />} />
            <Route path="/Cocteles" element={<Cocteles />} />
            <Route path="/Procesos" element={<Procesos />} />
            <Route path="/Reconocimientos" element={<Reconocimientos />} />

            <Route
              path="/login"
              element={
                <PublicRoute>
                  <LoginMenu />
                </PublicRoute>
              }
            />
            <Route
              path="/register"
              element={
                <PublicRoute>
                  <Register />
                </PublicRoute>
              }
            />
            <Route path="/reset-password" element={<ResetPassword />} />

            <Route
              path="/userProfile"
              element={
                <ProtectedRoute>
                  <UserProfile />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
        <CookieBanner />
      </Router>
    </AuthProvider>
  );
};

const WithNavbar = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};

export default App;
