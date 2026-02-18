import 'bulma/css/bulma.css';
import { useState } from 'react';
import React from 'react';
import SearchImage from './api';
import './App.css';
import SearchBar from './components/SearchBar'; 
import ImageList from './components/ImageList';
import './components/style.css';
// import chatgptImage from './imgs/chatgpt.png';
// import deepseekImage from './imgs/deepseek.png';
// import geminiImage from './imgs/gemini.png';  

function App() {
  const [images, setImages] = useState([]);

  const handleSubmit = async (term) => {
    const result = await SearchImage(term);
    console.log(result);

    setImages(result);
  }
  // const age = " "; 
  // const title="Profile Cards";  
  return (
    <div className="App">
      <h1 className="title is-1">Image Search App</h1>
      <SearchBar onSubmit={handleSubmit} />
      <ImageList  images={images} />
      {/* <img src="https://picsum.photos/150/150" />
      <h1>Hello, {name}!</h1>
      <input type="number" className="btn btn-primary" placeholder="age" min={10} max={50} style={{
        backgroundColor: age < 18 ? 'red' : 'green',
        color: 'white',
        padding: '30px',
        border: 'none',
        fontSize: '30px',
        borderRadius: '10px'
      }}  spellCheck /> */}
      {/* <div className="card">
        <h1>{title}</h1>
      </div>
      <ProfileCard title="Chatgpt" handle="@chatgpt" image={chatgptImage} />
      <ProfileCard title="Deepseek" handle="@deepseek" image={deepseekImage} />
      <ProfileCard title= "Gemini " handle ="@gemini" image={geminiImage} /> */}
      
      
    </div>
  );
}

export default App;
