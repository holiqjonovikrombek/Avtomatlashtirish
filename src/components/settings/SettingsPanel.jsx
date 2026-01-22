import React, { useState, useEffect } from "react";

const settings = [
  {
    id: "ofis",
    label: "Ofis",
    icon: "🏢",
    children: [
      { id: "kurslar", label: "Kurslar", icon: "💎" },
      { id: "xonalar", label: "Xonalar", icon: "📁" },
      { id: "dam", label: "Dam olish kunlari", icon: "📅" },
      { id: "arxiv", label: "Arxiv", icon: "🗄️" },
    ],
  },
  { id: "billing", label: "Billing", icon: "💳" },
  { id: "shakllar", label: "Shakllar", icon: "📝" },
];

export default function SettingsPanel({ id, settingsActive, setSettingsActive, visible = false }) {
  const [openGroups, setOpenGroups] = useState({});

  useEffect(() => {
    console.log("SettingsPanel mounted/updated — id:", id, "visible:", visible, "settingsActive:", settingsActive);
  }, [id, visible, settingsActive]);

  const toggleGroup = (id) => setOpenGroups((s) => ({ ...s, [id]: !s[id] }));

  return (
    <aside
      id={id || "settings-panel"}
      className={`settings-panel ${visible ? "visible" : ""}`}
      aria-label="Settings panel"
    >
      {settings.map((group) => (
        <div key={group.id} className="settings-group">
          <button onClick={() => toggleGroup(group.id)}>
            {group.icon} {group.label}
          </button>
          {openGroups[group.id] && group.children && (
            <div className="settings-submenu">
              {group.children.map((child) => (
                <button
                  key={child.id}
                  onClick={() => setSettingsActive(child.id)}
                  className={settingsActive === child.id ? "active" : ""}
                >
                  {child.icon} {child.label}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </aside>
  );
}