import { createAsyncThunk } from '@reduxjs/toolkit';
import { ExecutorService } from '@/services';

// Get ExecutorService instance
const executorService = ExecutorService.getInstance();

/**
 * Async thunk for getting executor dashboard data
 */
export const getExecutorDashboardData = createAsyncThunk<
  any,
  void,
  {
    rejectValue: string;
  }
>('executor/getDashboardData', async (_, { rejectWithValue }) => {
  try {
    const response = await executorService.getDashboardData();
    return response;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch dashboard data';
    return rejectWithValue(errorMessage);
  }
});

/**
 * Async thunk for getting all documents
 */
export const getDocuments = createAsyncThunk<
  any[],
  void,
  {
    rejectValue: string;
  }
>('executor/getDocuments', async (_, { rejectWithValue }) => {
  try {
    const response = await executorService.getDocuments();
    return response;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch documents';
    return rejectWithValue(errorMessage);
  }
});

/**
 * Async thunk for uploading a document
 */
export const uploadDocument = createAsyncThunk<
  { success: boolean; message: string; document: any },
  FormData,
  {
    rejectValue: string;
  }
>('executor/uploadDocument', async (formData, { rejectWithValue }) => {
  try {
    const response = await executorService.uploadDocument(formData);
    return response;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to upload document';
    return rejectWithValue(errorMessage);
  }
});

/**
 * Async thunk for deleting a document
 */
export const deleteDocument = createAsyncThunk<
  { success: boolean; message: string },
  string,
  {
    rejectValue: string;
  }
>('executor/deleteDocument', async (documentId, { rejectWithValue }) => {
  try {
    const response = await executorService.deleteDocument(documentId);
    return response;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to delete document';
    return rejectWithValue(errorMessage);
  }
});

/**
 * Async thunk for generating AI report
 */
export const generateAIReport = createAsyncThunk<
  { success: boolean; message: string; report: any },
  any,
  {
    rejectValue: string;
  }
>('executor/generateAIReport', async (reportData, { rejectWithValue }) => {
  try {
    const response = await executorService.generateAIReport(reportData);
    return response;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to generate AI report';
    return rejectWithValue(errorMessage);
  }
});

/**
 * Async thunk for getting all reports
 */
export const getReports = createAsyncThunk<
  any[],
  void,
  {
    rejectValue: string;
  }
>('executor/getReports', async (_, { rejectWithValue }) => {
  try {
    const response = await executorService.getReports();
    return response;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch reports';
    return rejectWithValue(errorMessage);
  }
});

/**
 * Async thunk for merging reports
 */
export const mergeReports = createAsyncThunk<
  { success: boolean; message: string; mergedReport: any },
  string[],
  {
    rejectValue: string;
  }
>('executor/mergeReports', async (reportIds, { rejectWithValue }) => {
  try {
    const response = await executorService.mergeReports(reportIds);
    return response;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to merge reports';
    return rejectWithValue(errorMessage);
  }
});

/**
 * Async thunk for getting GIS data
 */
export const getGISData = createAsyncThunk<
  any,
  void,
  {
    rejectValue: string;
  }
>('executor/getGISData', async (_, { rejectWithValue }) => {
  try {
    const response = await executorService.getGISData();
    return response;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch GIS data';
    return rejectWithValue(errorMessage);
  }
});
