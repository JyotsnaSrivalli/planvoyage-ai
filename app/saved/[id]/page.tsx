"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { supabase } from "@/lib/supabase";
import type { TripResponse } from "@/types/trip";

import TripSummary from "@/components/TripSummary";
import DayCard from "@/components/DayCard";
import CultureCard from "@/components/CultureCard";
import PackingCard from "@/components/PackingCard";
import Navbar from "@/components/NavBar";

export default function SavedTripPage() {
  const params = useParams();
  const router = useRouter();

  const [trip, setTrip] = useState<TripResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTrip() {
      // Get logged-in user
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      // Fetch only this user's trip
      const { data, error } = await supabase
        .from("trips")
        .select("*")
        .eq("id", params.id)
        .eq("user_id", user.id)
        .single();

      if (error) {
        console.error(error);
        setTrip(null);
      } else {
        setTrip(data.trip_data);
      }

      setLoading(false);
    }

    fetchTrip();
  }, [params.id, router]);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-semibold">
          Loading Trip...
        </h1>
      </main>
    );
  }

  if (!trip) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-semibold">
          Trip not found
        </h1>
      </main>
    );
  }

  return (
    <>
    <Navbar />
    <main className="min-h-screen bg-slate-100 p-10">
      <div className="max-w-6xl mx-auto space-y-6">

        <h1 className="text-5xl font-bold text-center text-blue-700">
          Saved Trip
        </h1>

        <TripSummary summary={trip.summary} />

        {trip.itinerary.map((day) => (
          <DayCard key={day.day} day={day} />
        ))}

        <CultureCard guide={trip.cultureGuide} />

        <PackingCard packing={trip.packingChecklist} />

      </div>
    </main>
    </>
  );
}