import React from 'react'

function ImageShow({image, onRemove}) {
  return (
    <div className="image-card">
      <button
        type="button"
        className="remove-button"
        onClick={() => onRemove && onRemove(image.id)}
        aria-label="Hide this image"
      >
        ×
      </button>
      <div className="image-caption">{image.alt_description}</div>
      <img src={image.urls.small} alt={image.alt_description} /> 
    </div>
  )
}

export default ImageShow;
