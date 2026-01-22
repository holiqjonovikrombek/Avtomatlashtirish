import React from "react";
import Group from "./Group/Group";
import DefaultSection from "./DefaulSection";

import AppMoliya from "./Moliya/AppMoliya";
import LidlarAll from "./Lidlar/LidlarAll";
import AllTicher from "./O'qituvchilar/AllTicher";
import SettingsContent from "./settings/SettingsContent.jsx";

export default function MainContent({ active,settingsActive }) {
  // debugging: browser console-da active qiymatini ko'rish uchun
  console.log("MainContent active:", active);

  // Hech nima tanlanmagan bo'lsa welcome xabari
  if (!active) {
    return (
      <main className="main">
        <div className="main-card">
          <DefaultSection name={null} />
        </div>
      </main>
    );
  }
  if (active === "sozlamalar") {
    return (
      <main className="main">
        <div className="main-card">
          <SettingsContent active={settingsActive} />
        </div>
      </main>
    );
  }

  // faqat active ga mos componentni bitta vaqtda render qilamiz
  return (
    <main className="main">
      <div className="main-card">
        {active === "guruhlar" ? (
          <Group />
        ) : active === "oqituvchilar" ? (
          <AllTicher />
        ) :
         active === "moliya" ? (
          <AppMoliya />
        ) :
         active === "lidlar" ? (
          <LidlarAll />
        ) :
        // active === "sozlamalar" ? (
        //   <SettingsContent />
        // ):
         (
          // boshqa itemlar uchun fallback
          <DefaultSection name={active} />
        )}
      </div>
    </main>
  );
}