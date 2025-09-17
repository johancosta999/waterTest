import React from "react";
import Nav from "../src/Component/Nav/nav";
import { Routes, Route } from "react-router-dom";

import WaterQualityList from "../src/Component/WaterQuality/WaterQualityList";
import AddWaterQuality from "../src/Component/WaterQuality/AddWaterQuality";
import EditWaterQuality from "./Component/WaterQuality/EditWaterQuality";
import Dashboard from "../src/Component/Home/TankDisplay"
import TankDashboard from "./Component/Pages/TankDashboard";
import AddWaterLevel from "./Component/WaterLevel/AddWater";
import EditWaterlevel from "./Component/WaterLevel/EditWaterlevel";
import Waterlevellist from "./Component/WaterLevel/Waterlevellist";
import Tanks from "../src/Component/Seller/tanks"
import AddTank from "../src/Component/Seller/addSeller"
import Home from "./Component/Pages/Home";
import Users from "./Component/Pages/Users";
import Staff from "./Component/Pages/Staff";
import BillingDashboard from "./Component/Pages/BillingDashboard";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Tanks />} />
        <Route path="/tank/:tankId/dashboard" element={<TankDashboard />} />
        <Route path="/water-quality" element={<WaterQualityList />} />
        <Route path="/water-quality/add" element={<AddWaterQuality />} />
        <Route path="/water-quality/edit/:id" element={<EditWaterQuality />} />
        <Route path="/tank/:tankId/water-quality" element={<WaterQualityList />} />
        <Route path="/water-level/add/:tankId" element={<AddWaterLevel />} />
        <Route path="/water-level/edit/:id" element={<EditWaterlevel />} />
        <Route path="/tank/:tankId/tank-level" element={<Waterlevellist/>} />
        <Route path="/sellers" element={<Tanks/ >} />
        <Route path="/add-tank" element={<AddTank/ >} />
        <Route path="/home" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/staff-management" element={<Staff />} />
        <Route path="/tank/:tankId/billing" element={<BillingDashboard />} />
      
      </Routes>
    </div>
  );
}

export default App;

