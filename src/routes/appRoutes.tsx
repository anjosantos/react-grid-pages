import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { HomePage } from "@/pages";
import APP_PATHS from "./paths";

const AppRoutes: React.FC = () => (
  <Router>
    <Routes>
      <Route path={APP_PATHS.HOME} element={<HomePage />} />
    </Routes>
  </Router>
);

export default AppRoutes;
