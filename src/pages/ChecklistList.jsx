import React, { useEffect, useState } from "react";
import api from "../api/axios";
import NoteCard from "../components/NoteCard";

export default function ChecklistList() {
  const [checklists, setChecklists] = useState([]);
  const [newNoteTitle, setNewNoteTitle] = useState("");
  const [isCreating, setIsCreating] = useState(false);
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

  const createChecklist = async () => {
    if (!newNoteTitle.trim()) return;
    try {
      setIsLoading(true);
      await api.post("/checklist", { name: newNoteTitle });
      setNewNoteTitle("");
      setIsCreating(false);
      await fetchData();
    } catch (error) {
      console.error("Failed to create checklist:", error);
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
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Keep Notes</h1>
          <p className="text-gray-500">Your personal task organizer</p>
        </header>

        {/* Create New Note */}
        <div className="mb-8">
          {isCreating ? (
            <div className="bg-white rounded-lg shadow-md border border-gray-200 p-4 mb-4">
              <input
                autoFocus
                value={newNoteTitle}
                onChange={(e) => setNewNoteTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") createChecklist();
                  if (e.key === "Escape") {
                    setIsCreating(false);
                    setNewNoteTitle("");
                  }
                }}
                placeholder="Title"
                className="w-full p-2 mb-2 border-b border-gray-200 focus:border-blue-500 focus:outline-none"
              />
              <div className="flex justify-end space-x-2">
                <button
                  onClick={() => {
                    setIsCreating(false);
                    setNewNoteTitle("");
                  }}
                  className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded"
                >
                  Cancel
                </button>
                <button
                  onClick={createChecklist}
                  disabled={!newNoteTitle.trim()}
                  className="px-4 py-2 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
                >
                  Create
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setIsCreating(true)}
              className="flex items-center px-4 py-3 bg-white text-gray-700 rounded-lg shadow-sm hover:shadow-md border border-gray-200 transition-all"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5 mr-2" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Take a note...
            </button>
          )}
        </div>

        {/* Notes Grid */}
        {isLoading ? (
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {checklists.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-500">No notes yet. Create your first one!</p>
              </div>
            ) : (
              checklists.map((checklist) => (
                <NoteCard
                  key={checklist.id}
                  id={checklist.id}
                  title={checklist.name}
                  items={checklist.items || []}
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