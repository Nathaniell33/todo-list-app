import React from "react";

const colors = [
  "#FFFFFF", "#F28B82", "#FBBC04", "#FFF475", 
  "#CCFF90", "#A7FFEB", "#CBF0F8", "#D7AEFB", 
  "#FDCFE8", "#E6C9A8", "#E8EAED"
];

export default function ColorPicker({ selected, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 p-2">
      {colors.map((color) => (
        <button
          key={color}
          onClick={() => onChange(color)}
          className={`w-6 h-6 rounded-full border ${selected === color ? 'border-gray-700' : 'border-transparent'}`}
          style={{ backgroundColor: color }}
          aria-label={`Select color ${color}`}
        />
      ))}
    </div>
  );
}