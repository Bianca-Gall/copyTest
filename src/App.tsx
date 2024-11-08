import React, { useState } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import SplashScreen from "./pages/SplashScreen";
import AppRoutes from "./routes/AppRoutes";

const App: React.FC = () => {
  const [isSplashVisible, setIsSplashVisible] = useState(true);

  const handleStart = () => {
    setIsSplashVisible(false);
  };

  return (
    <div className="App">
      {isSplashVisible ? (
        <SplashScreen onStart={handleStart} />
      ) : (
        <Router>
          <AppRoutes />
        </Router>
      )}
    </div>
  );
};

export default App;
