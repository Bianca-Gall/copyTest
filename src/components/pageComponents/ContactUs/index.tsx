import "./styles.css";
import contact from "../../../assets/cactos/contact.jpeg";
import Button from "../../singleComponents/Button";
import SocialMedia from "../../singleComponents/SocialMedia";
import Input from "../../singleComponents/Input";
import TextArea from "../../singleComponents/TextArea";

const ContactUs = () => {
  return (
    <div className="contactUs">
      <img src={contact} alt="" className="contactUsImg" />

      <div>
        <div>
          <h1 className="contactUsTitle">Fale Conosco</h1>
        </div>
        <div className="contactUsLine">
          <div>
            <p className="contactUsText">
              Conte-nos sobre o seu projeto! Estamos prontos para ouvir todas as
              ideias – até aquelas mais ‘espinhosas’! <br /> <br /> Preencha o
              campo abaixo e deixe nossa equipe transformar sua visão em
              realidade (sem espinhos, prometemos!).
            </p>
            <SocialMedia />
          </div>
          <div className="contactUsInputs">
            <Input type="text" placeholder="Seu nome" />
            <Input type="email" placeholder="seuemail@mail.com" />
            <Input type="phone" required placeholder="(12) 12345-6789" />

            <TextArea placeholder="Conte-nos sobre o seu projeto! " />
            <div className="contactUsButton">
              <Button text="ENVIAR" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
