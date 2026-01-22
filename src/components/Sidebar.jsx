import React from "react";
import Lidlar from "./items/Lidlar";
import Oqituvchilar from "./items/Oqituvchilar";
import Guruhlar from "./items/Guruhlar";
import Talabalar from "./items/Talabalar";
import Eslatmalar from "./items/Eslatmalar";
import Moliya from "./items/Moliya";
import Hisobotlar from "./items/Hisobotlar";
import Sozlamalar from "./items/Sozlamalar";

export default function Sidebar({ active, setActive }) {
  return (
    <aside className="sidebar" aria-label="App sidebar">
      <div style={{ height: 8 }} />
      <div className="sidebar-list">
        <Lidlar active={active} setActive={setActive} />
        <Oqituvchilar active={active} setActive={setActive} />
        <Guruhlar active={active} setActive={setActive} />
        <Talabalar active={active} setActive={setActive} />
        <Eslatmalar active={active} setActive={setActive} />
        <Moliya active={active} setActive={setActive} />
        <Hisobotlar active={active} setActive={setActive} />
        <Sozlamalar active={active} setActive={setActive} />
      </div>
    </aside>
  );
}