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
       <button className="heroLogin" onClick={handleLoginClick}>
         <i className="uil uil-sign-right"></i>
       </button>
       <div className="heroLogoContainer">
         <img
           src={cactosSemFundo}
           alt="Logomarca CactosTech"
           className="heroLogoCactos"
         />
         <img
           src={cactostechSemFundo}
           alt="Logomarca CactosTech"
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
           />
         </span>
       </div>

       <p className="heroText">
         Transformamos desafios <br />
         em oportunidade <br />
         criando soluções <br />
         que florescem <br />
         em qualquer ambiente.
       </p>
     </div>
   );
};

export default Hero;
