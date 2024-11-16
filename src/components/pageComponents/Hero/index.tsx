import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./styles.css";
import desert from "../../../assets/cactos/desert.jpeg";
import cactosSemFundo from "../../../assets/cactos/cactosSemFundo.png";
import cactostechSemFundo from "../../../assets/cactos/cactostechSemFundo.png";
import Lottie from "lottie-react";
import instagram from "../../../assets/iconsAnimated/instagram.json";

const Hero = () => {
  const [isBarVisible, setIsBarVisible] = useState(false);
 

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsBarVisible(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

 const navigate = useNavigate();

 const handleLoginClick = () => {
   navigate("/login");
 };

   return (
     <div className="hero">
       <img
         src={desert}
         alt="Deserto com cactos na lateral direita"
         className="heroImage"
       />
       <button className="heroLogin" onClick={handleLoginClick} aria-label="Entrar na área de login">
         <i className="uil uil-sign-right" aria-hidden="true"></i>
       </button>
       <div className="heroLogoContainer">
         <img
           src={cactosSemFundo}
           alt="Cactos da logomarca CactosTech"
           className="heroLogoCactos"
         />
         <img
           src={cactostechSemFundo}
           alt="Texto Cactos Tech da Logomarca CactosTech"
           className="heroLogoCactosTech"
         />
       </div>

       <div className="heroSocialMedia">
         <div className="heroBar"></div>
         <span
           className="tooltip"
           data-tooltip="Nos siga no Instagram @cactostech"
         >
           <Lottie
             animationData={instagram}
             loop={true}
             className="heroLottie"
             style={{ opacity: isBarVisible ? 1 : 0 }}
            //  aria-hidden="true"
            //  aria-label="Redireciona para o Instagram"
           />
         </span>
       </div>

       <h3 className="heroText">
         Transformamos desafios <br />
         em oportunidade <br />
         criando soluções <br />
         que florescem <br />
         em qualquer ambiente.
       </h3>
     </div>
   );
};

export default Hero;
