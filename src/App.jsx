import React from "react";
import Home from "./pages/Home";
import Navbar from "../src/components/Navbar";

const App = () => {
  return (
    <>
      {/* <h1 className="text-4xl font-bold">Heritage Frontend</h1> */}
      <Navbar />
      <Home />
    </>
  );
};

export default App;
