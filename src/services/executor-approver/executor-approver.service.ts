import { BaseApiService } from '../base-api.service';
import { API_ROUTES } from '@/constants';

/**
 * ExecutorApprover service for handling executor-approver-specific API calls
 */
export class ExecutorApproverService extends BaseApiService {
  private static instance: ExecutorApproverService;

  constructor() {
    super();
  }

  /**
   * Get singleton instance of ExecutorApproverService
   */
  static getInstance(): ExecutorApproverService {
    if (!ExecutorApproverService.instance) {
      ExecutorApproverService.instance = new ExecutorApproverService();
    }
    return ExecutorApproverService.instance;
  }

  /**
   * Get executor-approver dashboard data
   */
  async getDashboardData(): Promise<any> {
    try {
      return await this.get(API_ROUTES.EXECUTOR_APPROVER.DASHBOARD);
    } catch (error) {
      console.error('Get executor-approver dashboard data error:', error);
      throw error;
    }
  }

  /**
   * Get pending approvals
   */
  async getPendingApprovals(): Promise<any[]> {
    try {
      return await this.get(`${API_ROUTES.EXECUTOR_APPROVER.DASHBOARD}/approvals/pending`);
    } catch (error) {
      console.error('Get pending approvals error:', error);
      throw error;
    }
  }

  /**
   * Approve item
   */
  async approveItem(itemId: string, comments?: string): Promise<{ success: boolean; message: string }> {
    try {
      return await this.post(`${API_ROUTES.EXECUTOR_APPROVER.DASHBOARD}/approvals/${itemId}/approve`, {
        comments
      });
    } catch (error) {
      console.error('Approve item error:', error);
      throw error;
    }
  }

  /**
   * Reject item
   */
  async rejectItem(itemId: string, reason: string): Promise<{ success: boolean; message: string }> {
    try {
      return await this.post(`${API_ROUTES.EXECUTOR_APPROVER.DASHBOARD}/approvals/${itemId}/reject`, {
        reason
      });
    } catch (error) {
      console.error('Reject item error:', error);
      throw error;
    }
  }

  /**
   * Get approval history
   */
  async getApprovalHistory(): Promise<any[]> {
    try {
      return await this.get(`${API_ROUTES.EXECUTOR_APPROVER.DASHBOARD}/approvals/history`);
    } catch (error) {
      console.error('Get approval history error:', error);
      throw error;
    }
  }

  /**
   * Get executor performance data
   */
  async getExecutorPerformance(): Promise<any[]> {
    try {
      return await this.get(`${API_ROUTES.EXECUTOR_APPROVER.DASHBOARD}/executors/performance`);
    } catch (error) {
      console.error('Get executor performance error:', error);
      throw error;
    }
  }
}
