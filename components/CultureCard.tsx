import { CultureGuide } from "@/types/trip";

interface Props {
  guide: CultureGuide;
}

export default function CultureCard({ guide }: Props) {
  return (
    <div className="bg-slate-50 rounded-2xl shadow-xl border border-gray-200 p-6 mt-6">
      <h2 className="text-2xl font-bold mb-6">
        🌏 Local Culture Guide
      </h2>

      <div className="space-y-5">

        <div>
          <h3 className="font-semibold text-lg">🙏 Etiquette</h3>
          <ul className="list-disc ml-6">
            {guide.etiquette.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-lg">💰 Tipping</h3>
          <p>{guide.tipping}</p>
        </div>

        <div>
          <h3 className="font-semibold text-lg">🚨 Emergency Number</h3>
          <p>{guide.emergency}</p>
        </div>

        <div>
          <h3 className="font-semibold text-lg">🚇 Transport Tips</h3>
          <p>{guide.transport}</p>
        </div>

        <div>
          <h3 className="font-semibold text-lg">🗣 Useful Local Phrases</h3>

          <ul className="list-disc ml-6">
            {guide.phrases.map((phrase, index) => (
              <li key={index}>{phrase}</li>
            ))}
          </ul>

        </div>

      </div>
    </div>
  );
}