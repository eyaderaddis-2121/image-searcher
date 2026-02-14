// import React from 'react'

// function ProfileCard(props) {
//     const title = props.title;
//     const handle = props.handle;
//   return (
//     <div className='card'>
//        <div className='card-image'>
//         <figure className="image is-1by1">
//           <img src={props.image} alt={props.title} />
//         </figure>
//       </div>
      
//       <div className='card-content'>
        
//           <div className='media-content'>
//             <p className='title is-4'> Title is {props.title}</p>
//             <p className='subtitle is-6'>Handle is {props.handle}</p>
//           </div>
//         </div>   
//        <div>Title is {title}</div>
//       <div>Handle is {handle}</div>
//       /* <div>Title is {props.title}</div>
//       <div>Handle is {props.handle}</div> 
 
//     </div>
//   )
// }

// export default ProfileCard;

import React from 'react';
import axios from 'axios';

const SearchImage = async (term) => {
  const response = await axios.get('https://api.unsplash.com/search/photos', {

    headers: { 
         Authorization: 'Client-ID 73Xm2RxG6yOw0RwnvnF4oUNWE3RpoUt6dQolmKdBwjc' },
    params: { 
          query: term ,
          } 
  });

  // console.log(response);
  
  return response.data.results;
}    

export default SearchImage;

// 'use client'
// import React, { useEffect, useState } from 'react'
// import axios from 'axios'

// function SearchImage() {
//   const [images, setImages] = useState([])

//   useEffect(() => {
//     async function fetchImages() {
//       try {
//         const response = await axios.get(
//           'https://api.unsplash.com/search/photos',
//           {
//             headers: {
//               Authorization:
//                 'Client-ID 73Xm2RxG6yOw0RwnvnF4oUNWE3RpoUt6dQolmKdBwjc',
//             },
//             params: {
//               query: 'orthodoxchurch',
//             },
//           }
//         )

//         console.log(response.data)
//         setImages(response.data.results)
//       } catch (error) {
//         console.error(error)
//       }
//     }

//     fetchImages()
//   }, [])

//   return (
//     <div>
//       {images.map((img) => (
//         <img key={img.id} src={img.urls.small} alt={img.alt_description} />
//       ))}
//     </div>
//   )
// }

// export default SearchImage

