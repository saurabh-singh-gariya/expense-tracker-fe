import React from "react";

const DashboardShimmer = () => (
  <div className="min-h-screen bg-gray-50 flex flex-col">
    <div className="w-full h-15 bg-gray-200 rounded animate-pulse" />
    <div className="flex h-full flex-1">
      {/* Sidebar shimmer */}
      <div className="w-64 bg-white border-r border-gray-200/50 py-8 px-5 h-[calc(100vh-62px)]">
        <div className="flex flex-col items-center gap-4 mb-8">
          <div className="w-24 h-24 rounded-full bg-gray-300 animate-pulse" />
          <div className="w-32 h-5 rounded bg-gray-300 animate-pulse" />
        </div>
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="w-full h-10 rounded bg-gray-200 animate-pulse"
            />
          ))}
        </div>
      </div>
      {/* Main content shimmer */}
      <div className="flex-1 p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="h-32 bg-gray-200 rounded-lg animate-pulse"
            />
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default DashboardShimmer;
