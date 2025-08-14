import React from "react";
import { Link } from "react-router-dom";

export default function AuthForm({
  title,
  fields,
  onSubmit,
  buttonText,
  linkText,
  linkPath,
  linkLabel
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <form
        onSubmit={onSubmit}
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md"
      >
        <h2 className="text-3xl font-bold mb-8 text-center text-indigo-600">
          {title}
        </h2>
        
        {fields.map((field) => (
          <div key={field.name} className="mb-4">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              {field.label}
            </label>
            <input
              type={field.type}
              value={field.value}
              onChange={field.onChange}
              placeholder={field.placeholder}
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500"
              required
            />
          </div>
        ))}
        
        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium transition duration-200 mt-2"
        >
          {buttonText}
        </button>
        
        <p className="mt-6 text-center text-sm text-gray-500">
          {linkText}{" "}
          <Link to={linkPath} className="text-indigo-600 hover:underline font-medium">
            {linkLabel}
          </Link>
        </p>
      </form>
    </div>
  );
}