import { PackingChecklist } from "@/types/trip";

interface Props {
  packing: PackingChecklist;
}

export default function PackingCard({ packing }: Props) {
  const sections = [
    { title: "👕 Clothing", items: packing.clothing },
    { title: "📱 Electronics", items: packing.electronics },
    { title: "💊 Medicines", items: packing.medicines },
    { title: "📄 Documents", items: packing.documents },
    { title: "💳 Money", items: packing.money },
    { title: "🎒 Optional", items: packing.optional },
  ];

  return (
    <div className="bg-slate-50 rounded-xl shadow-md p-6 mt-6">
      <h2 className="text-2xl font-bold mb-6">
        🎒 AI Packing Checklist
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {sections.map((section) => (
          <div
            key={section.title}
            className="border rounded-lg p-4 bg-gray-50"
          >
            <h3 className="font-semibold text-lg mb-3">
              {section.title}
            </h3>

            <ul className="list-disc ml-5 space-y-1">
              {section.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}