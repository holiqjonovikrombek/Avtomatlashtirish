import React from "react";
import SidebarItem from "../SidebarItem";

export default function Moliya({ active, setActive }){
  return (
    <SidebarItem
      id="moliya"
      label="Moliya"
      active={active}
      setActive={setActive}
      icon={<span><i class="fa-solid fa-coins"></i></span>}
    />
  );
}