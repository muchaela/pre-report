"use client";

import { useState } from "react";

export default function Home() {
  const [urls, setUrls] = useState("");
  const [week, setWeek] = useState("");
  const [postsCount, setPostsCount] = useState("");
  const [reach, setReach] = useState("");
  const [interactions, setInteractions] = useState("");
  const [cpm, setCpm] = useState("");
  const [cpe, setCpe] = useState("");

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-8">
          PRE Weekly Report Generator
        </h1>

        <div className="mb-6">
          <label className="block font-semibold mb-2">Týden</label>
          <input
            type="text"
            placeholder="např. 12.1. – 18.1."
            className="w-full border p-3 rounded"
            value={week}
            onChange={(e) => setWeek(e.target.value)}
          />
        </div>

        <div className="mb-6">
          <label className="block font-semibold mb-2">
            URL postů (každý na nový řádek)
          </label>
          <textarea
            rows={6}
            className="w-full border p-3 rounded"
            value={urls}
            onChange={(e) => setUrls(e.target.value)}
          />
        </div>

        <h2 className="text-xl font-bold mt-10 mb-4">Souhrn</h2>

        <div className="grid grid-cols-2 gap-4">
          <input
            placeholder="Počet postů"
            className="border p-3 rounded"
            value={postsCount}
            onChange={(e) => setPostsCount(e.target.value)}
          />
          <input
            placeholder="Zásah"
            className="border p-3 rounded"
            value={reach}
            onChange={(e) => setReach(e.target.value)}
          />
          <input
            placeholder="Interakce"
            className="border p-3 rounded"
            value={interactions}
            onChange={(e) => setInteractions(e.target.value)}
          />
          <input
            placeholder="CPM"
            className="border p-3 rounded"
            value={cpm}
            onChange={(e) => setCpm(e.target.value)}
          />
          <input
            placeholder="CPE"
            className="border p-3 rounded"
            value={cpe}
            onChange={(e) => setCpe(e.target.value)}
          />
        </div>

        <button className="mt-8 bg-black text-white px-6 py-3 rounded">
          Generate Report
        </button>
      </div>
    </main>
  );
}
