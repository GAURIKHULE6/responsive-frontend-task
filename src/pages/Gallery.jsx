import { useState } from "react";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";
import img6 from "../assets/img6.jpg";



function Gallery() {
  const images = [img1, img2, img3,img4,img5,img6];
  const [selected, setSelected] = useState(null);

  return (
    <div className="gallery-container">
      <h2 className="page-title">Image Gallery</h2>
      <p className="page-subtitle">Click on an image to view</p>

      {/* Image Grid */}
      <div className="gallery-grid">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="gallery"
            onClick={() => setSelected(img)}
          />
        ))}
      </div>

      {/* Modal */}
      {selected && (
        <div className="gallery-modal" onClick={() => setSelected(null)}>
          <img src={selected} alt="full view" />
          <span className="close">✖</span>
        </div>
      )}
    </div>
  );
}

export default Gallery;
