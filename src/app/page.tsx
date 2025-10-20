import Header from "@/components/Header";
import KpiCards from "@/components/KpiCards";
import SalesFunnelChart from "@/components/SalesFunnelChart";
import GeoMap from "@/components/GeoMap";
import SalesTrendChart from "@/components/SalesTrendChart";
import SalesLeaderboard from "@/components/SalesLeaderboard";

export default function Home() {
  return (
    <main className="bg-gray-100 min-h-screen">
      <Header />
      <KpiCards />
      <div className="p-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SalesFunnelChart />
        <GeoMap />
      </div>
      <div className="p-4">
        <SalesTrendChart />
      </div>
      <div className="p-4">
        <SalesLeaderboard />
      </div>
    </main>
  );
}
