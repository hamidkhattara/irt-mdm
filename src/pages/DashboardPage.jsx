import React from 'react';
import Navbar from '../components/Navbar';
import DeviceList from '../components/DeviceList';

function DashboardPage() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6 px-4 sm:px-0">
          Your Devices
        </h1>
        <DeviceList />
      </main>
    </div>
  );
}

export default DashboardPage;