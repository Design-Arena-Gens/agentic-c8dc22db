import { FiTrendingUp, FiTarget, FiDollarSign } from "react-icons/fi";

const kpiData = [
  {
    title: "Total Sales",
    value: "$1,250,000",
    icon: <FiDollarSign className="text-green-500" />,
    trend: "+15%",
    trendColor: "text-green-500",
  },
  {
    title: "Conversion Rate",
    value: "45.7%",
    icon: <FiTarget className="text-blue-500" />,
    trend: "+2.3%",
    trendColor: "text-green-500",
  },
  {
    title: "Average Deal Size",
    value: "$8,950",
    icon: <FiTrendingUp className="text-yellow-500" />,
    trend: "-0.5%",
    trendColor: "text-red-500",
  },
];

const KpiCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      {kpiData.map((kpi, index) => (
        <div key={index} className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">{kpi.title}</p>
              <p className="text-2xl font-bold">{kpi.value}</p>
            </div>
            <div className="text-4xl">{kpi.icon}</div>
          </div>
          <p className={`mt-2 ${kpi.trendColor}`}>{kpi.trend} vs last month</p>
        </div>
      ))}
    </div>
  );
};

export default KpiCards;
