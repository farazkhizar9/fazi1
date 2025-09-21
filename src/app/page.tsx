"use client";
import React from "react";

const houses = [
  { id: 1, name: "Luxury Villa", price: "$250,000", img: "/hhh.jpeg" },
  { id: 2, name: "Modern House", price: "$180,000", img: "/jj.jpeg" },
  { id: 3, name: "Family Home", price: "$120,000", img: "/kk.jpeg" },
];

const HomePage = () => {
  return (
    <main className="min-h-screen bg-pink-200 px-6 py-10">
      <h1 className="text-4xl font-bold text-center text-red-700 mb-8">
        Welcome to Dream House Store
      </h1>

      {/* House Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {houses.map((house) => (
          <div
            key={house.id}
            className="bg-white rounded-xl shadow-md p-4 text-center"
          >
            <img
              src={house.img}
              alt={house.name}
              className="w-full h-48 object-cover rounded mb-4"
            />
            <h2 className="text-lg font-semibold">{house.name}</h2>
            <p className="text-red-600">{house.price}</p>
            <button className="mt-3 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
              View Details
            </button>
          </div>
        ))}
      </div>
    </main>
  );
};

export default HomePage;
