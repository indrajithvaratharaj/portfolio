import React from "react";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import About from "./Components/About";
import Education from "./Components/Education";
import Skills from "./Components/Skills";
import Projects from "./Components/Projects";
import Resume from "./Components/Resume";
import SocialLinks from "./Components/SocialLinks";
import Footer from "./Components/Footer";


function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Resume />
      <SocialLinks />
      <Footer/>
    </>
  );
}

export default App;