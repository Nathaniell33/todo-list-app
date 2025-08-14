import React from "react";

export default function ChecklistItem({
  id,
  name,
  status,
  onToggle,
  onDelete
}) {
  return (
    <li className="flex items-center justify-between p-3 bg-white rounded-lg shadow hover:shadow-md transition-shadow">
      <div className="flex items-center space-x-3 flex-1">
        <button
          onClick={() => onToggle(id)}
          className={`w-5 h-5 rounded-full border-2 flex-shrink-0 transition-colors ${
            status
              ? "bg-green-500 border-green-500"
              : "border-gray-300 hover:border-gray-400"
          }`}
          aria-label={status ? "Mark as incomplete" : "Mark as complete"}
        >
          {status && (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-3 w-3 text-white mx-auto"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </button>
        <span
          className={`flex-1 ${status ? "line-through text-gray-400" : "text-gray-700"}`}
        >
          {name}
        </span>
      </div>
      <div className="flex space-x-2">
        <button
          onClick={() => onDelete(id)}
          className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-full"
          aria-label="Delete item"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </li>
  );
}