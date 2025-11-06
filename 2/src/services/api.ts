const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}

class ApiService {
  private getHeaders(includeAuth = false): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (includeAuth) {
      const token = localStorage.getItem('sharechain_token');
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
    }

    return headers;
  }

  async request<T = any>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          ...this.getHeaders(),
          ...options.headers,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`);
      }

      return { success: true, data };
    } catch (error) {
      console.error('API request failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'An unknown error occurred',
      };
    }
  }

  // Auth endpoints
  async sendOTP(email: string) {
    return this.request('/api/auth/send-otp', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async verifyOTP(email: string, otp: string) {
    return this.request('/api/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ email, otp }),
    });
  }

  // Transfer endpoints
  async createTransfer(transferData: {
    fileName: string;
    fileSize: number;
    mimeType: string;
  }) {
    return this.request('/api/transfer/create', {
      method: 'POST',
      headers: this.getHeaders(true),
      body: JSON.stringify(transferData),
    });
  }

  async getTransfer(transferId: string) {
    return this.request(`/api/transfer/${transferId}`);
  }

  async updateTransferStatus(
    transferId: string,
    status: string,
    receiverEmail?: string
  ) {
    return this.request(`/api/transfer/${transferId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, receiverEmail }),
    });
  }

  async getTransferHistory() {
    return this.request('/api/transfer/history/user', {
      headers: this.getHeaders(true),
    });
  }

  // Blockchain endpoints
  async getBlockchainStatus() {
    return this.request('/api/blockchain/status');
  }

  async getTransaction(txHash: string) {
    return this.request(`/api/blockchain/transaction/${txHash}`);
  }
}

export const apiService = new ApiService();
export default apiService;