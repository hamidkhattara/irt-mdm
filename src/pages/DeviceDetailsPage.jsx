import React from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';

function DeviceDetailsPage() {
  const { id } = useParams();

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Device Details
        </h1>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p>Showing details for device with ID: <strong>{id}</strong></p>
          <p className="mt-4">
            (This is where you would fetch and display detailed information, app lists, location history, etc. for a single device.)
          </p>
        </div>
      </main>
    </div>
  );
}

export default DeviceDetailsPage;