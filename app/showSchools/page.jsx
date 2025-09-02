"use client";

import { useEffect, useState } from "react";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSchools() {
      try {
        const res = await fetch("/api/schools");
        const data = await res.json();

        // Ensure data is always an array
        setSchools(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to fetch schools:", error);
        setSchools([]);
      } finally {
        setLoading(false);
      }
    }

    fetchSchools();
  }, []);

  if (loading) return <p>Loading schools...</p>;

  return (
    <div>
      <h1>Schools</h1>
      {schools.length > 0 ? (
        schools.map((school, index) => (
          <div key={index} className="school-card">
            <h2>{school.name}</h2>
            <p>{school.address}</p>
          </div>
        ))
      ) : (
        <p>No schools found</p>
      )}
    </div>
  );
}
