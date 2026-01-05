import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-slate-900 text-white min-h-screen px-6 py-8">
      <h1 className="text-2xl font-bold mb-10">
        🎓 Placement Admin
      </h1>

      <nav className="space-y-4 text-sm">
        <Link to="/" className="block hover:text-indigo-400">
          📊 Dashboard
        </Link>
        <Link to="/students" className="block hover:text-indigo-400">
          👨‍🎓 Students
        </Link>
      </nav>
    </div>
  );
}
