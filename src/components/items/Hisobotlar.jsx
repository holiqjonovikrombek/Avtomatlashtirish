import React from "react";
import SidebarItem from "../SidebarItem";

export default function Hisobotlar({ active, setActive }){
  return (
    <SidebarItem
      id="hisobotlar"
      label="Hisobotlar"
      active={active}
      setActive={setActive}
      icon={<span><i class="fa-solid fa-puzzle-piece"></i></span>}
    />
  );
}