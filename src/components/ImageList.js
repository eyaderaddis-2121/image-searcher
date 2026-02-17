import React from 'react'

function ImageList({images}) {
  return (
    <div>
      {images.map((image) => (
        <img key={image.id} src={image.urls.regular} alt={image.alt_description} />
      ))}
      <div className="content  is-size-4 is-italic  mt-5" >
        <h1>Image List: {images.length} images</h1>
      </div>
    </div>
  )
}

export default ImageList
