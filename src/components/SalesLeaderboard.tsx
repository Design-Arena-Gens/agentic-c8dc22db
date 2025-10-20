"use client";

import { useState } from "react";
import { FiArrowUp, FiArrowDown } from "react-icons/fi";

const data = [
  { rank: 1, name: "John Doe", sales: 250000, deals: 25 },
  { rank: 2, name: "Jane Smith", sales: 220000, deals: 22 },
  { rank: 3, name: "Peter Jones", sales: 190000, deals: 20 },
  { rank: 4, name: "Mary Johnson", sales: 180000, deals: 18 },
  { rank: 5, name: "David Williams", sales: 170000, deals: 17 },
];

type SortConfig = {
  key: keyof (typeof data)[0];
  direction: "ascending" | "descending";
} | null;

const SalesLeaderboard = () => {
  const [sortConfig, setSortConfig] = useState<SortConfig>(null);

  const sortedData = [...data].sort((a, b) => {
    if (sortConfig !== null) {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === "ascending" ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === "ascending" ? 1 : -1;
      }
    }
    return 0;
  });

  const requestSort = (key: keyof (typeof data)[0]) => {
    let direction: "ascending" | "descending" = "ascending";
    if (
      sortConfig &&
      sortConfig.key === key &&
      sortConfig.direction === "ascending"
    ) {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key: keyof (typeof data)[0]) => {
    if (!sortConfig || sortConfig.key !== key) {
      return null;
    }
    return sortConfig.direction === "ascending" ? (
      <FiArrowUp />
    ) : (
      <FiArrowDown />
    );
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Sales Leaderboard</h2>
      <table className="w-full">
        <thead>
          <tr>
            <th
              className="cursor-pointer"
              onClick={() => requestSort("rank")}
            >
              Rank {getSortIcon("rank")}
            </th>
            <th
              className="cursor-pointer"
              onClick={() => requestSort("name")}
            >
              Name {getSortIcon("name")}
            </th>
            <th
              className="cursor-pointer"
              onClick={() => requestSort("sales")}
            >
              Sales {getSortIcon("sales")}
            </th>
            <th
              className="cursor-pointer"
              onClick={() => requestSort("deals")}
            >
              Deals {getSortIcon("deals")}
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedData.map((row) => (
            <tr key={row.rank}>
              <td className="text-center">{row.rank}</td>
              <td>{row.name}</td>
              <td className="text-right">${row.sales.toLocaleString()}</td>
              <td className="text-center">{row.deals}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SalesLeaderboard;
