"use client";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-4xl font-bold mb-8">🏫 School Management</h1>
      <div className="space-x-6">
        <Link
          href="/addSchool"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
        >
          ➕ Add School
        </Link>
        <Link
          href="/showSchools"
          className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700"
        >
          📋 Show Schools
        </Link>
      </div>
    </div>
  );
}
