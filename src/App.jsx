
import React from "react";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Abouts from "./Components/Abouts";
import Projects from "./Components/Projects";
import Skills from "./Components/Skills";
import Contacts from "./Components/Contacts";
import Footer from "./Components/Footer";

function App() {
  return (
    <div className="min-h-screen w-full overflow-x-clip">
      <Navbar />

      <main className="w-full">
        <Home />
        <Abouts />
        <Projects />
         <Skills></Skills>
         <Contacts></Contacts>
         <Footer></Footer>
        {/* Add your other sections here */}
      </main>
    </div>
  );
}

export default App;
