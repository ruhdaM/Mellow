import "./Dashboard.css";
import { Plus, Smile, Moon, Zap, Brain, Menu } from "lucide-react";
import getGreeting from "../utils/getGreeting";
import MetricCard from "../components/dashboard/MetricCard";
import { useState, useEffect } from "react";
import CheckInModal from "../components/checkin/CheckInModal";

function Dashboard({ onOpen }) {
  const [backendStatus, setBackendStatus] = useState("Connecting...");
  const [attempt, setAttempt] = useState(0);
  const [isCheckInOpen, setIsCheckInOpen] = useState(false);
  const [checkIn, setCheckIn] = useState(null);

  const handleRetry = () => {
    setBackendStatus("Connecting...");
    setAttempt((prev) => prev + 1);
  };

  const openCheckIn = () => {
    setIsCheckInOpen(true);
  };

  const closeCheckIn = () => {
    setIsCheckInOpen(false);
  };

  const handleCheckInSuccess = (data) => {
    setCheckIn(data);
    closeCheckIn();
  };

  useEffect(() => {
    let ignore = false;

    const checkBackend = async () => {
      try {
        const response = await fetch("http://localhost:8000/health");

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        if (ignore) return;

        if (data.status === "healthy") {
          setBackendStatus("Connected");
        } else {
          setBackendStatus("Disconnected");
        }
      } catch (error) {
        if (ignore) return;

        console.log(error.message);
        setBackendStatus("Disconnected");
      }
    };

    checkBackend();

    return () => {
      ignore = true;
    };
  }, [attempt]);

  const userName = "Madhur";
  const greeting = getGreeting();

  const metrics = [
    {
      title: "Mood",
      value: checkIn?.mood ?? "-",
      unit: "",
      icon: Smile,
    },
    {
      title: "Sleep",
      value: checkIn?.sleep ?? "-",
      unit: "hrs",
      icon: Moon,
    },
    {
      title: "Energy",
      value: checkIn?.energy ?? "-",
      unit: "/10",
      icon: Zap,
    },
    {
      title: "Stress",
      value: checkIn?.stress ?? "-",
      unit: "/10",
      icon: Brain,
    },
  ];

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <button
          className="menu-button"
          aria-label="Open sidebar"
          onClick={onOpen}
        >
          <Menu size={24} />
        </button>
        <div>
          <h1 className="dashboard-title">
            {greeting}, {userName}
          </h1>
          <p className="dashboard-subtitle">Here's how you're doing today.</p>
        </div>
        <button className="checkin-button" onClick={openCheckIn}>
          <Plus size={18} strokeWidth={2} />
          Daily Check-in
        </button>
      </header>
      <section className="metrics-grid">
        {metrics.map((metric) => (
          <MetricCard
            key={metric.title}
            title={metric.title}
            value={metric.value}
            unit={metric.unit}
            icon={metric.icon}
          />
        ))}
      </section>

      <p>Backend: {backendStatus}</p>

      {backendStatus === "Disconnected" && (
        <button className="retry-button" onClick={handleRetry}>
          Retry Connection
        </button>
      )}

      {isCheckInOpen && (
        <CheckInModal onClose={closeCheckIn} onSuccess={handleCheckInSuccess} />
      )}
    </main>
  );
}

export default Dashboard;
