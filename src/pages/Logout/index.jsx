import { useAuth } from "@/Context/useAuth";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Logout() {

  const { logout } = useAuth()
  const navigate = useNavigate();

  useEffect(() => {
    logout()
    navigate('/auth/login')
  }, [logout, navigate]);

  return null
}