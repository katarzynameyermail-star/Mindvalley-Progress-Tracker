import { createBrowserRouter } from "react-router";
import { DailyCheckIn } from "./components/DailyCheckIn";
import { PatternDashboard } from "./components/PatternDashboard";
import { Timeline } from "./components/Timeline";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: DailyCheckIn,
  },
  {
    path: "/patterns",
    Component: PatternDashboard,
  },
  {
    path: "/timeline",
    Component: Timeline,
  },
]);
