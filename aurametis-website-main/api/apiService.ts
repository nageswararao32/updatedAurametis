const API_BASE_URL = 'http://localhost:8082';

const getAuthHeaders = () => {
  const token = sessionStorage.getItem('accessToken');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

// ==================== HEADERS (MENU) ====================
export const headersAPI = {
    getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/admin/headers/all`, {
      method: 'GET',
      headers: getAuthHeaders()
    });
    return res.json();
  },
    toggleVisibility: async (id: string, isVisible: boolean) => {
    const res = await fetch(`${API_BASE_URL}/admin/headers/visibility/${id}?isVisible=${isVisible}`, {
      method: 'PATCH',
      headers: getAuthHeaders()
    });
    return res.json();
  }
};

// ==================== SERVICES ====================
export const servicesAPI = {
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/admin/services/all`, {
      method: 'GET',
      headers: getAuthHeaders()
    });
    return res.json();
  },

  oggleVisibility: async (id: string, isVisible: boolean) => {
    const res = await fetch(`${API_BASE_URL}/admin/services/visibility/${id}?isVisible=${isVisible}`, {
      method: 'PATCH',
      headers: getAuthHeaders()
    });
    return res.json();
  }
};

// ==================== PRODUCTS ====================
export const productsAPI = {
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/admin/products/all`, {
      method: 'GET',
      headers: getAuthHeaders()
    });
    return res.json();
  },
  add: async (data: any) => {
    const res = await fetch(`${API_BASE_URL}/admin/products/add`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },
  update: async (id: string, data: any) => {
    const res = await fetch(`${API_BASE_URL}/admin/products/update/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },
  delete: async (id: string) => {
    const res = await fetch(`${API_BASE_URL}/admin/products/delete/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.json();
  },
  toggleVisibility: async (id: string, isVisible: boolean) => {
    const res = await fetch(`${API_BASE_URL}/admin/products/visibility/${id}?isVisible=${isVisible}`, {
      method: 'PATCH',
      headers: getAuthHeaders()
    });
    return res.json();
  }
};

// ==================== PROJECTS ====================
export const projectsAPI = {
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/admin/projects/all`, {
      method: 'GET',
      headers: getAuthHeaders()
    });
    return res.json();
  },
  add: async (data: any) => {
    const res = await fetch(`${API_BASE_URL}/admin/projects/add`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },
  update: async (id: string, data: any) => {
    const res = await fetch(`${API_BASE_URL}/admin/projects/update/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },
  delete: async (id: string) => {
    const res = await fetch(`${API_BASE_URL}/admin/projects/delete/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.json();
  },
  toggleVisibility: async (id: string, isVisible: boolean) => {
    const res = await fetch(`${API_BASE_URL}/admin/projects/visibility/${id}?isVisible=${isVisible}`, {
      method: 'PATCH',
      headers: getAuthHeaders()
    });
    return res.json();
  }
};


// ==================== JOBS ====================
export const jobsAPI = {
  getAll: async () => {
    const res = await fetch(`${API_BASE_URL}/admin/jobs/all`, {
      method: 'GET',
      headers: getAuthHeaders()
    });
    return res.json();
  },
  add: async (data: any) => {
    const res = await fetch(`${API_BASE_URL}/admin/jobs/add`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },
  update: async (id: string, data: any) => {
    const res = await fetch(`${API_BASE_URL}/admin/jobs/update/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },
  toggleVisibility: async (id: string, visibility: boolean) => {
    const res = await fetch(`${API_BASE_URL}/admin/jobs/visibility/${id}?visibility=${visibility}`, {
      method: 'PATCH',
      headers: getAuthHeaders()
    });
    return res.json();
  },
  delete: async (id: string) => {
    const res = await fetch(`${API_BASE_URL}/admin/jobs/delete/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.json();
  }
};