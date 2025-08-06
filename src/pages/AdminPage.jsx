import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import api from '../services/api';

function AdminPage() {
  // State for creating a new user
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPassword, setUserPassword] = useState('');
  
  // State for linking a device
  const [linkUserId, setLinkUserId] = useState('');
  const [linkMdmDeviceId, setLinkMdmDeviceId] = useState('');

  const [message, setMessage] = useState({ type: '', text: '' });

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    try {
      const res = await api.adminCreateUser({ name: userName, email: userEmail, password: userPassword });
      setMessage({ type: 'success', text: `User "${res.name}" created with ID: ${res.id}. Now link a device.` });
      setUserName('');
      setUserEmail('');
      setUserPassword('');
    } catch (error) {
      setMessage({ type: 'error', text: `Failed to create user: ${error.message}` });
    }
  };

  const handleLinkDevice = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    try {
      const res = await api.adminLinkDevice(linkUserId, linkMdmDeviceId);
      setMessage({ type: 'success', text: res.message });
      setLinkUserId('');
      setLinkMdmDeviceId('');
    } catch (error) {
      setMessage({ type: 'error', text: `Failed to link device: ${error.message}` });
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Admin Panel</h1>
        
        {message.text && (
          <div className={`p-4 mb-6 rounded-lg ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {message.text}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Create User Form */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4">1. Create New Parent</h2>
            <form onSubmit={handleCreateUser} className="space-y-4">
              <input type="text" value={userName} onChange={e => setUserName(e.target.value)} placeholder="Parent's Full Name" required className="w-full p-3 bg-gray-200 rounded-lg" />
              <input type="email" value={userEmail} onChange={e => setUserEmail(e.target.value)} placeholder="Parent's Email" required className="w-full p-3 bg-gray-200 rounded-lg" />
              <input type="password" value={userPassword} onChange={e => setUserPassword(e.target.value)} placeholder="Temporary Password" required className="w-full p-3 bg-gray-200 rounded-lg" />
              <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg">Create User</button>
            </form>
          </div>

          {/* Link Device Form */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4">2. Link Device to Parent</h2>
            <form onSubmit={handleLinkDevice} className="space-y-4">
              <input type="text" value={linkUserId} onChange={e => setLinkUserId(e.target.value)} placeholder="Parent User ID (from step 1)" required className="w-full p-3 bg-gray-200 rounded-lg" />
              <input type="text" value={linkMdmDeviceId} onChange={e => setLinkMdmDeviceId(e.target.value)} placeholder="MDM Device ID (e.g., from Headwind)" required className="w-full p-3 bg-gray-200 rounded-lg" />
              <button type="submit" className="w-full bg-green-600 text-white font-bold py-3 rounded-lg">Link Device</button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminPage;
