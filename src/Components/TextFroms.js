import React, { useState } from 'react';

export default function TextForms(props) {
  const [text, setText] = useState("");

  const handleClick = () => {
    let newText = text.toUpperCase();
    setText(newText);
  };
  const handleClick1 = ()=>{
    let newText = text.toLowerCase();
    setText(newText);

  }
  const handleClick2 = ()=>{
    let newText = "";
    setText(newText);
  }

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  return (
    <>
    <div>
      <h1>{props.heading}</h1>

      <div className="mb-3">
        <textarea
          className="form-control"
          value={text}
          onChange={handleOnChange}
          id="myBox"
          rows="8"
          placeholder="Enter the text here"
        ></textarea>
      </div>

      <button className="btn btn-primary mx-1" onClick={handleClick}>
        Convert into UpperCase
      </button>
       <button className="btn btn-primary mx-1" onClick={handleClick1}>
        Convert into LowerCase
      </button>
       <button className="btn btn-primary mx-1" onClick={handleClick2}>
        Clear Text
      </button>
    </div>
    <h1 className = "container my-3" style={{ color: props.mode === "dark" ? "white" : "black" }}>This is your Summary</h1>
                
              
    <div className="container" style = {{color: props.mode === "dark"? "white":"black"}}>
       {text.split(" ").length} words and {text.length} characters
    </div>
    </>
  );
}
