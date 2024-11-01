import "./styles.css";
import contact from "../../../assets/cactos/contact.jpeg";
import Button from "../../singleComponents/Button";

const ContactUs = () => {
  return (
    <div>
      <img src={contact} alt="" className="contactUsImg" />
      <div className="contactUs">
        <div>
          <h1 className="contactUsTitle">Fale Conosco</h1>
        </div>
        <div className="contactUsLine">
          <div>
            <p className="contactUsText">
              Conte-nos sobre o seu projeto! Estamos prontos para ouvir todas as
              ideias – até aquelas mais ‘espinhosas’! <br /> <br /> Preencha o campo abaixo e
              deixe nossa equipe transformar sua visão em realidade (sem
              espinhos, prometemos!).
            </p>
          </div>
          <div className="contactUsInputs">
            <input type="text" required placeholder="Nome" />
            <input type="email" required placeholder="seuemail@mail.com" />
            <input type="phone" required placeholder="(12) 12345-6789" />
            <textarea
              required
              rows={5}
              placeholder="Nos conte sobre o seu projeto"
            />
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
