// src/examples/ComponentsExample.jsx
import React from "react";

function Welcome(props) {
  return <h2 style={{ color: "#f90606" }}>Hello, {props.name}</h2>;
}

function ComponentsExample() {
  return (
    <div>
      <Welcome name="sanjana" />
      <Welcome name="sanjana" />
      <Welcome name="sanjana" />
    </div>
  );
}

export default ComponentsExample;