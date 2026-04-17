export default function Filters({ setFilter }) {
  return (
    <input
      type="date"
      onChange={(e) => setFilter(e.target.value)}
      className="border p-2"
    />
  );
}