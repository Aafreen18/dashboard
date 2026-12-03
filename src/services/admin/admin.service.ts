import { BaseApiService } from '../base-api.service';
import { API_ROUTES } from '@/constants';

/**
 * Admin service for handling admin-specific API calls
 */
export class AdminService extends BaseApiService {
  private static instance: AdminService;

  constructor() {
    super();
  }

  /**
   * Get singleton instance of AdminService
   */
  static getInstance(): AdminService {
    if (!AdminService.instance) {
      AdminService.instance = new AdminService();
    }
    return AdminService.instance;
  }

  /**
   * Get admin dashboard data
   */
  async getDashboardData(): Promise<any> {
    try {
      return await this.get(API_ROUTES.ADMIN.DASHBOARD);
    } catch (error) {
      console.error('Get admin dashboard data error:', error);
      throw error;
    }
  }

  /**
   * Get all approvers
   */
  async getApprovers(): Promise<any[]> {
    try {
      return await this.get(`${API_ROUTES.ADMIN.DASHBOARD}/approvers`);
    } catch (error) {
      console.error('Get approvers error:', error);
      throw error;
    }
  }

  /**
   * Get all executors
   */
  async getExecutors(): Promise<any[]> {
    try {
      return await this.get(`${API_ROUTES.ADMIN.DASHBOARD}/executors`);
    } catch (error) {
      console.error('Get executors error:', error);
      throw error;
    }
  }

  /**
   * Create new user
   */
  async createUser(userData: any): Promise<{ success: boolean; message: string; user: any }> {
    try {
      return await this.post(`${API_ROUTES.ADMIN.DASHBOARD}/users`, userData);
    } catch (error) {
      console.error('Create user error:', error);
      throw error;
    }
  }

  /**
   * Update user
   */
  async updateUser(userId: string, userData: any): Promise<{ success: boolean; message: string; user: any }> {
    try {
      return await this.put(`${API_ROUTES.ADMIN.DASHBOARD}/users/${userId}`, userData);
    } catch (error) {
      console.error('Update user error:', error);
      throw error;
    }
  }

  /**
   * Delete user
   */
  async deleteUser(userId: string): Promise<{ success: boolean; message: string }> {
    try {
      return await this.delete(`${API_ROUTES.ADMIN.DASHBOARD}/users/${userId}`);
    } catch (error) {
      console.error('Delete user error:', error);
      throw error;
    }
  }
}
