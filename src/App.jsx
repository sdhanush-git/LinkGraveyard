import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import HomePage from "./pages/HomePage.jsx";
import LinkGraveyard from "./pages/LinkGraveyard.jsx";
import SavedLinks from "./pages/SavedLinks.jsx";

import { LinkUserProvider } from "./Context/UserContext.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <LinkUserProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/linkgraveyard" element={<LinkGraveyard />} />

          <Route path="/saved-links" element={<SavedLinks />} />
        </Routes>
      </LinkUserProvider>
    </BrowserRouter>
  );
};

export default App;
