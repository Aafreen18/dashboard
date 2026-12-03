import { BaseApiService } from '../base-api.service';
import { API_ROUTES } from '@/constants';
import type { LoginFormValues } from '@/validation';
import type { LoginResponse, User } from '@/types';

/**
 * Authentication service for handling all auth-related API calls
 */
export class AuthService extends BaseApiService {
  private static instance: AuthService;
  private readonly bypassAuth: boolean;

  constructor() {
    super();
    this.bypassAuth = import.meta.env.VITE_BYPASS_AUTH === 'true';
  }

  /**
   * Get singleton instance of AuthService
   */
  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  /**
   * Login user with email and password
   */
  async login(credentials: LoginFormValues): Promise<LoginResponse> {
    // Simple bypass for development
    if (this.bypassAuth) {
      const devEmail = import.meta.env.VITE_DEV_EMAIL || 'admin@test.com';
      const devPassword = import.meta.env.VITE_DEV_PASSWORD || 'admin123';

      // Check credentials
      if (credentials.email === devEmail && credentials.password === devPassword) {
        const mockUser = {
          id: "dev-admin-001",
          email: devEmail,
          role: "admin"
        };
        const mockToken = "dev-token-" + Date.now();

        // Store auth data
        this.storeAuthData(mockToken, mockUser);

        return {
          success: true,
          message: "Development login successful",
          user: mockUser,
          token: mockToken
        };
      } else {
        return {
          success: false,
          message: `Invalid credentials. Use: ${devEmail} / ${devPassword}`,
          user: null as any,
          token: null as any
        };
      }
    }

    try {
      const response = await this.post<LoginResponse, LoginFormValues>(
        API_ROUTES.AUTH.LOGIN,
        credentials
      );

      // Store auth data if login successful
      if (response.success && response.token) {
        this.storeAuthData(response.token, response.user);
      }

      return response;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  /**
   * Logout user and clear stored data
   */
  logout(): void {
    this.clearAuthData();
  }

  /**
   * Send forgot password request
   */
  async sendOtp(email: string): Promise<{ success: boolean; message: string; otp_sent: boolean }> {
    if (this.bypassAuth) {
      return { success: true, message: "Development mode: OTP sent", otp_sent: true };
    }

    try {
      return await this.post<{ success: boolean; message: string; otp_sent: boolean }, { email: string }>(
        API_ROUTES.AUTH.SEND_OTP,
        { email }
      );
    } catch (error) {
      console.error('Forgot password error:', error);
      throw error;
    }
  }

  /**
     * Verify OTP for password reset
     */
  async verifyOtp(email: string, otp_code: string): Promise<{ success: boolean; message: string; reset_token: string }> {
    if (this.bypassAuth) {
      return { success: true, message: "Development mode: OTP verified", reset_token: "dev-reset-token" };
    }

    try {
      return await this.post<{ success: boolean; message: string; reset_token: string }, { email: string; otp_code: string }>(
        `${API_ROUTES.AUTH.VERIFY_OTP}`,
        { email, otp_code }
      );
    } catch (error) {
      console.error('Verify OTP error:', error);
      throw error;
    }
  }

  /**
   * Set new password after OTP verification
   */
  async setNewPassword(
    email: string,
    reset_token: string,
    new_password: string
  ): Promise<{ success: boolean; message: string }> {
    if (this.bypassAuth) {
      return { success: true, message: "Development mode: Password reset successful" };
    }

    try {
      return await this.post<{ success: boolean; message: string }, {
        email: string;
        reset_token: string;
        new_password: string
      }>(
        `${API_ROUTES.AUTH.SET_NEW_PASSWORD}`,
        { email, reset_token, new_password }
      );
    } catch (error) {
      console.error('Set new password error:', error);
      throw error;
    }
  }


  /**
   * Check if user is currently authenticated
   */
  isAuthenticated(): boolean {
    if (this.bypassAuth) {
      // In bypass mode, check if we have stored user data
      const token = localStorage.getItem('token');
      const user = localStorage.getItem('user');
      return !!(token && user);
    }

    const token = this.getAuthToken();
    const isAuth = localStorage.getItem('isAuthenticated');
    const user = this.getCurrentUser();

    // Check if session has expired
    if (this.isSessionExpired()) {
      this.clearAuthData();
      return false;
    }

    return !!(token && isAuth === 'true' && user);
  }

  /**
   * Get current user data from localStorage
   */
  getCurrentUser(): User {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  /**
   * Get current auth token
   */
  getToken(): string | null {
    return this.getAuthToken();
  }

  /**
   * Store authentication data in localStorage
   */
  private storeAuthData(token: string, user: User): void {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('sessionStartTime', Date.now().toString());
  }

  /**
   * Clear all authentication data from localStorage
   */
  private clearAuthData(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('sessionStartTime');
  }

  /**
   * Check if session has expired (60 minutes of inactivity)
   */
  isSessionExpired(): boolean {
    if (this.bypassAuth) {
      return false; // Never expire in development mode
    }

    const sessionStart = localStorage.getItem('sessionStartTime');
    if (!sessionStart) return true;

    const sessionStartTime = parseInt(sessionStart);
    const currentTime = Date.now();
    const sessionDuration = currentTime - sessionStartTime;

    // 60 minutes in milliseconds
    const maxSessionDuration = 60 * 60 * 1000;

    return sessionDuration >= maxSessionDuration;
  }

  /**
   * Refresh session timestamp
   */
  refreshSession(): void {
    if (this.isAuthenticated()) {
      localStorage.setItem('sessionStartTime', Date.now().toString());
    }
  }

  /**
   * Get user profile
   */
  async getProfile(): Promise<User> {
    try {
      return await this.get<User>('/api/profile');
    } catch (error) {
      console.error('Get profile error:', error);
      throw error;
    }
  }

  /**
   * Update user profile
   */
  async updateProfile(profileData: Partial<User>): Promise<{ success: boolean; message: string; user: User }> {
    try {
      return await this.put<{ success: boolean; message: string; user: User }, Partial<User>>(
        '/api/profile/edit',
        profileData
      );
    } catch (error) {
      console.error('Update profile error:', error);
      throw error;
    }
  }

  /**
   * Validate token with server
   */
  async validateToken(): Promise<{ valid: boolean; user?: User }> {
    if (this.bypassAuth) {
      const user = this.getCurrentUser();
      return { valid: !!user, user: user || undefined };
    }

    try {
      const token = this.getAuthToken();
      if (!token) {
        return { valid: false };
      }

      return await this.get<{ valid: boolean; user?: User }>('/api/auth/validate-token');
    } catch (error) {
      console.error('Token validation error:', error);
      return { valid: false };
    }
  }

  /**
   * Refresh auth token
   */
  async refreshToken(): Promise<{ success: boolean; token?: string }> {
    if (this.bypassAuth) {
      const newToken = "dev-token-" + Date.now();
      localStorage.setItem('token', newToken);
      return { success: true, token: newToken };
    }

    try {
      return await this.post<{ success: boolean; token?: string }>('/api/auth/refresh-token');
    } catch (error) {
      console.error('Token refresh error:', error);
      throw error;
    }
  }
}
