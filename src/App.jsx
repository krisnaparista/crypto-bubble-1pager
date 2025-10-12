import BeeHive from "./components/BeeHive";

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-6">Top 10 Crypto Bee Hive</h1>
        <BeeHive size={25} />
      </div>
    </div>
  );
}
