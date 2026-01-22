// src/components/items/Guruhlar.jsx
import React from "react";
import SidebarItem from "../SidebarItem";

export default function Guruhlar({ active, setActive }){
  return (
    <SidebarItem
      id="guruhlar"
      label="Guruhlar"
      active={active}
      setActive={setActive}
      icon={<span><i class="fa-solid fa-layer-group"></i></span>}
    />
  );
}