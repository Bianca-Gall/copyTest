import "./styles.css";
import notebook from "../../assets/notebook.png";
import phone from "../../assets/phone.png";
import Card from "../../components/Card";
import Lottie from "lottie-react";
import apple from "../../assets/iconsAnimated/apple.json";
import android from "../../assets/iconsAnimated/android.json";  

const WhatWeDo = () => {
  return (
    <div className="whatWeDo">
      <div className="intervalWhatWeDo">
        <img src={notebook} alt="" className="notebook" />
        <img src={phone} alt="" className="phone" />
      </div>
      <div className="topWhatWeDo">
        <h1>Soluções Digitais Sob Medida para Cada Desafio</h1>
        <div className="iconWhatWeDoContainer">
          <Lottie animationData={apple} loop={true} className="iconWhatWeDo" />
          <Lottie
            animationData={android}
            loop={true}
            className="iconWhatWeDo"
          />
        </div>
      </div>
      <div className="bottomWhatWeDo">
        <Card />
        <Card />
        <Card />
        <Card />
      </div>
    </div>
  );
};

export default WhatWeDo;
