import "./Plans.css";
import { plansData } from "../../data/plansData";

const Plans = () => {
  return (
    <div className="plans-container">
      <div className="programs-header" style={{ gap: "2rem" }}>
        <span className="stroke-text">ready to start</span>
        <span>your journey</span>
        <span className="stroke-text">now with us</span>
      </div>

      {/* Plans card */}
      <div className="plans"></div>
    </div>
  );
};

export default Plans;
