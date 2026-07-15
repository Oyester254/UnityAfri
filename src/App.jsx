import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Home from "./pages/Home";
import ForgotPassword from "./pages/ForgotPassword";
import UpdatePassword from "./pages/UpdatePassword";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/update-password" element={<UpdatePassword />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;

// export default App;
// import { useEffect } from "react";
// import { supabase } from "./lib/supabaseClient";

// function App() {
//   async function testConnection() {
//     const { data, error } = await supabase.from("profiles").select("*");

//     console.log("DATA:", data);
//     console.log("ERROR:", error);
//   }

//   useEffect(() => {
//     testConnection();
//   }, []);

//   return (
//     <div>
//       <h1>UnityAfri Test</h1>
//       <p>Check console for Supabase connection result</p>
//     </div>
//   );
// }

//export default App;
