"use client";
import { useEffect, useState } from "react";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    fetch("/api/schools")
      .then((res) => res.json())
      .then((data) => setSchools(data));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">All Schools</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {schools.map((school) => (
          <div
            key={school.id}
            className="border p-4 rounded-lg shadow hover:shadow-lg transition"
          >
            <img
              src={`/images/${school.image || "default.jpg"}`}
              alt={school.name}
              className="w-full h-40 object-cover rounded mb-4"
            />
            <h2 className="text-xl font-semibold">{school.name}</h2>
            <p className="text-gray-600">{school.address}</p>
            <p className="text-gray-600">
              {school.city}, {school.state}
            </p>
            <p className="text-gray-600">📞 {school.contact}</p>
            <p className="text-gray-600">✉️ {school.email_id}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
