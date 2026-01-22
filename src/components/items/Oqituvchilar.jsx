import React from "react";
import SidebarItem from "../SidebarItem";

export default function Oqituvchilar({ active, setActive }){
  return (
    <SidebarItem
      id="oqituvchilar"
      label="O'qituvchilar"
      active={active}
      setActive={setActive}
      icon={<span><i class="fa-solid fa-users"></i></span>}
    />
  );
}