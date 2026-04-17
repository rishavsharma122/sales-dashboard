import axios from "axios";

export const getSales = async () => {
  //const res = await axios.get("http://localhost:5000/api/sales");
  const res = await axios.get("https://sales-dashboard-casy.onrender.com/api/sales");
  
  return res.data;
};
