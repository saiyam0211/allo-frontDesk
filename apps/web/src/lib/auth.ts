export interface User {
  id: string;
  email: string;
  role: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

class AuthService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_API_BASE || 'https://front-desk-allo-production.up.railway.app';
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      // Try to use the real API first
      const response = await fetch(`${this.baseUrl}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const data = await response.json();
        
        // Store tokens
        localStorage.setItem('accessToken', data.accessToken);
        localStorage.setItem('refreshToken', data.refreshToken);
        localStorage.setItem('user', JSON.stringify(data.user));

        return data;
      } else {
        // If API fails, use local authentication for demo
        return this.localLogin(email, password);
      }
    } catch (error) {
      console.log('API not available, using local authentication');
      // If API is not available, use local authentication
      return this.localLogin(email, password);
    }
  }

  private localLogin(email: string, password: string): AuthResponse {
    // Demo credentials
    if (email === 'desk@clinic.test' && password === 'desk123') {
      const user: User = {
        id: '1',
        email: 'desk@clinic.test',
        role: 'front_desk',
      };

      const mockToken = 'mock-access-token-' + Date.now();
      const mockRefreshToken = 'mock-refresh-token-' + Date.now();

      // Store tokens
      localStorage.setItem('accessToken', mockToken);
      localStorage.setItem('refreshToken', mockRefreshToken);
      localStorage.setItem('user', JSON.stringify(user));

      return {
        accessToken: mockToken,
        refreshToken: mockRefreshToken,
        user,
      };
    }

    throw new Error('Invalid credentials');
  }

  logout() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  }

  getAccessToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  getUser(): User | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  isAuthenticated(): boolean {
    const token = this.getAccessToken();
    if (!token) return false;
    
    // For mock tokens, just check if they exist
    if (token.startsWith('mock-')) {
      return true;
    }
    
    // For real tokens, you could add JWT validation here
    return true;
  }

  async apiCall(endpoint: string, options: RequestInit = {}): Promise<Response> {
    const token = this.getAccessToken();
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string> | undefined),
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    return fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers,
    });
  }
}

export const authService = new AuthService();
