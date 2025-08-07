import React from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../firebase';
import { toast } from 'react-hot-toast';

function Login() {
  const navigate = useNavigate();

  const handleLoginGoogle = async () => {
    try {
      const resultado = await signInWithPopup(auth, provider);
      console.log("Usuario logueado:", resultado.user);
      toast.success("¡Bienvenido!");
      navigate('/panel');
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
      toast.error("Hubo un error al iniciar sesión.");
    }
  };

  return (
    <div className="login-contenedor">
      <div className="login-tarjeta">
        <h1 className="login-titulo">Agencia Inmobiliaria</h1>
        <p className="login-subtitulo">Panel de Agente</p>
        <button 
          onClick={handleLoginGoogle} 
          className="boton-login-google"
        >
          <img 
            src="https://www.vectorlogo.zone/logos/google/google-icon.svg" 
            alt="Google icon" 
            className="icono-google"
          />
          Iniciar Sesión con Google
        </button>
      </div>
    </div>
  );
}

export default Login;