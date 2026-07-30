import { DayPlan } from "@/types/trip";

interface Props {
  day: DayPlan;
}

export default function DayCard({ day }: Props) {
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    day.googleMaps
  )}`;

  return (
    <div className="bg-slate-50 rounded-2xl shadow-xl border border-gray-200 p-6 mt-6">

      <h2 className="text-2xl font-bold mb-5">
        📅 Day {day.day}
      </h2>

      <div className="space-y-4">

        <div>
          <h3 className="font-bold">🌅 Morning</h3>
          <p>{day.morning}</p>
        </div>

        <div>
          <h3 className="font-bold">☀ Afternoon</h3>
          <p>{day.afternoon}</p>
        </div>

        <div>
          <h3 className="font-bold">🌙 Evening</h3>
          <p>{day.evening}</p>
        </div>

        <div>
          <h3 className="font-bold">🍜 Restaurant</h3>
          <p>{day.restaurant}</p>
        </div>

        <a
          href={mapsLink}
          target="_blank"
          className="inline-block mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          📍 Open in Google Maps
        </a>

        <div className="bg-blue-50 rounded-lg p-4">

          <h3 className="font-bold">
            ☔ Rainy Day Backup
          </h3>

          <p>{day.rainyBackup}</p>

        </div>

      </div>

    </div>
  );
}