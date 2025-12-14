import { useEffect, useState, useContext } from "react";
import { getAllSweets } from "../api/sweets.api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import SweetCard from "../components/sweets/SweetCard";

const Dashboard = () => {
  const [sweets, setSweets] = useState([]);
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSweets();
  }, []);

  const fetchSweets = async () => {
    try {
      const res = await getAllSweets();
      setSweets(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div>
      <h2>Sweet Shop Dashboard</h2>
      <button onClick={handleLogout}>Logout</button>

      <h3>Available Sweets</h3>

      {sweets.length === 0 ? (
        <p>No sweets available</p>
      ) : (
        sweets.map((sweet) => (
          <SweetCard key={sweet._id} sweet={sweet} />
        ))
      )}
    </div>
  );
};

export default Dashboard;
