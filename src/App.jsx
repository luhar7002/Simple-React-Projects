import React from "react";
import Header from "./components/Header";
import ChildComponent from "./components/ChildComponent";
import Student from "./components/Student";
import ArraySample from "./components/ArraySample";
import "./css/app.css";

import FunctionSample from "./components/FunctionSample";

const App = () => {
  const items = [
    { id: 1, name: "Item 1" },
    { id: 2, name: "Item 2" },
    { id: 3, name: "Item 3" },
  ];
  const handleClick = () => {
    alert("Button Is CLciked");
  };
  return (
    <>
      <Header /> <Student name="Rahul" age={17} isMarried={false} />
      <Student name="Vijay" age={50} isMarried={true} />
      <Student name="Kenny" age={27} isMarried={false} />
      <ChildComponent>
        <p>This is sample para 1</p>
        <p>This is sample para 2</p>
        <p>This is sample para 3</p>
      </ChildComponent>{" "}
      <ArraySample items={items} />
      <h2>This is parent component</h2>
      <FunctionSample handleClick={handleClick} />
    </>
  );
};

export default App;
