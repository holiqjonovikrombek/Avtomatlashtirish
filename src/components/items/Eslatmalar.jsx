import React from "react";
import SidebarItem from "../SidebarItem";

export default function Eslatmalar({ active, setActive }){
  return (
    <SidebarItem
      id="eslatmalar"
      label="Eslatmalar"
      active={active}
      setActive={setActive}
      icon={<span><i class="fa-solid fa-alarm-clock"></i></span>}
    />
  );
}