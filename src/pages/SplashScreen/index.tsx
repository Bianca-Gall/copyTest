import React, { useEffect, useState } from "react";
import cactosSemFundo from "../../../assets/cactos/cactosSemFundo.png";
import cactosTechSemImagem from "../../../assets/cactos/cactosTechSemFundo.png";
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
            setShowSecondImage(true);
            setTimeout(() => {
              setIsSplashVisible(false);
              onStart();
            }, 1000);
          }, 500);
          return prev;
        }
        if (prev === 60) {
          setShowLogo(true);
        }

        return prev + 1;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`splash-container ${isSplashVisible ? "" : "fade-out"}`}
      style={{ opacity: splashOpacity }}
    >
      <div className="progressCircle">
        <div
          className="progress-fill"
          style={{ transform: `rotate(${progress * 3.6}deg)` }}
        />
        <div className="percentage">{progress}%</div>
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
