import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function SalesChart({ data }) {
  return (
    <LineChart width={700} height={300} data={data}>
      <XAxis dataKey="date" />
      <YAxis />
      <Tooltip />
      <CartesianGrid />
      <Line type="monotone" dataKey="revenue" />
    </LineChart>
  );
}
