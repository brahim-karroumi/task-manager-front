import { Button } from "@mantine/core";
import { useAuth } from "../context/AuthContext";
const Home = () => {
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div>
      wiame
      hello i am brahim
    geeks 
      <Button onClick={handleLogout}>Logout</Button>
    </div>
  );
};

export default Home;
