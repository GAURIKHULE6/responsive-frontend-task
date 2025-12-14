import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Container3() {
  const navigate = useNavigate();
  const features = [
    "Responsive Layout",
    "Fast Performance",
    "Modern UI",
    "Secure Navigation",
  ];
  const [index, setIndex] = useState(0);

  return (
    <div className="box" onClick={() => navigate("/features")}>
      <h3>Platform Features</h3>

      <div onClick={(e) => e.stopPropagation()}>
        <button onClick={() => setIndex((index + 1) % features.length)}>
          Next Feature
        </button>
        <p>{features[index]}</p>
      </div>
    </div>
  );
}

export default Container3;
