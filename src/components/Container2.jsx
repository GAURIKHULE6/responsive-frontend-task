import { useNavigate } from "react-router-dom";
import AnimatedBox from "./AnimatedBox";

function Container2() {
  const navigate = useNavigate();

  return (
    <AnimatedBox onClick={() => navigate("/about")}>
      <h3>About Project</h3>
      <p>Know what this platform is about</p>
    </AnimatedBox>
  );
}

export default Container2;
