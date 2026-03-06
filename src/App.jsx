import React from "react";
import Wrapper from "./components/Wrapper";
import MainRoutes from "./routes/MainRoutes";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <div className="flex min-h-screen items-start justify-start bg-white transition-colors duration-300 dark:bg-neutral-900">
      <Wrapper>
        <Navbar />
        <MainRoutes />
      </Wrapper>
    </div>
  );
};

export default App;
