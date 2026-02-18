import React, { useEffect, useState } from 'react'
import ImageShow from './ImageShow';

function ImageList({images}) {
    const [excludedIds, setExcludedIds] = useState(() => {
        try {
            const raw = localStorage.getItem('excludedImages');
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return [];
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('excludedImages', JSON.stringify(excludedIds));
        } catch (e) {
            // ignore storage errors
        }
    }, [excludedIds]);

    const handleRemove = (id) => {
        setExcludedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    };

    const visibleImages = (images || []).filter((image) => !excludedIds.includes(image.id));

    const renderedImages = visibleImages.map((image) => {
        return <ImageShow image={image} key={image.id} onRemove={handleRemove} />
    })

  return (
    <div>
       <h1 className="is-size-4 has-text-weight-bold" >Image List: {visibleImages.length} images</h1>
      <div className="image-list" >
        <div className="content is-size-4 is-italic  mt-5" >
        </div>
      {renderedImages}
    </div>
   </div>
  )
}

export default ImageList
