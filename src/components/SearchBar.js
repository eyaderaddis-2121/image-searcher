import React from 'react'
import { useState } from 'react';

function SearchBar({onSubmit}) {
    const [term, setTerm] = useState('');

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
      // console.log('Information about upcoming event: ', event.target.value);
      setTerm(event.target.value);
     };
  return (
    <div>
      <form onSubmit={handleFormSubmit} className="search-bar">
        <label htmlFor="search-input" className="sr-only">Search images</label>
        <input
          id="search-input"
          type="text"
          name="term"
          className="search-input"
          placeholder="Search for images (e.g. mountains, cats, sunrise)..."
          value={term}
          onChange={handleChange}
          aria-invalid={term.length > 0 && term.length < 3}
          aria-describedby="search-help"
        />
        <button type="submit" className="search-button">Search</button>
      </form>
      {term.length > 0 && term.length < 3 && (
        <p id="search-help" className="validation-help">Search term must be at least 3 characters long.</p>
      )}
    </div>
  )
   
}

export default SearchBar;
