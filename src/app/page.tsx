import CombinedHotelsDisplay from "./CombinedHotelsDisplay";

export default function Home() {
  return (
    <div className="p-8 pb-20 sm:p-20">
      <div>
        <p className="text-3xl font-semibold mb-8 text-black/80">
          Explore <span className="text-red-600/80">all destinations</span>
          <p className="text-xl text-gray-400 mt-1">
            We have got all you need for your next travel at one place
          </p>
        </p>
        <CombinedHotelsDisplay />
      </div>
    </div>
  );
}
