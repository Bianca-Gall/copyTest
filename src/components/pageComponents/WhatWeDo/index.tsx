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
        <h4 className="topWhatWeDoText">Soluções Digitais Sob Medida para Cada Desafio!</h4>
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
        <div
          className="elementor-shape elementor-shape-bottom"
          data-shape="mountains"
          data-negative="false"
        >
          <svg
            // xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
          >
            <path
              className="elementor-shape-fill"
              opacity="0.33"
              d="M473,67.3c-203.9,88.3-263.1-34-320.3,0C66,119.1,0,59.7,0,59.7V0h1000v59.7 c0,0-62.1,26.1-94.9,29.3c-32.8,3.3-62.8-12.3-75.8-22.1C806,49.6,745.3,8.7,694.9,4.7S492.4,59,473,67.3z"
            ></path>
            <path
              className="elementor-shape-fill"
              opacity="0.66"
              d="M734,67.3c-45.5,0-77.2-23.2-129.1-39.1c-28.6-8.7-150.3-10.1-254,39.1 s-91.7-34.4-149.2,0C115.7,118.3,0,39.8,0,39.8V0h1000v36.5c0,0-28.2-18.5-92.1-18.5C810.2,18.1,775.7,67.3,734,67.3z"
            ></path>
            <path
              className="elementor-shape-fill"
              d="M766.1,28.9c-200-57.5-266,65.5-395.1,19.5C242,1.8,242,5.4,184.8,20.6C128,35.8,132.3,44.9,89.9,52.5C28.6,63.7,0,0,0,0 h1000c0,0-9.9,40.9-83.6,48.1S829.6,47,766.1,28.9z"
            ></path>
          </svg>
        </div>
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
