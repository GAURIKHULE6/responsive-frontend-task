import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Container6() {
  const navigate = useNavigate();
  const reviews = [
    "Excellent UI experience!",
    "Very responsive dashboard.",
    "Easy navigation & clean design.",
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((prev) => (prev + 1) % reviews.length),
      2500
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="box" onClick={() => navigate("/reviews")}>
      <h3>User Reviews</h3>
      <p>"{reviews[index]}"</p>
      <small>Click to read all reviews</small>
    </div>
  );
}

export default Container6;
