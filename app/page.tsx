"use client";

import { useEffect,useState } from "react";
import type { TripResponse } from "@/types/trip";
import TripSummary from "@/components/TripSummary";
import DayCard from "@/components/DayCard";
import CultureCard from "@/components/CultureCard";
import PackingCard from "@/components/PackingCard";
import { downloadTripPDF } from "@/lib/pdf";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Navbar from "@/components/NavBar";
import Hero from "@/components/Hero";

export default function Home() {
  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState("Budget");
  const [days, setDays] = useState(3);
  const [rainyDay, setRainyDay] = useState(false);

  const [trip, setTrip] = useState<TripResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<
  "itinerary" | "culture" | "packing"
>("itinerary");
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true);
  useEffect(() => {
  async function checkUser() {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      router.replace("/login");
      return;
    }

    setCheckingAuth(false);
  }

  checkUser();
}, [router]);
  async function generateTrip() {
    setLoading(true);
    setTrip(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          destination,
          budget,
          days,
          rainyDay,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Something went wrong");
      } else {
        setTrip(data);
        setActiveTab("itinerary");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to generate itinerary.");
    }

    setLoading(false);
  }
  
  async function saveTrip() {
  if (!trip) return;
  const {
  data: { user },
} = await supabase.auth.getUser();

if (!user) {
  alert("Please login first.");
  return;
}

  const { data, error } = await supabase
    .from("trips")
    .insert([
  {
    destination: trip.summary.destination,
    budget: trip.summary.budget,
    days: Number(days),
    trip_data: trip,
    user_id: user.id,
  },
])
    .select();

  console.log("DATA:", data);
  console.log("ERROR:", error);

  if (error) {
    alert(error.message);
    return;
  }

  alert("✅ Trip saved successfully!");
}
if (checkingAuth) {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <h1 className="text-2xl font-semibold">
        Loading...
      </h1>
    </main>
  );
}

  return (
    <>

    <Navbar />
    <main className="min-h-screen bg-sky-100 p-10">
      <div className="max-w-7xl mx-auto">
      <Hero />

        <div
  id="planner"
  className="grid grid-cols-1 lg:grid-cols-3 gap-8"
>

          {/* LEFT PANEL */}

          <div className="bg-blue-50 rounded-2xl shadow-xl p-6 h-fit border border-gray-200">

            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Plan Your Trip
            </h2>

            <div className="space-y-5">

              <input
                className="border rounded-lg p-3 w-full"
                placeholder="Destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />

              <select
                className="border rounded-lg p-3 w-full"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              >
                <option>Budget</option>
                <option>Medium</option>
                <option>Luxury</option>
              </select>

              <input
                type="number"
                className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder:text-gray-500 focus:border-blue-500 focus:outline-none"
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
              />

              <label className="flex items-center gap-2 text-gray-800 font-medium">
                <input
                  type="checkbox"
                  checked={rainyDay}
                  onChange={(e) => setRainyDay(e.target.checked)}
                />
                Rainy Day Backup
              </label>

              <button
                onClick={generateTrip}
                className="w-full py-3 rounded-xl font-semibold text-white
bg-gradient-to-r from-blue-600 to-cyan-500
hover:scale-105 transition-transform duration-200 shadow-lg"
              >
                {loading ? " Planning..." : "✨ Plan My Adventure"}
              </button>

            </div>
          </div>

          {/* RIGHT PANEL */}

          <div className="lg:col-span-2">

            {!trip && (
              <div className="bg-blue-50  rounded-2xl shadow-xl border border-gray-200 p-10 text-center">

                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                  Welcome to PlanVoyage
                </h2>

                <p className="text-lg text-gray-700">
                  Enter your destination and let AI create the perfect itinerary.
                </p>

              </div>
            )}

           {trip && (
  <div className="space-y-6">
    <div className="flex flex-wrap items-center gap-3 bg-white rounded-2xl shadow-xl border border-gray-200 p-3">

  <button
    onClick={() => setActiveTab("itinerary")}
    className={`px-4 py-2 rounded-lg font-medium transition ${
      activeTab === "itinerary"
        ? "bg-blue-600 text-white"
        : "bg-gray-100 hover:bg-gray-200"
    }`}
  >
     Itinerary
  </button>

  <button
    onClick={() => setActiveTab("culture")}
    className={`px-4 py-2 rounded-lg font-medium transition ${
      activeTab === "culture"
        ? "bg-blue-600 text-white"
        : "bg-gray-100 hover:bg-gray-200"
    }`}
  >
     Culture
  </button>

  <button
    onClick={() => setActiveTab("packing")}
    className={`px-4 py-2 rounded-lg font-medium transition ${
      activeTab === "packing"
        ? "bg-blue-600 text-white"
        : "bg-gray-100 hover:bg-gray-200"
    }`}
  >
     Packing
  </button>
  <div className="flex flex-col sm:flex-row sm:justify-end gap-3 w-full sm:w-auto">

  <button
    onClick={saveTrip}
    className="w-full sm:w-auto bg-pink-600 hover:bg-pink-700 text-white px-5 py-2 rounded-xl font-semibold shadow-lg transition"
  >
     Save Trip
  </button>

  <button
    onClick={() => downloadTripPDF(trip)}
    className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl font-semibold shadow-lg transition"
  >
     Download PDF
  </button>

</div>
</div>
    {activeTab === "itinerary" && (
  <>
    <TripSummary summary={trip.summary} />

    {trip.itinerary.map((day) => (
      <DayCard key={day.day} day={day} />
    ))}
  </>
)}

{activeTab === "culture" && (
  <CultureCard guide={trip.cultureGuide} />
)}

{activeTab === "packing" && (
  <PackingCard packing={trip.packingChecklist} />
)}
  </div>
)}

          </div>

        </div>

      </div>
    </main>
    </>
  );
}