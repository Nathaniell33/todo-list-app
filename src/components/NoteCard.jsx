import React from "react";
import { Link } from "react-router-dom";

export default function NoteCard({ id, title, items, onDelete }) {
  const completedCount = items.filter(item => item.itemCompletionStatus).length;
  
  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200">
      <Link to={`/checklists/${id}`} className="block p-4">
        <h3 className="font-medium text-gray-800 mb-2 line-clamp-2">{title}</h3>
        {items.length > 0 && (
          <div className="flex items-center text-sm text-gray-500">
            <span className="mr-2">
              {completedCount}/{items.length} completed
            </span>
            <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-green-500" 
                style={{ width: `${(completedCount / items.length) * 100}%` }}
              ></div>
            </div>
          </div>
        )}
      </Link>
      <div className="px-4 py-2 border-t border-gray-100 flex justify-end">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(id);
          }}
          className="p-1 text-gray-400 hover:text-red-500 rounded-full"
          aria-label="Delete note"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}