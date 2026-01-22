import React from "react";

/*
 Generic SidebarItem — barcha itemlar shu orqali ishlaydi
*/
export default function SidebarItem({ id, label, icon, active, setActive }) {
  const isActive = active === id;
  return (
    <button
      className={`sidebar-item ${isActive ? "active" : ""}`}
      onClick={() => {
        console.log("Sidebar clicked:", id);
        setActive(id);
      }}
      title={label}
      type="button"
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ fontSize: 20 }}>{icon}</div>
        <div className="label">{label}</div>
      </div>
    </button>
  );
}