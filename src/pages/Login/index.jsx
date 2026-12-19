import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthContainer from "@/Componentes/AuthContainer";
import ButtonAuth from "@/Componentes/ButtonAuth";
import Fieldset from "@/Componentes/Fieldset";
import FooterAuth from "@/Componentes/FooterAuth";
import Typography from "@/Componentes/Typography";
import { useAuth } from "@/Context/useAuth";

import loginBanner from "/imagens/login.png";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setEnviando(true);

    const formData = new FormData(event.currentTarget);

    const nome = formData.get("nome")?.toString().trim();
    const senha = formData.get("senha")?.toString();

    try {
      await login(nome, senha);
      navigate("/", { replace: true });
    } catch (error) {
      setError(error.message || "Não foi possível realizar o login.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <AuthContainer bannerSrc={loginBanner}>
      <header className="flex flex-col items-center justify-center mb-8 text-neutral-white">
        <Typography variant="h1" className="mb-32 font-bold">
          Login
        </Typography>

        <Typography variant="h2" className="mb-12">
          Boas-vindas! Faça o seu login.
        </Typography>
      </header>

      <form
        className="flex flex-col items-center"
        onSubmit={onSubmit}
      >
        <Fieldset
          title="Nome:"
          type="text"
          name="nome"
          marginBottom="mb-6"
        />

        <Fieldset
          title="Senha:"
          type="password"
          name="senha"
          marginBottom="mb-6"
        />

        {error && (
          <p className="mb-4 text-red-500" role="alert">
            {error}
          </p>
        )}

        <ButtonAuth type="submit" disabled={enviando}>
          {enviando ? "Entrando..." : "Login"}
        </ButtonAuth>
      </form>

      <FooterAuth
        text="Ainda não possui uma conta?"
        linkText="Crie seu cadastro!"
        linkHref="/auth/register"
      />
    </AuthContainer>
  );
}