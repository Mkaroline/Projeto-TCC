import React, { useState } from 'react';
import { FaUser, FaLock } from 'react-icons/fa';
import logo from '../../assets/logo.png';
import imagem from '../../assets/imagem.png';
import { useNavigate } from "react-router-dom";
import './Login.css';

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");


  const [popupMessage, setPopupMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  

  const [recoverEmail, setRecoverEmail] = useState("");
  const [showRecoverPopup, setShowRecoverPopup] = useState(false);


  const navigate = useNavigate();

  const openPopup = (msg: string) => {
    setPopupMessage(msg);
    setShowPopup(true);
  };

  const closePopup = () => setShowPopup(false);


  const validateEmail = (email: string) => email.toLowerCase().endsWith("@ufersa.edu.br");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  if (username.trim() === "") {
    openPopup("O campo de e-mail e senha não pode ficar vazio.");
    return;
  }

  if (username.trim() === "") {
    openPopup("O campo de e-mail não pode ficar vazio.");
    return;
  }

  if (password.trim() === "") {
    openPopup("O campo de senha não pode ficar vazio.");
    return;
  }

  if (!validateEmail(username)) {
    openPopup("O e-mail precisa conter '@ufersa.edu.br'");
    return;
  }

  navigate("/menu");
  alert("Enviando dados...\n");
};


  return (
    <div className="container">

      {showPopup && (
        <div className="popup-overlay" onClick={closePopup}>
          <div className="popup-box">
            <p>{popupMessage}</p>
            <button onClick={closePopup} className="popup-btn">OK</button>
          </div>
        </div>
      )}
        {showRecoverPopup && (
        <div className="popup-overlay" onClick={() => setShowRecoverPopup(false)}>
          <div className="popup-box" onClick={(e) => e.stopPropagation()}>
            <h3>Recuperar Senha</h3>

            <p>Digite seu e-mail:</p>
            <input
              type="email"
              placeholder="exemplo@ufersa.edu.br"
              value={recoverEmail}
              onChange={(e) => setRecoverEmail(e.target.value)}
              className="popup-input"
            />

            <button
              className="popup-btn"
              onClick={() => {
                if (recoverEmail.trim() === "") {
                  openPopup("❌ O e-mail não pode estar vazio.");
                  return;
                }

                if (!recoverEmail.includes("@")) {
                  openPopup("❌ O e-mail precisa conter '@'.");
                  return;
                }

                openPopup("📩 Se esse e-mail estiver cadastrado, enviaremos uma recuperação.");
                setShowRecoverPopup(false);
                setRecoverEmail("");
              }}
            >
              ENVIAR
            </button>
          </div>
        </div>
      )}

    
      <div className="image-side">
        <img src={imagem} alt="Imagem ilustrativa" className="side-image" />
      </div>

      <form onSubmit={handleSubmit} className="form-grid">
        <div className="left-side">
          <img src={logo} alt="Logo do sistema" className="logo" />

          <label className="label">E-mail Institucional</label>
          <div className="input-field">
            <input
              type="email"
              placeholder="Exemplo@ufersa.edu.br"
              onChange={(e) => setUsername(e.target.value)}
            />
            <FaUser className="icon" />
          </div>

          <label className="label">Senha</label>
          <div className="input-field">
            <input
              type="password"
              placeholder="*****"
              onChange={(e) => setPassword(e.target.value)}
            />
            <FaLock className="icon" />
          </div>

          <div className='recall-forget'>
            <label>
              <input type="checkbox" />
              Lembrar-me
            </label>

            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setShowRecoverPopup(true);
              }}
            >
               Esqueceu a senha?
              </a>

          </div>

          <button type="submit" className="btn-entrar">ENTRAR</button>
        </div>

        <div className="divider-ou">
          <p className="google-title"><span>Ou</span></p>
        </div>

        <div className="right-side">
          <button
            type="button"
            className="google-btn"
            onClick={() => openPopup(" Erro ao fazer login com Google.")}
          >
            <img src="https://www.svgrepo.com/show/355037/google.svg" alt="Google" />
            Entrar com Google
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
