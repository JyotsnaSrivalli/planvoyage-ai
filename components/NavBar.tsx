"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function Navbar() {
  const router = useRouter();

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <nav className="flex items-center justify-between px-8 py-5 bg-white shadow-md">
      <Link href="/" className="text-2xl font-bold">
        PlanVoyage
      </Link>

      <div className="flex items-center gap-6">
        <Link href="/">Home</Link>

        <Link href="/saved">Saved Trips</Link>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}