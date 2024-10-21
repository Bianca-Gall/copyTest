import React, { useEffect, useState } from "react";
import cactosSemFundo from "../../assets/cactos/cactosSemFundo.png";
import cactosTechSemImagem from "../../assets/cactos/cactosTechSemFundo.png";
import "./styles.css";

const SplashScreen: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  const [progress, setProgress] = useState(0);
  const [showLogo, setShowLogo] = useState(false);
  const [isSplashVisible, setIsSplashVisible] = useState(true);
  const [splashOpacity, setSplashOpacity] = useState(1);
  const [showSecondImage, setShowSecondImage] = useState(false);

useEffect(() => {
  const interval = setInterval(() => {
    setProgress((prev) => {
      if (prev >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setShowSecondImage(true); // Exibe a segunda imagem após a logo aparecer
          setTimeout(() => {
            setIsSplashVisible(false); // Fade-out do splash
            onStart(); // Redireciona para a landing page
          }, 2000); // Delay antes de redirecionar
        }, 500); // Delay após a logo
        return prev;
      }

      // Mostra a logo quando o progresso atinge 70%
      if (prev === 60) {
        setShowLogo(true);
      }

      return prev + 1;
    });
  }, 30); // Tempo para o progresso

  return () => clearInterval(interval);
}, []);

  return (
    <div
      className={`splash-container ${isSplashVisible ? "" : "fade-out"}`}
      style={{ opacity: splashOpacity }}
    >
      <div className="progressCircle">
        <div
          className="percentage"
          style={{
            clipPath: `inset(0% 0% 0% ${100 - progress}%)`, // Controla a parte visível do progresso
            transform: `rotate(${progress * 3.6}deg)` // Rotaciona para mostrar o progresso
          }}
        >
          {progress}%
        </div>
      </div>

      <div className="left-line" style={{ width: `${progress}%` }} />
      <div className="right-line" style={{ width: `${progress}%` }} />
      {showLogo && (
        <img
          src={cactosSemFundo}
          alt="Cactos Tech Logo"
          className="imgSplash"
        />
      )}
      {showSecondImage && (
        <img
          src={cactosTechSemImagem}
          alt="Cactos Tech Texto"
          className="secondImgSplash"
        />
      )}
    </div>
  );
};

export default SplashScreen;
