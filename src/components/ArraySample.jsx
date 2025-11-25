import React from "react";

const ArraySample = (props) => {
  const { items } = props;
  return (
    <div>
      <h2>Item-List</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default ArraySample;
