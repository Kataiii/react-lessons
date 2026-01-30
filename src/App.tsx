import React from "react";
import "./App.css";
import LoginForm from "./components/LoginForm/LoginForm";
import Todolist from "./components/Todolist/Todolist";

const App: React.FC = () => {
  return (
    <>
      <h1 className="Header">TODO-лист</h1>
      <LoginForm />
      {/* <Todolist /> */}
    </>
  );
};

export default App;
