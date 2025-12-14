import { useEffect, useState } from "react";

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setReviews([
        { id: 1, user: "Amit", text: "Amazing UI and smooth experience!", rating: 5 },
        { id: 2, user: "Neha", text: "Very responsive and clean design.", rating: 4 },
        { id: 3, user: "Rahul", text: "Easy navigation and user-friendly.", rating: 4 },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <div className="reviews-container">
      <h2>User Reviews</h2>

      {loading ? (
        <p className="loading">Loading reviews...</p>
      ) : (
        <div className="reviews-grid">
          {reviews.map((r) => (
            <div className="review-card" key={r.id}>
              <h4>{r.user}</h4>

              {/* Star Rating */}
              <div className="stars">
                {"★".repeat(r.rating)}
                {"☆".repeat(5 - r.rating)}
              </div>

              <p>{r.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Reviews;
