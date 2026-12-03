import AppRoutes from "./routes/AppRoutes";
import SessionBoundary from "../shared/components/SessionBoundary";

export default function App() {
  return <SessionBoundary><AppRoutes /></SessionBoundary>;
}
