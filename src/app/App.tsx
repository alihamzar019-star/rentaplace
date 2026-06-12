import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { LandingPage } from "./components/LandingPage";
import { HallPage, type HallId } from "./components/HallPage";
import { ReservePage } from "./components/ReservePage";
import { SuccessPage } from "./components/SuccessPage";

type Page = "landing" | "halls" | "reserve" | "success";

export default function App() {
  const [page, setPage] = useState<Page>("landing");
  const [activeHall, setActiveHall] = useState<HallId>("david");
  const [reserveHall, setReserveHall] = useState<HallId>("david");

  const handleViewHalls = () => {
    setActiveHall("david");
    setPage("halls");
  };

  const handleReserve = (hall: HallId) => {
    setReserveHall(hall);
    setPage("reserve");
  };

  return (
    <div
      style={{
        fontFamily: "Inter, sans-serif",
        background: "#050400",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      <AnimatePresence mode="wait">
        {page === "landing" && (
          <LandingPage key="landing" onViewHalls={handleViewHalls} />
        )}
        {page === "halls" && (
          <HallPage
            key="halls"
            activeHall={activeHall}
            onSelectHall={setActiveHall}
            onReserve={handleReserve}
            onBack={() => setPage("landing")}
          />
        )}
        {page === "reserve" && (
          <ReservePage
            key="reserve"
            defaultHall={reserveHall}
            onSuccess={() => setPage("success")}
            onBack={() => setPage("halls")}
          />
        )}
        {page === "success" && (
          <SuccessPage key="success" onHome={() => setPage("landing")} />
        )}
      </AnimatePresence>
    </div>
  );
}
