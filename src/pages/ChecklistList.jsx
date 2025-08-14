import React, { useEffect, useState } from "react";
import api from "../api/axios";
import ChecklistCard from "../components/ChecklistCard";

export default function ChecklistList() {
  const [checklists, setChecklists] = useState([]);
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = async () => {
    try {
      const res = await api.get("/checklist");
      setChecklists(res.data.data);
    } catch (error) {
      console.error("Failed to fetch checklists:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const addChecklist = async () => {
    if (!name.trim()) return;
    try {
      setIsLoading(true);
      await api.post("/checklist", { name });
      setName("");
      await fetchData();
    } catch (error) {
      console.error("Failed to add checklist:", error);
    }
  };

  const deleteChecklist = async (id) => {
    try {
      setIsLoading(true);
      await api.delete(`/checklist/${id}`);
      await fetchData();
    } catch (error) {
      console.error("Failed to delete checklist:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">My Checklists</h1>
          <p className="mt-2 text-lg text-gray-600">Organize your tasks efficiently</p>
        </div>
        
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex items-center space-x-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addChecklist()}
              placeholder="Create a new checklist"
              className="flex-1 border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              disabled={isLoading}
            />
            <button
              onClick={addChecklist}
              disabled={isLoading || !name.trim()}
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-400 transition"
            >
              {isLoading ? "Adding..." : "Add"}
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
          </div>
        ) : (
          <div className="space-y-4">
            {checklists.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl shadow">
                <p className="text-gray-500">No checklists yet. Create your first one!</p>
              </div>
            ) : (
              checklists.map((c) => (
                <ChecklistCard
                  key={c.id}
                  id={c.id}
                  name={c.name}
                  onDelete={deleteChecklist}
                />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}