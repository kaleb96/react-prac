import { useState } from "react";
import Header from "./components/Header";
import "./App.css";
import Main from "./components/Main";
import TabButton from "./components/TabButton";

function App() {
  return (
    <>
      <Header />
      <Main />
      <menu>
        <TabButton>Components</TabButton>
      </menu>
    </>
  );
}

export default App;
