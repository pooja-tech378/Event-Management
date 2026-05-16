import { useNavigate } from "react-router";
import CreateEventForm from "../../imports/CreateEventForm/CreateEventForm";

export default function CreateEvent() {
  const navigate = useNavigate();

  const handleClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    const text = target.textContent?.trim();

    if (text === "Home") {
      e.preventDefault();
      navigate("/");
    } else if (text === "Events") {
      e.preventDefault();
      navigate("/events");
    } else if (text === "Dashboard") {
      e.preventDefault();
      navigate("/dashboard");
    } else if (text === "Login") {
      e.preventDefault();
      navigate("/admin");
    } else if (text === "Sign Up") {
      e.preventDefault();
      navigate("/dashboard");
    } else if (text === "Create Event") {
      e.preventDefault();
      alert("Event created successfully!");
      navigate("/dashboard");
    }
  };

  return (
    <div onClick={handleClick}>
      <CreateEventForm />
    </div>
  );
}
