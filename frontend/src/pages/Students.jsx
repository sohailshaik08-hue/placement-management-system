import { useEffect, useState } from "react";
import API from "../services/api";

export default function Students() {
  const [students, setStudents] = useState([]);

  // add student
  const [name, setName] = useState("");
  const [branch, setBranch] = useState("");
  const [cgpa, setCgpa] = useState("");
  const [placed, setPlaced] = useState(false);

  // edit student
  const [editStudent, setEditStudent] = useState(null);

  const loadStudents = () => {
    API.get("/students").then((res) => setStudents(res.data));
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // ADD
  const addStudent = async () => {
    if (!name || !branch || !cgpa) return alert("Fill all fields");

    await API.post("/students", {
      name,
      branch,
      cgpa: Number(cgpa),
      placed,
    });

    setName("");
    setBranch("");
    setCgpa("");
    setPlaced(false);
    loadStudents();
  };

  // UPDATE
  const updateStudent = async () => {
    await API.put(`/students/${editStudent._id}`, editStudent);
    setEditStudent(null);
    loadStudents();
  };

  // DELETE
  const deleteStudent = async (id) => {
    await API.delete(`/students/${id}`);
    loadStudents();
  };

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-6">
        👨‍🎓 Students Management
      </h1>

      {/* ADD STUDENT */}
      <div className="bg-white rounded-xl p-6 mb-8 text-gray-800 shadow">
        <h2 className="text-xl font-semibold mb-4">➕ Add Student</h2>

        <div className="grid md:grid-cols-4 gap-4">
          <input
            className="border p-2 rounded"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="border p-2 rounded"
            placeholder="Branch"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
          />
          <input
            className="border p-2 rounded"
            placeholder="CGPA"
            value={cgpa}
            onChange={(e) => setCgpa(e.target.value)}
          />
          <button
            onClick={() => setPlaced(!placed)}
            className={`rounded font-semibold ${
              placed ? "bg-green-500 text-white" : "bg-yellow-400"
            }`}
          >
            {placed ? "Placed" : "Not Placed"}
          </button>
        </div>

        <button
          onClick={addStudent}
          className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
        >
          Add Student
        </button>
      </div>

      {/* STUDENTS TABLE */}
      <div className="bg-white rounded-xl shadow text-gray-800 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Branch</th>
              <th className="p-4 text-left">CGPA</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s._id} className="border-t">
                <td className="p-4">{s.name}</td>
                <td className="p-4">{s.branch}</td>
                <td className="p-4">{s.cgpa}</td>
                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      s.placed
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {s.placed ? "Placed" : "Not Placed"}
                  </span>
                </td>
                <td className="p-4 space-x-3">
                  <button
                    onClick={() => setEditStudent({ ...s })}
                    className="text-indigo-600 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteStudent(s._id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* EDIT MODAL */}
      {editStudent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-96 text-gray-800 shadow-xl">
            <h2 className="text-xl font-bold mb-4">✏️ Edit Student</h2>

            <input
              className="border p-2 rounded w-full mb-3"
              value={editStudent.name}
              onChange={(e) =>
                setEditStudent({ ...editStudent, name: e.target.value })
              }
            />
            <input
              className="border p-2 rounded w-full mb-3"
              value={editStudent.branch}
              onChange={(e) =>
                setEditStudent({ ...editStudent, branch: e.target.value })
              }
            />
            <input
              className="border p-2 rounded w-full mb-3"
              value={editStudent.cgpa}
              onChange={(e) =>
                setEditStudent({ ...editStudent, cgpa: e.target.value })
              }
            />

            <button
              onClick={() =>
                setEditStudent({
                  ...editStudent,
                  placed: !editStudent.placed,
                })
              }
              className={`mb-4 w-full py-2 rounded font-semibold ${
                editStudent.placed
                  ? "bg-green-500 text-white"
                  : "bg-yellow-400"
              }`}
            >
              {editStudent.placed ? "Placed" : "Not Placed"}
            </button>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setEditStudent(null)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                onClick={updateStudent}
                className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
