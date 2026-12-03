import { BaseApiService } from '../base-api.service';
import { API_ROUTES } from '@/constants';

/**
 * Executor service for handling executor-specific API calls
 */
export class ExecutorService extends BaseApiService {
  private static instance: ExecutorService;

  constructor() {
    super();
  }

  /**
   * Get singleton instance of ExecutorService
   */
  static getInstance(): ExecutorService {
    if (!ExecutorService.instance) {
      ExecutorService.instance = new ExecutorService();
    }
    return ExecutorService.instance;
  }

  /**
   * Get executor dashboard data
   */
  async getDashboardData(): Promise<any> {
    try {
      return await this.get(API_ROUTES.EXECUTOR.DASHBOARD);
    } catch (error) {
      console.error('Get executor dashboard data error:', error);
      throw error;
    }
  }

  /**
   * Get all documents
   */
  async getDocuments(): Promise<any[]> {
    try {
      return await this.get(`${API_ROUTES.EXECUTOR.DASHBOARD}/documents`);
    } catch (error) {
      console.error('Get documents error:', error);
      throw error;
    }
  }

  /**
   * Upload document
   */
  async uploadDocument(formData: FormData): Promise<{ success: boolean; message: string; document: any }> {
    try {
      // For file uploads, we need to override the content-type header
      return await this.post(`${API_ROUTES.EXECUTOR.DASHBOARD}/documents/upload`, formData, {
        headers: {
          // Don't set Content-Type for FormData, let browser set it with boundary
        }
      });
    } catch (error) {
      console.error('Upload document error:', error);
      throw error;
    }
  }

  /**
   * Delete document
   */
  async deleteDocument(documentId: string): Promise<{ success: boolean; message: string }> {
    try {
      return await this.delete(`${API_ROUTES.EXECUTOR.DASHBOARD}/documents/${documentId}`);
    } catch (error) {
      console.error('Delete document error:', error);
      throw error;
    }
  }

  /**
   * Generate AI report
   */
  async generateAIReport(reportData: any): Promise<{ success: boolean; message: string; report: any }> {
    try {
      return await this.post(`${API_ROUTES.EXECUTOR.DASHBOARD}/reports/ai-generate`, reportData);
    } catch (error) {
      console.error('Generate AI report error:', error);
      throw error;
    }
  }

  /**
   * Get reports
   */
  async getReports(): Promise<any[]> {
    try {
      return await this.get(`${API_ROUTES.EXECUTOR.DASHBOARD}/reports`);
    } catch (error) {
      console.error('Get reports error:', error);
      throw error;
    }
  }

  /**
   * Merge reports
   */
  async mergeReports(reportIds: string[]): Promise<{ success: boolean; message: string; mergedReport: any }> {
    try {
      return await this.post(`${API_ROUTES.EXECUTOR.DASHBOARD}/reports/merge`, { reportIds });
    } catch (error) {
      console.error('Merge reports error:', error);
      throw error;
    }
  }

  /**
   * Get GIS data
   */
  async getGISData(): Promise<any> {
    try {
      return await this.get(`${API_ROUTES.EXECUTOR.DASHBOARD}/gis`);
    } catch (error) {
      console.error('Get GIS data error:', error);
      throw error;
    }
  }
}
