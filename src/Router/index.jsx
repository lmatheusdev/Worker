import { BrowserRouter, Route, Routes } from "react-router-dom";

import App from "../App.jsx";

import { AuthProvider } from "../Context/AuthContext.jsx";

import Login from "../Pages/Login/index.jsx";
import Logout from "../Pages/Logout/index.jsx";
import Register from "../Pages/Register/index.jsx";

import { ProtectedRoute } from "../Routes/ProtectedRoute/index.jsx";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/auth">
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="logout" element={<Logout />} />
          </Route>

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <App />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};