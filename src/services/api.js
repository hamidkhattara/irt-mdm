import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const api = {
  setAuthToken: (token) => {
    if (token) {
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete apiClient.defaults.headers.common['Authorization'];
    }
  },

  // === MOCKED API CALLS (Replace with actual backend calls) ===

  login: async (email, password) => {
    console.log(`[MOCK] Logging in with ${email}`);
    // Simulate network delay
    await new Promise(res => setTimeout(res, 500));
    
    if (email === 'admin@example.com' && password === 'adminpass') {
        return {
            token: 'fake-admin-jwt-token',
            user: { name: 'Admin', email: 'admin@example.com', role: 'admin' },
        };
    }
    if (email === 'parent@example.com' && password === 'password') {
        return {
            token: 'fake-parent-jwt-token',
            user: { name: 'John Doe', email: 'parent@example.com', role: 'parent' },
        };
    }
    throw new Error('Invalid credentials');
    // ACTUAL: const response = await apiClient.post('/auth/login', { email, password });
    // ACTUAL: return response.data;
  },

  getDevices: async () => {
    console.log('[MOCK] Fetching devices');
    await new Promise(res => setTimeout(res, 800));
    return [
        { id: 'dev-001', mdm_id: 'HWMDM001', name: "Kid's Tablet", os: 'Android 12', battery: 85, status: 'Online', lastSync: '2 minutes ago' },
        { id: 'dev-002', mdm_id: 'HWMDM002', name: "Study Pad", os: 'Android 12', battery: 15, status: 'Offline', lastSync: '3 hours ago' },
    ];
    // ACTUAL: const response = await apiClient.get('/devices');
    // ACTUAL: return response.data;
  },

  adminCreateUser: async (userData) => {
     console.log('[MOCK] Creating user:', userData);
     await new Promise(res => setTimeout(res, 500));
     // In a real scenario, the backend would return the created user with an ID
     return { ...userData, id: 'user-' + Date.now(), message: 'User created successfully' };
     // ACTUAL: const response = await apiClient.post('/admin/users', userData);
     // ACTUAL: return response.data;
  },
  
  adminLinkDevice: async (userId, mdmDeviceId) => {
    console.log(`[MOCK] Linking device ${mdmDeviceId} to user ${userId}`);
    await new Promise(res => setTimeout(res, 500));
    return { message: `Device ${mdmDeviceId} linked to user ${userId}` };
    // ACTUAL: const response = await apiClient.post('/admin/link-device', { userId, mdmDeviceId });
    // ACTUAL: return response.data;
  },

  triggerDeviceAction: async (deviceId, action) => {
    console.log(`[MOCK] Triggering ${action} on ${deviceId}`);
    await new Promise(res => setTimeout(res, 500));
    return { message: `${action} command sent successfully!` };
    // ACTUAL: const response = await apiClient.post(`/devices/${deviceId}/action`, { action });
    // ACTUAL: return response.data;
  },
};

export default api;