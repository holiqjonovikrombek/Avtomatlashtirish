import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import MainContent from "./MainContent";
// doim import qilinadi
import SettingsPanel from "./settings/SettingsPanel";
import "./../index.css";

export default function DashboardLayout() {
  const [active, setActive] = useState(null);
  const [settingsActive, setSettingsActive] = useState(null);

  // agar sozlamalar tanlangan bo'lsa default sub-item qo'yamiz
  useEffect(() => {
    console.log("DashboardLayout effect — active:", active, "settingsActive:", settingsActive);
    if (active === "sozlamalar" && (settingsActive === null || settingsActive === undefined)) {
      setSettingsActive("sms");
    }
  }, [active, settingsActive]);

  // DEBUG: vaqtincha SettingsPanel NI HAR DOIM RENDER QILING (CSS orqali ko'rsatamiz)
  // Keyin dokument.querySelector('#dbg-settings') bilan tekshiring.
  return (
    <div className={`app ${active === "sozlamalar" ? "has-settings" : ""}`}>
      <Sidebar active={active} setActive={setActive} />
      {/* TEMP: har doim chiziladi — lekin className orqali ko'rinishi nazorat qilinadi */}
      <SettingsPanel
        id="dbg-settings"
        settingsActive={settingsActive}
        setSettingsActive={setSettingsActive}
        visible={active === "sozlamalar"}
      />
      <div className="layout">
        <MainContent active={active} settingsActive={settingsActive} />
      </div>
    </div>
  );
}