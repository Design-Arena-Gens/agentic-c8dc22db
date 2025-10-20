"use client";

import { useState } from "react";
import { FiCalendar, FiPrinter, FiUser } from "react-icons/fi";

const Header = () => {
  const [dateRange, setDateRange] = useState({
    from: "2025-01-01",
    to: "2025-12-31",
  });

  return (
    <header className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">Sales Performance Dashboard</h1>
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <FiCalendar />
          <input
            type="date"
            value={dateRange.from}
            onChange={(e) =>
              setDateRange({ ...dateRange, from: e.target.value })
            }
            className="bg-gray-700 text-white rounded-md p-1"
          />
          <span>-</span>
          <input
            type="date"
            value={dateRange.to}
            onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
            className="bg-gray-700 text-white rounded-md p-1"
          />
        </div>
        <button className="p-2 bg-gray-700 rounded-md hover:bg-gray-600">
          <FiUser />
        </button>
        <button
          onClick={() => window.print()}
          className="p-2 bg-gray-700 rounded-md hover:bg-gray-600"
        >
          <FiPrinter />
        </button>
      </div>
    </header>
  );
};

export default Header;
