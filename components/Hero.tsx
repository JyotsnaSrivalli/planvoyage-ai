export default function Hero() {
  return (
    <section
      className="relative h-[450px] rounded-3xl overflow-hidden mb-12 shadow-2xl bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('/images/watermark-removed-Gemini_Generated_Image_odhbejodhbejodhb.png')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Hero Content */}
      <div className="relative z-10 text-center text-white px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold">
          PlanVoyage
        </h1>

        <p className="mt-4 text-xl text-gray-200">
          Discover your next adventure with AI
        </p>

        <p className="mt-2 text-gray-300">
          Generate personalized travel itineraries in seconds.
        </p>

        <a
  href="#planner"
  className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 transition px-8 py-4 rounded-xl font-semibold text-lg"
>
  ✈️ Start Planning
</a>
      </div>
    </section>
  );
}