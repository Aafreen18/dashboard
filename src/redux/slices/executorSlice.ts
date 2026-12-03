import { createSlice } from '@reduxjs/toolkit';
import { REDUX_CONSTANTS } from '@/constants';
import {
  getExecutorDashboardData,
  getDocuments,
  uploadDocument,
  deleteDocument,
  generateAIReport,
  getReports,
  mergeReports,
  getGISData,
} from '../thunks/executor.thunks';

interface ExecutorState {
  dashboardData: any;
  documents: any[];
  reports: any[];
  gisData: any;
  loading: boolean;
  error: string | null;
  uploadProgress: number;
}

const initialState: ExecutorState = {
  dashboardData: null,
  documents: [],
  reports: [],
  gisData: null,
  loading: false,
  error: null,
  uploadProgress: REDUX_CONSTANTS.DEFAULTS.UPLOAD_PROGRESS,
};

const executorSlice = createSlice({
  name: REDUX_CONSTANTS.SLICE_NAMES.EXECUTOR,
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearExecutorData: (state) => {
      state.dashboardData = null;
      state.documents = [];
      state.reports = [];
      state.gisData = null;
    },
    setUploadProgress: (state, action) => {
      state.uploadProgress = action.payload;
    },
  },
  extraReducers: (builder) => {
    // Get dashboard data
    builder
      .addCase(getExecutorDashboardData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getExecutorDashboardData.fulfilled, (state, action) => {
        state.loading = false;
        state.dashboardData = action.payload;
      })
      .addCase(getExecutorDashboardData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch dashboard data';
      });

    // Get documents
    builder
      .addCase(getDocuments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getDocuments.fulfilled, (state, action) => {
        state.loading = false;
        state.documents = action.payload;
      })
      .addCase(getDocuments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch documents';
      });

    // Upload document
    builder
      .addCase(uploadDocument.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.uploadProgress = 0;
      })
      .addCase(uploadDocument.fulfilled, (state, action) => {
        state.loading = false;
        state.uploadProgress = 100;
        if (action.payload.success) {
          state.documents.push(action.payload.document);
        }
      })
      .addCase(uploadDocument.rejected, (state, action) => {
        state.loading = false;
        state.uploadProgress = 0;
        state.error = action.payload || 'Failed to upload document';
      });

    // Delete document
    builder
      .addCase(deleteDocument.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteDocument.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.success) {
          // Remove document from list (need document ID in meta)
        }
      })
      .addCase(deleteDocument.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to delete document';
      });

    // Generate AI report
    builder
      .addCase(generateAIReport.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(generateAIReport.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.success) {
          state.reports.push(action.payload.report);
        }
      })
      .addCase(generateAIReport.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to generate AI report';
      });

    // Get reports
    builder
      .addCase(getReports.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getReports.fulfilled, (state, action) => {
        state.loading = false;
        state.reports = action.payload;
      })
      .addCase(getReports.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch reports';
      });

    // Merge reports
    builder
      .addCase(mergeReports.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(mergeReports.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.success) {
          state.reports.push(action.payload.mergedReport);
        }
      })
      .addCase(mergeReports.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to merge reports';
      });

    // Get GIS data
    builder
      .addCase(getGISData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getGISData.fulfilled, (state, action) => {
        state.loading = false;
        state.gisData = action.payload;
      })
      .addCase(getGISData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch GIS data';
      });
  },
});

export const { clearError, clearExecutorData, setUploadProgress } = executorSlice.actions;
export default executorSlice.reducer;
