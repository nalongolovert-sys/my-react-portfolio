
import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Expertise from "./components/Expertise";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
//import BackgroundBalloons from "./components/BackgroundBalloons";
import BackgroundCircles from "./components/BackgroundCircles";

import "./App.css";

function App() {
  const [language, setLanguage] = useState("EN");

  const downloadPDF = () => {
    window.print();
  };

  return (
    <>
      {/* Animated background */}
      <BackgroundCircles />

      {/* Main portfolio content */}
      <div className="app-content">

        <Navbar
          language={language}
          onLanguageChange={setLanguage}
          onDownloadPDF={downloadPDF}
        />

        <main>
          <Hero language={language} />
          <About language={language} />
          <Expertise language={language} />
          <Projects language={language} />
          <Contact language={language} />
        </main>

        <Footer language={language} />

      </div>
    </>
  );
}

export default App;
