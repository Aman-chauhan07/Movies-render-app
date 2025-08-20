import React from "react";
import "./index.css";
import Home from "./Pages/Home";
import { Route, Routes } from "react-router-dom";
import Favorites from "./Pages/Favorites";
import Navbar from "./Navbar";
import { FavoritesProvider } from "./context/FavoritesContext.jsx"; // fixed path

const App = () => {
  return (
    <FavoritesProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Favorites" element={<Favorites />} />
      </Routes>
    </FavoritesProvider>
  );
};

export default App;
