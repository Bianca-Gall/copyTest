import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./pages/Home";
import Hero from "./components/Hero";
import About from "./components/About";
import WhatWeDo from "./components/WhaWeDo";
import Contact from "./components/Contact";
import SatisfieldCustomers from "./components/SatisfieldCustomers";
import ContactUs from "./components/ContactUs";
// import Team from "./components/Team";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    <Hero />
    <About />
    <WhatWeDo />
    <SatisfieldCustomers />
    {/* <Team /> */}
    <ContactUs />
    <Contact />
  </StrictMode>
);
