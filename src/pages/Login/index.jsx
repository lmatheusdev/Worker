import AuthContainer from '@/Componentes/AuthContainer';
import ButtonAuth from '@/Componentes/ButtonAuth';
import Fieldset from '@/Componentes/Fieldset';
import FooterAuth from '@/Componentes/FooterAuth';
import Typography from '@/Componentes/Typography';
import { useAuth } from '@/hooks/useAuth';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import loginBanner from '/imagens/login.png';

export default function Login() {

  const [name, setName] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const { login } = useAuth()
  const navigate = useNavigate()

   const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');

    try {
      const setor = await login(name, senha);
      
      // Redirecionamento dinâmico baseado na resposta da API
      navigate(`/${setor}`);
    } catch (err) {
      setErro(err.message);
    }
  };

  return (
    <AuthContainer bannerSrc={loginBanner}>
        <header className='flex flex-col items-center justify-center mb-8 text-neutral-white'>
          <Typography variant='h1' className='mb-32 font-bold'>Login</Typography>
          <Typography variant='h2' className='mb-12'>Boas-vindas! Faça o seu login.</Typography>
        </header>
        
        <form className='flex flex-col items-center ' onSubmit={handleSubmit}>
          <Fieldset 
            title="Nome:" 
            type="name"
            placeholder="Digite seu nome"
            onChange={(e) => setName(e.target.value)}
            marginBottom="mb-6"
          />

          <Fieldset 
            title="Senha:" 
            type="password"
            placeholder="Digite sua senha"
            onChange={(e) => setSenha(e.target.value)}
            marginBottom="mb-6"
          />

          <ButtonAuth type="submit">Login</ButtonAuth>
          {erro && <p style={{ color: 'red' }}>{erro}</p>}
        </form>

        <FooterAuth 
          text="Ainda não possui uma conta?" 
          linkText="Crie seu cadastro!" 
          linkHref="/auth/register"/>
    </AuthContainer>
  );
};