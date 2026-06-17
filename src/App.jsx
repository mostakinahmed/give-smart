import "./App.css";
import { BrowserRouter, Routes, Route, Router } from "react-router-dom";
import Home from "./page/Home";
import HomePage from "./page/HomePage";

function App() {
  return (
    <div className="md:bg-gray-200/60 bg-gray-100">
      <HomePage />
    </div>
  );
}

export default App;
