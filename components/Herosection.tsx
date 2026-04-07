"use client";

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center h-[80vh] bg-gradient-to-r from-blue-500 to-purple-600 text-white">
      <h1 className="text-5xl font-bold mb-4">
        Master Next.js Today
      </h1>
      <p className="text-lg mb-6">
        Create fast and scalable full-stack applications
      </p>
      <button className="bg-white text-black px-6 py-2 rounded-lg hover:bg-gray-200">
        Explore Courses
      </button>
    </section>
  );
}