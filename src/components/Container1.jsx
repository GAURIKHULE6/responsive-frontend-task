import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";
import img6 from "../assets/img6.jpg";


function Container1() {
  const navigate = useNavigate();

  const images = [img1, img2, img3,img4,img5,img6];
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // Auto slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(next, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="box"
      onClick={() => navigate("/gallery")}
      style={{ cursor: "pointer" }}
    >
      <h3>Image Gallery</h3>
      <p>Click anywhere to view full gallery</p>

      <div
        className="slider"
        onClick={(e) => e.stopPropagation()} // prevent navigation on button click
      >
        <button onClick={prev}>◀</button>

        <img src={images[index]} alt="carousel" />

        <button onClick={next}>▶</button>
      </div>
    </div>
  );
}

export default Container1;
