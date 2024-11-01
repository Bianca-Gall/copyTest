import "./styles.css";
import notebook from "../../../assets/notebook.png";
import phone from "../../../assets/phone.png";
import Card from "../../singleComponents/Card";
import Lottie from "lottie-react";
import apple from "../../../assets/iconsAnimated/apple.json";
import android from "../../../assets/iconsAnimated/android.json";
import Point from "../../singleComponents/Point";
import Technologies from "../../singleComponents/Technologies";

const WhatWeDo = () => {
  return (
    <div className="whatWeDo">
      <div className="intervalWhatWeDo">
        <div className="imageContainer">
          <img src={notebook} alt="Notebook" className="notebook" />
          <div className="point">
            <Point
              style={{ left: "40px" }}
              content={
                "Melhores soluções para sua empresa. Melhores resultados com seus clientes! "
              }
            />
          </div>
        </div>
        <div className="imageContainer">
          <img src={phone} alt="Phone" className="phone" />
          <div className="point">
            <Point
              content={
                "Alavanque o seu negócio investindo em um aplicativo inovador."
              }
            />
          </div>
        </div>
      </div>
      <div className="topWhatWeDo">
        <h1>O que fazemos?</h1>
        <h4>Soluções Digitais Sob Medida para Cada Desafio</h4>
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
        <div className="cardWhatWeDo">
          <Card
            icon="uil uil-laptop"
            title="Sites Personalizados e Otimizados"
            content="Criamos websites de alta performance, adaptados às suas necessidades e objetivos. Nossas soluções focam em experiência de usuário e segurança, garantindo uma presença digital robusta para sua empresa. "
          />
          <Card
            icon="uil uil-mobile-android"
            title=" Apps Inovadores e Funcionais"
            content="Desenvolvemos aplicativos que oferecem facilidade e eficiência ao usuário final. Seja para Android, iOS ou multiplataforma, nossas soluções focam em design intuitivo e funcionalidades práticas que tornam seu app único. "
          />
          <Card
            icon="uil uil-desktop-cloud-alt"
            title="Soluções Personalizadas de Software"
            content="Precisando de um sistema específico? Desenvolvemos softwares personalizados que resolvem desafios únicos, aumentando a produtividade e facilitando a operação do seu negócio. "
          />
          <Card
            icon="uil uil-desert"
            title="Tecnologia para o Bem"
            content="Na Cactos Tech, oferecemos desenvolvimento de software social, conectando desenvolvedores recém formados+ a oportunidades de experiência prática. Apoiamos projetos sociais e fortalecemos o mercado com novos talentos. "
          />
        </div>
        <div className="technologiesBottom">
          <Technologies />
        </div>
      </div>
    </div>
  );
};

export default WhatWeDo;
