import React from "react";
import useAuth from "../context/useAuth";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const person = user ?? { name: "Selva", email: "selva@example.com" };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Profile</h2>
        <button onClick={() => navigate(-1)} className="text-sm text-slate-500">Back</button>
      </div>

      <div className="mt-6 bg-white dark:bg-gray-900 border dark:border-gray-700 rounded p-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-2xl">
            {person.name?.[0]?.toUpperCase() ?? "S"}
          </div>
          <div>
            <div className="font-semibold text-lg">{person.name}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">{person.email}</div>
          </div>
        </div>

        {/* Add editable fields / actions here */}
        <div className="mt-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Edit profile details or change password here.
          </p>
        </div>
      </div>
    </div>
  );
}
