import React from "react";
import SidebarItem from "../SidebarItem";

export default function Lidlar({ active, setActive }){
  return (
    <SidebarItem
      id="lidlar"
      label="Lidlar"
      active={active}
      setActive={setActive}
      icon={<span><i class="fa-solid fa-download"></i></span>} // o'zingizning SVG/ikon bilan almashtiring
    />
  );
}