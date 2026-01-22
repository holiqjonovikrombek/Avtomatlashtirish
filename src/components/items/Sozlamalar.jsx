import React from "react";
import SidebarItem from "../SidebarItem";

export default function Sozlamalar({ active, setActive }){
  return (
    <SidebarItem
      id="sozlamalar"
      label="Sozlamalar"
      active={active}
      setActive={setActive}
      icon={<span><i class="fa-solid fa-gear"></i></span>}
    />
  );
}