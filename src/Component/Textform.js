import React, { useState } from 'react';

export default function Textform(props) {

  const [text, setText] = useState("");

  // Convert to Uppercase
  const handleUpperClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Text has been converted to uppercase", "success");
  }

  // Convert to Lowercase
  const handleLowerClick = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Text has been converted to lowercase", "success");
  }

  // Clear Text
  const handleClearClick = () => {
    setText("");
  }

  // Handle typing
  const handleOnChange = (event) => {
    setText(event.target.value);
  }

  // Word count logic
  const words = text.split(" ").filter((word) => word !== "").length;

  return (
    <div>

      {/* Text Area */}
      <div className="container">
        <h1>{props.heading}</h1>

        <div className="mb-3">
          <textarea
            className="form-control"
            value={text}
            onChange={handleOnChange} style={{backgroundColor: props.mode === 'dark' ? 'black' : 'white', color: props.mode === 'dark' ? 'white' : 'black'}}
            id="myBox"
            rows="8"
          ></textarea>
        </div>

        <button
          className="btn btn-primary mx-1"
          onClick={handleUpperClick}
        >
          Uppercase
        </button>

        <button
          className="btn btn-primary mx-1"
          onClick={handleLowerClick}
        >
          Lowercase
        </button>

        <button
          className="btn btn-danger mx-1"
          onClick={handleClearClick}
        >
          Clear Text
        </button>

      </div>

      {/* Summary */}
      <div className="container mt-3">
        <h1>Text Summary</h1>

        <p>{words} words and {text.length} characters</p>

        <p>{(0.008 * words).toFixed(2)} minutes read</p>

        <h2>Preview</h2>

        <p>{text.length > 0 ? text : "Enter text to preview"}</p>

      </div>

    </div>
  );
}


