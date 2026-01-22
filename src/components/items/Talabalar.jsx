import React from "react";
import SidebarItem from "../SidebarItem";

export default function Talabalar({ active, setActive }){
  return (
    <SidebarItem
      id="talabalar"
      label="Talabalar"
      active={active}
      setActive={setActive}
      icon={<span><i class="fa-solid fa-graduation-cap"></i></span>}
    />
  );
}