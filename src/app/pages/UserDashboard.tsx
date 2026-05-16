import { useNavigate } from "react-router";
import UserDashboardComponent from "../../imports/UserDashboard/UserDashboard";

export default function UserDashboard() {
  const navigate = useNavigate();

  const handleClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    const text = target.textContent?.trim();

    if (text === "Home" || text === "EventOrchestrator") {
      e.preventDefault();
      navigate("/");
    } else if (text === "Events") {
      e.preventDefault();
      navigate("/events");
    } else if (text === "Dashboard") {
      e.preventDefault();
      navigate("/dashboard");
    } else if (text === "My Events") {
      e.preventDefault();
      navigate("/dashboard");
    } else if (text === "Create Event" || text === "+ Create Event") {
      e.preventDefault();
      navigate("/create-event");
    }
  };

  return (
    <div onClick={handleClick}>
      <UserDashboardComponent />
    </div>
  );
}
