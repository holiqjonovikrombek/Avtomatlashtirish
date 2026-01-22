import React from "react";
import YechibOlish from "./YechibOlish";
import XarajatToifalari from "./XarajatToifalari";
import Xarajatlar from "./Xarajatlar";
import Tolovlar from "./Tolovlar";
import IshHaqi from "./IshHaqi";
import StudentDashboard from "./StudentDashboard";
import Qarizdorlar from "./Qarizdorlar";
import InputAllReports from "./InputAllReports";
import InputSearch from "./Inputsearch";
import { Route, Routes } from "react-router-dom";
function AppMoliya() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<YechibOlish />} />
        <Route path="/XarajatToifalari" element={<XarajatToifalari />} />
        <Route path="/InputallReports" element={<InputAllReports />}></Route>
        <Route path="/Qarizdorlar" element={<Qarizdorlar />}></Route>
        <Route path="/Xarajatlar" element={<Xarajatlar />}></Route>
        <Route path="/Tolovlar" element={<Tolovlar />} />
        <Route path="/IshHaqi" element={<IshHaqi />}></Route>
        <Route path="/Student" element={<StudentDashboard />}></Route>
        <Route path="/Search" element={<InputSearch />}></Route>
      </Routes>

    </div>
  );
}

export default AppMoliya;
