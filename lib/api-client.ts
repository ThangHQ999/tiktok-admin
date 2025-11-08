const API_BASE_URL = 'https://api.tiktop.io.vn/api/v1';

interface ApiResponse<T> {
  data?: T;
  message?: string;
  error?: string;
  pagination?: any;
}

export const apiClient = {
  async login(email: string, password: string): Promise<ApiResponse<any>> {
    const res = await fetch(`${API_BASE_URL}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
      credentials: 'include',
    });
    return res.json();
  },

  async editProfile(data: {
    id: number;
    avatar?: string;
    username?: string;
    name?: string;
    email?: string;
  }): Promise<ApiResponse<any>> {
    const res = await fetch(`${API_BASE_URL}/admin/edit-profile`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'include',
    });
    return res.json();
  },

  async changePassword(data: {
    id: number;
    password: string;
    oldPassword: string;
  }): Promise<ApiResponse<any>> {
    const res = await fetch(`${API_BASE_URL}/admin/change-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      credentials: 'include',
    });
    return res.json();
  },

  async getUsers(page = 1, limit = 20): Promise<ApiResponse<any>> {
    const res = await fetch(
      `${API_BASE_URL}/users?page=${page}&limit=${limit}`,
      { credentials: 'include' }
    );
    return res.json();
  },

  // ⭐️ HÀM ĐÃ SỬA LỖI: banUser
  async banUser(userId: number): Promise<ApiResponse<any>> {
    const res = await fetch(`${API_BASE_URL}/users/banned/${userId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
    });

    if (res.status === 204) {
      // Xử lý 204 No Content (Thành công nhưng không có body)
      return { message: 'User banned successfully' };
    }

    try {
      const data = await res.json();
      if (!res.ok) {
        // Xử lý lỗi HTTP (4xx, 5xx) với body JSON
        return {
          error: data.message || data.error || `HTTP Error ${res.status}`,
        };
      }
      return data;
    } catch (e) {
      // Xử lý lỗi parse JSON (SyntaxError) khi body trống nhưng HTTP là 200
      if (res.ok) {
        return { message: 'Action Successful, empty response body' };
      }
      return { error: `HTTP Error ${res.status}: Failed to parse response.` };
    }
  },

  // ⭐️ HÀM ĐÃ SỬA LỖI: unbanUser
  async unbanUser(userId: number): Promise<ApiResponse<any>> {
    const res = await fetch(`${API_BASE_URL}/users/unbanned/${userId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
    });

    if (res.status === 204) {
      // Xử lý 204 No Content (Thành công nhưng không có body)
      return { message: 'User unbanned successfully' };
    }

    try {
      const data = await res.json();
      if (!res.ok) {
        // Xử lý lỗi HTTP (4xx, 5xx) với body JSON
        return {
          error: data.message || data.error || `HTTP Error ${res.status}`,
        };
      }
      return data;
    } catch (e) {
      // Xử lý lỗi parse JSON (SyntaxError) khi body trống nhưng HTTP là 200
      if (res.ok) {
        return { message: 'Action Successful, empty response body' };
      }
      return { error: `HTTP Error ${res.status}: Failed to parse response.` };
    }
  },
};
