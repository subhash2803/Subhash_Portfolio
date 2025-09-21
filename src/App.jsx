import React, { useRef } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Main pages
import Page1 from "./Pages/Page1";
import Page2 from "./Pages/Page2";
import Page3 from "./Pages/Page3";
import Page4 from "./Pages/Page4";
import Page5 from "./Pages/Page5";
import Page6 from "./Pages/Page6";

// Project detail pages
import Hydrobot from "./Pages/ProjectDetails/Hydrobot";
import StudentDashboard from "./Pages/ProjectDetails/StudentDashboard";
import SwipeSlide from "./Pages/ProjectDetails/SwipeSlide";

const App = () => {
  const contactRef = useRef(null); // Ref for Page6

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <div id="main">
              <Page1 contactRef={contactRef} />
              <Page2 />
              <Page3 />
              <Page4 />
              <Page5 />
              <div ref={contactRef}>
                <Page6 />
              </div>
            </div>
          }
        />
        <Route path="/projects/hydrobot" element={<Hydrobot />} />
        <Route
          path="/projects/student-dashboard"
          element={<StudentDashboard />}
        />
        <Route path="/projects/swipe-slide" element={<SwipeSlide />} />
      </Routes>
    </Router>
  );
};

export default App;
