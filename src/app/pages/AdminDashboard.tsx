import { useNavigate } from "react-router";
import AdminDashboardComponent from "../../imports/AdminDashboard/AdminDashboard";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const handleClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    const text = target.textContent?.trim();

    if (text === "Home" || text === "EventOrchestrator") {
      e.preventDefault();
      navigate("/");
    } else if (text === "All Events") {
      e.preventDefault();
      navigate("/events");
    } else if (text === "Overview") {
      e.preventDefault();
      navigate("/admin");
    } else if (text === "Create Event" || text === "+ Create Event") {
      e.preventDefault();
      navigate("/create-event");
    }
  };

  return (
    <div onClick={handleClick}>
      <AdminDashboardComponent />
    </div>
  );
}
