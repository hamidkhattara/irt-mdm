import React, { useState, useEffect } from 'react';
import api from '../services/api';
import DeviceCard from './DeviceCard';

function DeviceList() {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getDevices()
      .then(data => {
        setDevices(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch devices:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading your devices...</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {devices.length > 0 ? (
        devices.map(device => <DeviceCard key={device.id} device={device} />)
      ) : (
        <p>No devices are assigned to your account.</p>
      )}
    </div>
  );
}

export default DeviceList;