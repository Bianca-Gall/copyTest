import React, { useState } from "react";
import Hero from "../../components/Hero";
import About from "../../components/About";
import WhatWeDo from "../../components/WhatWeDo";
import SatisfiedCustomers from "../../components/SatisfiedCustomers";
import ContactUs from "../../components/ContactUs";
import Contact from "../../components/Contact";
import "./styles.css";
import SplashScreen from "../../components/SplashScreen";
import Team from "../../components/Team";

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
          <ContactUs />
          <Contact />
        </div>
      )}
    </div>
  );
};

export default App;
