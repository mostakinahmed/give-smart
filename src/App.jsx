import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./page/Dashboard";
import HomePage from "./page/HomePage"; // Assuming you want this as a separate route

function App() {
  return (
    <BrowserRouter>
      <div className="md:bg-gray-200/60 bg-gray-100 min-h-screen">
        <Routes>
          {/* Main Dashboard Route */}
          <Route path="/dashboard" element={<Dashboard />} />
          
          {/* Example: Another page route */}
          <Route path="/" element={<HomePage />} />
          
          {/* Optional: Add a 404 page or redirect logic here */}
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;