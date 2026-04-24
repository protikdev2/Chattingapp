import { Routes, Route } from "react-router-dom";

import Singin from"./Singin.jsx"
import Login from"./Login.jsx"
import Home from"./Home.jsx"
import DashboardLayout from "./DashboardLayout.jsx"
import Inbox from "./Inbox.jsx";
import Notifigation from"./Ntifipage.jsx"
import Setting from"./Setting.jsx"

function App() {
  return (
    
        <Routes>
          <Route path="/" element={<Singin />} />
          <Route path="/singup" element={<Singin />} />
         
          <Route path="/Login" element={<Login />} />
         <Route element={<DashboardLayout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/inbox" element={<Inbox />} />
        <Route path="/notifigation" element={<Notifigation />} />
        <Route path="/setting" element={<Setting />} />
      </Route>
         
        </Routes>
   
    
  );
}

export default App;
