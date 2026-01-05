import { useEffect, useState } from "react";
import API from "../services/api";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    placed: 0,
    notPlaced: 0,
  });

  useEffect(() => {
    API.get("/students").then((res) => {
      const total = res.data.length;
      const placed = res.data.filter((s) => s.placed).length;

      setStats({
        total,
        placed,
        notPlaced: total - placed,
      });
    });
  }, []);

  const chartData = {
    labels: ["Placed", "Not Placed"],
    datasets: [
      {
        data: [stats.placed, stats.notPlaced],
        backgroundColor: ["#22c55e", "#facc15"],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="p-8 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-8">
        📊 Placement Dashboard
      </h1>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-indigo-600 rounded-2xl p-6 shadow-lg">
          <p className="text-sm opacity-90">Total Students</p>
          <h2 className="text-3xl font-bold mt-2">{stats.total}</h2>
        </div>

        <div className="bg-green-600 rounded-2xl p-6 shadow-lg">
          <p className="text-sm opacity-90">Placed</p>
          <h2 className="text-3xl font-bold mt-2">{stats.placed}</h2>
        </div>

        <div className="bg-yellow-500 rounded-2xl p-6 shadow-lg">
          <p className="text-sm opacity-90">Not Placed</p>
          <h2 className="text-3xl font-bold mt-2">
            {stats.notPlaced}
          </h2>
        </div>
      </div>

      {/* SMALL PIE CHART */}
      <div className="bg-white rounded-2xl shadow-xl p-6 w-80">
        <h2 className="text-gray-700 font-semibold mb-4">
          Placement Distribution
        </h2>
        <Pie data={chartData} />
      </div>
    </div>
  );
}
