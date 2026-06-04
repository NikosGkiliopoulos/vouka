import { useState } from "react";
import "./styles/global.css";

import Navbar    from "./components/Navbar";
import Hero      from "./components/Hero";
import StatsBar  from "./components/StatsBar";
import About     from "./components/About";
import Features  from "./components/Features";
import CtaBanner from "./components/CtaBanner";
import Contact   from "./components/Contact";
import Footer    from "./components/Footer";

export default function App() {
  const [activeNav, setActiveNav] = useState("Αρχική");

  return (
    <div style={{ background: "#f5f0e8", overflowX: "hidden" }}>
      <Navbar activeNav={activeNav} setActiveNav={setActiveNav} />
      <Hero />
      <StatsBar />
      <About />
      <Features />
      <CtaBanner />
      <Contact />
      <Footer />
    </div>
  );
}