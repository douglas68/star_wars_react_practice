import "./App.css";
import { Routes, Route } from "react-router-dom";

// Pages
import PeoplePage from "./pages/PeoplePage";
import StarshipPage from "./pages/StarshipPage";
import PlanetPage from "./pages/PlanetPage";



// Components
import NavBar from "./components/NavBar";

function App() {
  // Set up your routes & route components
  // create 3 page components to use with the routes
  // peoplepage, starship page, planet page
  // Create a nav bar to navigate between pages

  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<PeoplePage />} />
        <Route path="/ship" element={<StarshipPage />} />
        <Route path="/planet" element={<PlanetPage />} />
      </Routes>
    </>
  );
}

export default App;