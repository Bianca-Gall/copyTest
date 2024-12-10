import React, { useState } from "react";
import "./styles.css";

// Definindo o tipo para os dados dos clientes
type ClientsData = {
  [key: string]: string;
};

// Dados dos clientes
const datas: ClientsData = {
  "Maria Bolsas":
    "Maria Bolsas é uma loja de grande prestígio em Petrópolis, com anos de experiência na venda de bolsas e acessórios. Reconhecida por sua qualidade e estilo, Maria começou vendendo na feira em frente ao Quartier e conquistou uma clientela fiel ao longo do tempo. Sua fabricação própria e variedade de produtos, de bolsas a malas, a tornaram um ponto de referência na cidade, atraindo tanto moradores quanto turistas​.",
  "Escritora Laís":
    "Laís Corrêa é uma escritora de Petrópolis que, apesar de sua deficiência visual, lançou seu primeiro romance, Por um Triz, em 2023. A obra aborda temas como abuso de drogas e abandono parental, com uma narrativa envolvente e motivacional. Laís começou a escrever profissionalmente em 2020 e seu livro foi inspirado pela música Nada Vai Superar Você, combinando romantismo com reflexões profundas. Sua jornada como autora é marcada pela superação e empreendedorismo."
};

// Importando as imagens
import mariaImage from "../../../assets/clientsLogo/mariaBolsas.png";
import laisImage from "../../../assets/clientsLogo/escritoraLais.png";

const images = {
  "Maria Bolsas": mariaImage,
  "Escritora Laís": laisImage
};

const SatisfiedCustomers: React.FC = () => {
  const [selectedClient, setSelectedClient] = useState<string>("Maria");

  const handleClientChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedClient(event.target.value);
  };

  return (
    <div className="content">
      <div className="leftCustomers">
        <ul className="list">
          {Object.entries(datas).map(([clientName]) => (
            <li className="item" key={clientName}>
              <input
                type="radio"
                id={`radio_${clientName}`}
                name="client"
                value={clientName}
                checked={selectedClient === clientName}
                onChange={handleClientChange}
              />
              <label htmlFor={`radio_${clientName}`} className="clientLabel">
                {" "}
                <img
                  src={images[clientName as keyof typeof images]}
                  alt={clientName}
                  className="clientImage"
                />
                <h4>{clientName}</h4>
              </label>
            </li>
          ))}
        </ul>
      </div>
      <div className="middleBorder"></div>
      
      
      <div className="rightCustomers">
        {Object.entries(datas).map(([clientName, clientText, clientImages]) =>
          selectedClient === clientName ? (
            <div className="clientContent" key={clientName}>
              <img
                src={images[clientName as keyof typeof images]}
                alt={clientName}
                className="clientImage"
              />
              <h2>{clientName}</h2>
              <p>{clientText}</p>
            </div>
          ) : null
        )}
      </div>
    </div>
  );
};

export default SatisfiedCustomers;
