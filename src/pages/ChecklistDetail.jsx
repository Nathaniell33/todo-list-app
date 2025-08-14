import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { useParams, Link } from "react-router-dom";
import ChecklistItem from "../components/ChecklistItem";

export default function ChecklistDetail() {
  const { id } = useParams();
  const [items, setItems] = useState([]);
  const [itemName, setItemName] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const fetchItems = async () => {
    try {
      setIsLoading(true);
      const res = await api.get(`/checklist/${id}/item`);
      setItems(res.data.data);
    } catch (error) {
      console.error("Failed to fetch items:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const addItem = async () => {
    if (!itemName.trim()) return;
    try {
      setIsLoading(true);
      await api.post(`/checklist/${id}/item`, { itemName });
      setItemName("");
      await fetchItems();
    } catch (error) {
      console.error("Failed to add item:", error);
    }
  };

  const deleteItem = async (itemId) => {
    try {
      setIsLoading(true);
      await api.delete(`/checklist/${id}/item/${itemId}`);
      await fetchItems();
    } catch (error) {
      console.error("Failed to delete item:", error);
    }
  };

  const toggleStatus = async (itemId) => {
    try {
      setIsLoading(true);
      await api.put(`/checklist/${id}/item/${itemId}`);
      await fetchItems();
    } catch (error) {
      console.error("Failed to toggle item status:", error);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Checklist Items</h1>
            <p className="mt-1 text-lg text-gray-600">Manage your tasks</p>
          </div>
          <Link
            to="/checklists"
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            ← Back
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex items-center space-x-2">
            <input
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addItem()}
              placeholder="Add a new item"
              className="flex-1 border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              disabled={isLoading}
            />
            <button
              onClick={addItem}
              disabled={isLoading || !itemName.trim()}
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
          <div className="space-y-3">
            {items.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl shadow">
                <p className="text-gray-500">No items yet. Add your first task!</p>
              </div>
            ) : (
              <ul className="space-y-3">
                {items.map((i) => (
                  <ChecklistItem
                    key={i.id}
                    id={i.id}
                    name={i.name}
                    status={i.itemCompletionStatus}
                    onToggle={toggleStatus}
                    onDelete={deleteItem}
                  />
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}