import React, {useState} from 'react';

export default function Form(props) {

const [text, setText] = useState('');

const captureAndUpdateInput = (event)=>{
  setText(event.target.value);
};

const handleUpperCase = ()=>{
  let modifiedText = text.toUpperCase();
  setText(modifiedText);
  props.changeAlert('Text is coverted to uppercase', 'success');
};

const handleLowerCase = ()=>{
  let modifiedText = text.toLowerCase();
  setText(modifiedText);
  props.changeAlert('Text is converted to lowercase', 'success');
};

const handleCopy = ()=>{
  let targetField = document.getElementById('textareaField');
  targetField.select();
  navigator.clipboard.writeText(targetField.value);
  props.changeAlert('Text is copied to clipboard', 'success');
};

const handleClear = ()=>{
  setText('');
  props.changeAlert('Text is cleared', 'success');
};

//MAKE MORE FOR PRACTICE
  return (
<div className={`text-${props.mode==='dark'?'light':'dark'}`}>
    <div className='container mb-3 my-3'>
      <h3>{props.formLabel}</h3>
      <textarea className="form-control" id="textareaField" rows="8" value={text} onChange={captureAndUpdateInput} style={{backgroundColor: props.mode==='dark'?'grey':'white', color: props.mode==='dark'?'white':'black'}}></textarea>
    </div>
  <div className='container my-3'>
    <button className= 'btn btn-primary mx-1' onClick={handleUpperCase}>Convert to UPPERCASE</button>
    
    <button className= 'btn btn-primary mx-1' onClick={handleLowerCase}>Convert to lowercase</button>
    
    <button className= 'btn btn-primary mx-1' onClick={handleCopy}>Copy to clipboard</button>

    <button className= 'btn btn-primary mx-1' onClick={handleClear}>Clear</button>
  </div>

  <div className="container mb-3">
      <h4>Word Stats</h4>
      <p>Words: <b>{text.split(' ').length}</b>, Characters: <b>{text.length}</b>, Time to read: <b>{(0.005*text.length).toFixed(3)}</b> minutes</p>
  </div>

  <div className="container mb-3">
      <h4>Preview of what you are typing !</h4>
      <p>{text===""?'Type something in the above textbox to see the preview here!':text}</p>
  </div>
</div>
  )
}
