import React from "react";
import { Bell } from "lucide-react";
import "./Header.css";
import brasão from '../../assets/brasão.png';
import perfil1 from '../../assets/perfil1.jpg';

export default function Header() {
  return (

    <header className="header">
   
      <div className="header-left">
      <div className="image-ufersa"></div>
        <img src={brasão} alt="brasao" className="imagem-ufersa" />
      </div>

      <div className="header-right">
        <Bell className="icone" />
        <img
          src={perfil1}
          alt="Perfil"
          className="perfil"
        />
      </div>
      </header>

    
  );
}
