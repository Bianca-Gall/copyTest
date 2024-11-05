import React, { useState } from "react";
import Hero from "../../components/pageComponents/Hero";
import About from "../../components/pageComponents/About";
import WhatWeDo from "../../components/pageComponents/WhatWeDo";
import SatisfiedCustomers from "../../components/pageComponents/SatisfiedCustomers";
import ContactUs from "../../components/pageComponents/ContactUs";
import Contact from "../../components/pageComponents/Contact";
import "./styles.css";
import SplashScreen from "../../components/pageComponents/SplashScreen";
import Team from "../../components/pageComponents/Team";
import Talents from "../../components/pageComponents/Talents";


const App: React.FC = () => {
  const [isSplashVisible, setIsSplashVisible] = useState(true);

  const handleStart = () => {
    setIsSplashVisible(false);
  };

  return (
    <div className="App">
      {isSplashVisible ? (
        <SplashScreen onStart={handleStart} />
      ) : (
        <div>
          <Hero />
          <WhatWeDo />
          <About />
          <SatisfiedCustomers />
          <Team />
          <Talents />
          <ContactUs />
          <Contact />
        </div>
      )}
    </div>
  );
};

export default App;
