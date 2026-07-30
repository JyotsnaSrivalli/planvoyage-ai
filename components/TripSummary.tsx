import { TripSummary as Summary } from "@/types/trip";

interface Props {
  summary: Summary;
}

export default function TripSummary({ summary }: Props) {
  return (
    <div className="bg-slate-50 rounded-2xl shadow-xl border border-gray-200 p-6">

      <h2 className="text-3xl font-bold mb-5">
        🌍 {summary.destination}
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <div className="border rounded-lg p-4">
          <p className="text-gray-500">Duration</p>
          <h3 className="font-semibold">{summary.duration}</h3>
        </div>

        <div className="border rounded-lg p-4">
          <p className="text-gray-500">Budget</p>
          <h3 className="font-semibold">{summary.budget}</h3>
        </div>

        <div className="border rounded-lg p-4">
          <p className="text-gray-500">Best Season</p>
          <h3 className="font-semibold">{summary.bestSeason}</h3>
        </div>

        <div className="border rounded-lg p-4">
          <p className="text-gray-500">Estimated Cost</p>
          <h3 className="font-semibold">{summary.estimatedCost}</h3>
        </div>

      </div>

    </div>
  );
}