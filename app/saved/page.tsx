"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/NavBar";

import { supabase } from "@/lib/supabase";
import type { TripResponse } from "@/types/trip";

interface SavedTrip {
  id: string;
  destination: string;
  budget: string;
  days: number;
  created_at: string;
  trip_data: TripResponse;
}

export default function SavedTripsPage() {
  const [trips, setTrips] = useState<SavedTrip[]>([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  async function fetchTrips() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    const { data, error } = await supabase
      .from("trips")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
    } else {
      setTrips(data || []);
    }

    setLoading(false);
  }

  async function deleteTrip(id: string) {
    const confirmDelete = confirm(
      "Are you sure you want to delete this trip?"
    );

    if (!confirmDelete) return;

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    const { error } = await supabase
      .from("trips")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) {
      alert("Failed to delete trip.");
      console.error(error);
    } else {
      setTrips((prev) => prev.filter((trip) => trip.id !== id));
      alert("Trip deleted successfully!");
    }
  }

  useEffect(() => {
    fetchTrips();
  }, []);

  return (
    <>
    <Navbar />
    <main className="min-h-screen bg-slate-100 p-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">
          Saved Trips
        </h1>

        {loading && <p>Loading...</p>}

        {!loading && trips.length === 0 && (
          <p>No saved trips yet.</p>
        )}

        <div className="space-y-5">
          {trips.map((trip) => (
            <div
              key={trip.id}
              className="bg-white rounded-2xl shadow-lg border p-6 flex justify-between items-center"
            >
              <div>
                <h2 className="text-2xl font-semibold">
                  {trip.destination}
                </h2>

                <p className="text-gray-600">
                  Budget: {trip.budget}
                </p>

                <p className="text-gray-600">
                  Duration: {trip.days} days
                </p>
              </div>

              <div className="flex gap-3">
                <Link
                  href={`/saved/${trip.id}`}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                >
                  👁 View
                </Link>

                <button
                  onClick={() => deleteTrip(trip.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
    </>
  );
}