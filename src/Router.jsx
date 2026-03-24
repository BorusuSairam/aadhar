import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Aadhar from "./Aadhar";

function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/aadhar" element={<Aadhar />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Router;