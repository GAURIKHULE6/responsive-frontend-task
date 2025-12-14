import { useNavigate } from "react-router-dom";

function Container4() {
  const navigate = useNavigate();

  return (
    <div className="box" onClick={() => navigate("/analytics")}>
      <h3>Website Analytics</h3>
      <ul>
        <li>👥 Users: 1,250+</li>
        <li>📈 Growth: 35%</li>
        <li>⚡ Performance: High</li>
      </ul>
      <small>Click for detailed analytics</small>
    </div>
  );
}

export default Container4;
