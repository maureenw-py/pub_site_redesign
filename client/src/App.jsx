import { Routes, Route } from "react-router-dom";
import { ROUTES } from "./urls";
import LandingPage from "./pages/LandingPage"; // no curly braces

export default function App() {
  return (
    <Routes>
      <Route path={ROUTES.LANDING} element={<LandingPage />} />
    </Routes>
  );
}
