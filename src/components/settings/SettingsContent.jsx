import React from "react";
import Sms from "./sections/Sms";
import Phone from "./sections/OnlinePhone";
import Umumiy from "./sections/Umumiy";
import Xodimlar from "./sections/Xodimlar";
import Billing from "./sections/Billing";
import Kurslar from "./sections/Kurslar";
import Xonalar from "./sections/Xonalar";
import Dam from "./sections/Dam";
import Arxiv from "./sections/Arxiv";
import Shakllar from "./sections/Shakllar";
// SIZNING holatingizga mos yo'l: DefaultSection components papkasida joylashgan bo'lsa:
import DefaultSection from "../DefaulSection";

/*
  SettingsContent: `active` (settingsActive) kelishini kutadi.
  Agar active undefined/null bo'lsa DefaultSection ko'rsatiladi.
*/
export default function SettingsContent({ active }) {
  if (!active) {
    return <DefaultSection name="Sozlamalar" />;
  }

  switch (active) {
    case "sms":
      return <Sms />;
    case "phone":
      return <Phone />;
    case "umumiy":
      return <Umumiy />;
    case "xodimlar":
      return <Xodimlar />;
    case "billing":
      return <Billing />;
    case "kurslar":
      return <Kurslar />;
    case "xonalar":
      return <Xonalar />;
    case "dam":
      return <Dam />;
    case "arxiv":
      return <Arxiv />;
    case "shakllar":
      return <Shakllar />;
    default:
      return <DefaultSection name={active} />;
  }
}