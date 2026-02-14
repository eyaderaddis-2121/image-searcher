import React from 'react'
import { useState } from 'react';

function SearchBar({onSubmit}) {
    const [term, setTerm] = useState('ff');

    const handleFormSubmit = (event) => {
      console.log('Information about upcoming event: ', event);
      
        event.preventDefault();
        const term = event.target.elements.term.value;
        // NEVER EVER EVER DO THIS:
        // onSubmit(
        //   document.getElementsByName('input').value
        // )
        onSubmit(term);
    };
     const handleChange = (event) => {
      console.log('Information about upcoming event: ', event.target.value);
      setTerm(event.target.value);
     };
  return (
    <div>
      <form onSubmit={handleFormSubmit} className="field has-addons"  style={{marginBottom: '20px'}}>
        <button className="button is-primary">Search</button>
        <input type="text" name="term" className="input" placeholder="Search for images..." onChange={handleChange} />
      </form>
    </div>
  )
   
}

export default SearchBar;
