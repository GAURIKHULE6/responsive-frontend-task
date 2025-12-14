import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

// Pages
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Gallery from "./pages/Gallery";
import Analytics from "./pages/Analytics";
import Actions from "./pages/Actions";
import Settings from "./pages/Settings";
import About from "./pages/About";
import Features from "./pages/Features";
import Reviews from "./pages/Reviews";

import "./App.css";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <Header setSidebarOpen={setSidebarOpen} />
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />

          {/* Containers */}
          <Route path="/gallery" element={<Gallery />} />     {/* Container 1 */}
          <Route path="/about" element={<About />} />         {/* Container 2 */}
          <Route path="/features" element={<Features />} />   {/* Container 3 */}
          <Route path="/analytics" element={<Analytics />} /> {/* Container 4 */}
          <Route path="/actions" element={<Actions />} />     {/* Container 5 */}
          <Route path="/reviews" element={<Reviews />} />     {/* Container 6 */}
        </Routes>
      </div>
    </>
  );
}

export default App;
