export default function Card({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-gray-600">{title}</h2>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}
