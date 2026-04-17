import { useEffect, useState } from "react";
import { getSales } from "../services/api";
import SalesChart from "../components/SalesChart";

export default function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getSales().then(setData);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Sales Dashboard</h1>
      <SalesChart data={data} />
    </div>
  );
}