import { createSlice } from '@reduxjs/toolkit';
import { REDUX_CONSTANTS } from '@/constants';
import {
  getAdminDashboardData,
  getApprovers,
  getExecutors,
  createUser,
  updateUser,
  deleteUser,
} from '../thunks/admin.thunks';

interface AdminState {
  dashboardData: any;
  approvers: any[];
  executors: any[];
  loading: boolean;
  error: string | null;
}

const initialState: AdminState = {
  dashboardData: null,
  approvers: [],
  executors: [],
  loading: false,
  error: null,
};

const adminSlice = createSlice({
  name: REDUX_CONSTANTS.SLICE_NAMES.ADMIN,
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearAdminData: (state) => {
      state.dashboardData = null;
      state.approvers = [];
      state.executors = [];
    },
  },
  extraReducers: (builder) => {
    // Get dashboard data
    builder
      .addCase(getAdminDashboardData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAdminDashboardData.fulfilled, (state, action) => {
        state.loading = false;
        state.dashboardData = action.payload;
      })
      .addCase(getAdminDashboardData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch dashboard data';
      });

    // Get approvers
    builder
      .addCase(getApprovers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getApprovers.fulfilled, (state, action) => {
        state.loading = false;
        state.approvers = action.payload;
      })
      .addCase(getApprovers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch approvers';
      });

    // Get executors
    builder
      .addCase(getExecutors.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getExecutors.fulfilled, (state, action) => {
        state.loading = false;
        state.executors = action.payload;
      })
      .addCase(getExecutors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch executors';
      });

    // Create user
    builder
      .addCase(createUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.success) {
          // Add new user to appropriate list based on role
          const newUser = action.payload.user;
          if (newUser.role === 'approver') {
            state.approvers.push(newUser);
          } else if (newUser.role === 'executor') {
            state.executors.push(newUser);
          }
        }
      })
      .addCase(createUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to create user';
      });

    // Update user
    builder
      .addCase(updateUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.success) {
          const updatedUser = action.payload.user;
          // Update user in appropriate list
          const approverIndex = state.approvers.findIndex(u => u.id === updatedUser.id);
          const executorIndex = state.executors.findIndex(u => u.id === updatedUser.id);
          
          if (approverIndex !== -1) {
            state.approvers[approverIndex] = updatedUser;
          }
          if (executorIndex !== -1) {
            state.executors[executorIndex] = updatedUser;
          }
        }
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to update user';
      });

    // Delete user
    builder
      .addCase(deleteUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.success) {
          // Remove user from lists (we need to track the deleted user ID)
          // This would need to be passed in the action meta or payload
        }
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to delete user';
      });
  },
});

export const { clearError, clearAdminData } = adminSlice.actions;
export default adminSlice.reducer;
