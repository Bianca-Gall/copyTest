import "./styles.css";
import Hero from "../../components/pageComponents/Hero";
import About from "../../components/pageComponents/About";
import WhatWeDo from "../../components/pageComponents/WhatWeDo";
import SatisfiedCustomers from "../../components/pageComponents/SatisfiedCustomers";
import ContactUs from "../../components/pageComponents/ContactUs";
import Contact from "../../components/pageComponents/Contact";
import Team from "../../components/pageComponents/Team";
import Talents from "../../components/pageComponents/Talents";
// import cactosSemFundo from "../../assets/cactos/cactosSemFundo.png";

const Home = () => {
  return (
    <div>
   
        {/* <img className="logoCactosAnimation"  src={cactosSemFundo} alt="Cactos logo" /> */}
   
      <Hero />
      <WhatWeDo />
      <About />
      {/* <SatisfiedCustomers /> */}
      <Team />
      <Talents />
      <ContactUs />
      <Contact />
    </div>
  );
};

export default Home;
