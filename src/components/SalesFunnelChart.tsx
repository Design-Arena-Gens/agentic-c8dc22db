"use client";

import {
  ResponsiveContainer,
  FunnelChart,
  Funnel,
  Tooltip,
  LabelList,
} from "recharts";

const data = [
  { value: 100, name: "Leads", fill: "#8884d8" },
  { value: 80, name: "Contacts", fill: "#83a6ed" },
  { value: 50, name: "Opportunities", fill: "#8dd1e1" },
  { value: 40, name: "Proposals", fill: "#82ca9d" },
  { value: 30, name: "Won", fill: "#a4de6c" },
];

const SalesFunnelChart = () => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Sales Funnel</h2>
      <ResponsiveContainer width="100%" height={300}>
        <FunnelChart>
          <Tooltip />
          <Funnel dataKey="value" data={data} isAnimationActive>
            <LabelList
              position="right"
              fill="#000"
              stroke="none"
              dataKey="name"
            />
          </Funnel>
        </FunnelChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesFunnelChart;
