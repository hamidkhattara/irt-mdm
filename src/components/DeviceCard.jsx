import React from 'react';
import api from '../services/api';

const DeviceCard = ({ device }) => {
  const isOnline = device.status === 'Online';

  const handleAction = async (action) => {
    alert(`Action [${action}] sent to device [${device.name}]`);
    // try {
    //   const res = await api.triggerDeviceAction(device.id, action);
    //   alert(res.message);
    // } catch (error) {
    //   alert(`Failed to send command: ${error.message}`);
    // }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
      <div className={`p-4 bg-gray-50 border-b-4 ${isOnline ? 'border-green-500' : 'border-red-500'}`}>
        <h3 className="text-xl font-bold text-gray-800">{device.name}</h3>
        <p className="text-sm text-gray-500">MDM ID: {device.mdm_id}</p>
      </div>
      <div className="p-5 space-y-3 text-gray-600">
        <p><strong>Status:</strong> <span className={`font-semibold ${isOnline ? 'text-green-600' : 'text-red-600'}`}>{device.status}</span></p>
        <p><strong>Battery:</strong> {device.battery}%</p>
        <p><strong>Last Sync:</strong> {device.lastSync}</p>
        <p><strong>OS:</strong> {device.os}</p>
      </div>
      <div className="p-4 bg-gray-50 flex space-x-2">
        <button onClick={() => handleAction('Lock')} className="flex-1 bg-yellow-500 text-white font-bold py-2 px-4 rounded-lg">Lock</button>
        <button onClick={() => handleAction('Wipe')} className="flex-1 bg-red-500 text-white font-bold py-2 px-4 rounded-lg">Wipe</button>
        <button onClick={() => handleAction('Message')} className="flex-1 bg-blue-500 text-white font-bold py-2 px-4 rounded-lg">Message</button>
      </div>
    </div>
  );
};

export default DeviceCard;