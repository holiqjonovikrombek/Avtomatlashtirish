import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import Footer from "./components/Footer";
import AppMoliya from "./components/Moliya/AppMoliya";

import "./index.css";

export default function App() {
  // default null yoki istalgan bo'lim: "guruhlar" yoki null
  const [active, setActive] = useState(null);

  return (
    <div className="app">
      <Sidebar active={active} setActive={setActive} />
      <div className="layout">
        <MainContent active={active} />
        <Footer />
      </div>


    </div>
  );
}