import "./styles.css";
import notebook from "../../assets/notebook.png";
import phone from "../../assets/phone.png";
import Card from "../../components/Card";

const WhatWeDo = () => {
  return (
    <div className="whatWeDo">
      <div className="intervalWhatWeDo">
        <img src={notebook} alt="" className="notebook" />
        <img src={phone} alt="" className="phone" />
      </div>
      <div className="topWhatWeDo">
        <h1>Soluções Digitais Sob Medida para Cada Desafio</h1>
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
