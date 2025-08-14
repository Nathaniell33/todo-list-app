import React, { useEffect, useState, useCallback, useMemo } from "react";
import api from "../api/axios";
import { useParams, Link } from "react-router-dom";
import { FiCheck, FiTrash2, FiArrowLeft } from "react-icons/fi";
import ColorPicker from "../components/ColorPicker";

export default function ChecklistDetail() {
  const { id } = useParams();
  const [note, setNote] = useState({ name: "", items: [], color: "#FFFFFF" });
  const [newItemText, setNewItemText] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [itemOperations, setItemOperations] = useState(new Set()); // Track individual item operations

  // Memoize completed and pending items to avoid recalculation
  const { completedItems, pendingItems } = useMemo(() => {
    const completed = note.items.filter(item => item.itemCompletionStatus);
    const pending = note.items.filter(item => !item.itemCompletionStatus);
    return { completedItems: completed, pendingItems: pending };
  }, [note.items]);

  const fetchNote = useCallback(async () => {
    try {
      setIsLoading(true);
      const [noteRes, itemsRes] = await Promise.all([
        api.get(`/checklist/${id}`),
        api.get(`/checklist/${id}/item`)
      ]);
      setNote({
        ...noteRes.data.data,
        items: itemsRes.data.data,
        color: noteRes.data.data.color || "#FFFFFF"
      });
    } catch (error) {
      console.error("Failed to fetch note:", error);
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  // Debounced title update to reduce API calls
  const updateNoteTitle = useCallback(
    debounce(async (title) => {
      try {
        await api.patch(`/checklist/${id}`, { name: title });
      } catch (error) {
        console.error("Failed to update note title:", error);
        // Revert title on error
        await fetchNote();
      }
    }, 500),
    [id, fetchNote]
  );

  const handleTitleChange = useCallback((e) => {
    const newTitle = e.target.value;
    setNote(prev => ({ ...prev, name: newTitle }));
    updateNoteTitle(newTitle);
  }, [updateNoteTitle]);

  const updateNoteColor = useCallback(async (color) => {
    // Optimistic update
    setNote(prev => ({ ...prev, color }));
    try {
      await api.patch(`/checklist/${id}`, { color });
    } catch (error) {
      console.error("Failed to update note color:", error);
      // Revert on error
      await fetchNote();
    }
  }, [id, fetchNote]);

  const addItem = useCallback(async () => {
    if (!newItemText.trim()) return;
    
    const tempId = `temp-${Date.now()}`;
    const newItem = {
      id: tempId,
      name: newItemText.trim(),
      itemCompletionStatus: false,
      isTemporary: true
    };
    
    // Optimistic update
    setNote(prev => ({ 
      ...prev, 
      items: [...prev.items, newItem] 
    }));
    setNewItemText("");
    
    try {
      const response = await api.post(`/checklist/${id}/item`, { itemName: newItemText.trim() });
      // Replace temporary item with real item
      setNote(prev => ({
        ...prev,
        items: prev.items.map(item => 
          item.id === tempId ? { ...response.data.data, isTemporary: false } : item
        )
      }));
    } catch (error) {
      console.error("Failed to add item:", error);
      // Remove temporary item on error
      setNote(prev => ({
        ...prev,
        items: prev.items.filter(item => item.id !== tempId)
      }));
    }
  }, [newItemText, id]);

  const toggleItem = useCallback(async (itemId) => {
    if (itemOperations.has(itemId)) return; // Prevent double-clicks
    
    setItemOperations(prev => new Set([...prev, itemId]));
    
    // Optimistic update
    setNote(prev => ({
      ...prev,
      items: prev.items.map(item =>
        item.id === itemId 
          ? { ...item, itemCompletionStatus: !item.itemCompletionStatus }
          : item
      )
    }));

    try {
      await api.put(`/checklist/${id}/item/${itemId}`);
    } catch (error) {
      console.error("Failed to toggle item:", error);
      // Revert optimistic update
      setNote(prev => ({
        ...prev,
        items: prev.items.map(item =>
          item.id === itemId 
            ? { ...item, itemCompletionStatus: !item.itemCompletionStatus }
            : item
        )
      }));
    } finally {
      setItemOperations(prev => {
        const newSet = new Set(prev);
        newSet.delete(itemId);
        return newSet;
      });
    }
  }, [id, itemOperations]);

  const deleteItem = useCallback(async (itemId) => {
    if (itemOperations.has(itemId)) return;
    
    setItemOperations(prev => new Set([...prev, itemId]));
    
    // Store item for potential rollback
    const itemToDelete = note.items.find(item => item.id === itemId);
    
    // Optimistic update
    setNote(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== itemId)
    }));

    try {
      await api.delete(`/checklist/${id}/item/${itemId}`);
    } catch (error) {
      console.error("Failed to delete item:", error);
      // Restore item on error
      setNote(prev => ({
        ...prev,
        items: [...prev.items, itemToDelete].sort((a, b) => a.id - b.id)
      }));
    } finally {
      setItemOperations(prev => {
        const newSet = new Set(prev);
        newSet.delete(itemId);
        return newSet;
      });
    }
  }, [id, note.items, itemOperations]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      addItem();
    }
  }, [addItem]);

  useEffect(() => {
    fetchNote();
  }, [fetchNote]);

  // Render checklist items with better organization
  const renderItems = useCallback(() => {
    const allItems = [...pendingItems, ...completedItems];
    
    return allItems.map((item) => {
      const isOperating = itemOperations.has(item.id);
      
      return (
        <div key={item.id} className="flex items-center group py-2">
          <button
            onClick={() => toggleItem(item.id)}
            disabled={isOperating || item.isTemporary}
            className={`w-5 h-5 rounded-full border-2 mr-3 flex-shrink-0 transition-all ${
              item.itemCompletionStatus
                ? "bg-green-500 border-green-500"
                : "border-gray-400 hover:border-gray-600"
            } ${isOperating ? "opacity-50" : ""}`}
          >
            {item.itemCompletionStatus && (
              <FiCheck className="text-white text-xs mx-auto" />
            )}
          </button>
          <span
            className={`flex-1 transition-all ${
              item.itemCompletionStatus 
                ? "line-through text-gray-500" 
                : "text-gray-700"
            } ${item.isTemporary ? "opacity-60 italic" : ""}`}
          >
            {item.name}
          </span>
          {!item.isTemporary && (
            <button
              onClick={() => deleteItem(item.id)}
              disabled={isOperating}
              className={`ml-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all ${
                isOperating ? "opacity-50" : ""
              }`}
            >
              <FiTrash2 />
            </button>
          )}
        </div>
      );
    });
  }, [pendingItems, completedItems, itemOperations, toggleItem, deleteItem]);

  if (isLoading && note.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          <Link
            to="/checklists"
            className="flex items-center text-gray-600 hover:text-gray-800 mb-4"
          >
            <FiArrowLeft className="mr-2" />
            Back to notes
          </Link>
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <Link
          to="/checklists"
          className="flex items-center text-gray-600 hover:text-gray-800 mb-4"
        >
          <FiArrowLeft className="mr-2" />
          Back to notes
        </Link>

        <div 
          className="rounded-lg shadow-md p-6 mb-6 transition-colors"
          style={{ backgroundColor: note.color }}
        >
          <input
            value={note.name}
            onChange={handleTitleChange}
            className="w-full text-xl font-medium bg-transparent mb-4 focus:outline-none placeholder-gray-500"
            placeholder="Title"
          />

          <ColorPicker 
            selected={note.color} 
            onChange={updateNoteColor} 
          />

          {/* Progress indicator */}
          {note.items.length > 0 && (
            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Progress</span>
                <span>{completedItems.length} of {note.items.length} completed</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all duration-300"
                  style={{ 
                    width: `${note.items.length > 0 ? (completedItems.length / note.items.length) * 100 : 0}%` 
                  }}
                ></div>
              </div>
            </div>
          )}

          <div className="my-4 max-h-96 overflow-y-auto">
            {renderItems()}
          </div>

          <div className="flex items-center mt-4">
            <input
              value={newItemText}
              onChange={(e) => setNewItemText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Add an item"
              className="flex-1 bg-transparent border-b border-gray-300 focus:border-blue-500 py-2 focus:outline-none transition-colors"
            />
            <button
              onClick={addItem}
              disabled={!newItemText.trim()}
              className="ml-2 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 transition-all"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Utility function for debouncing
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}