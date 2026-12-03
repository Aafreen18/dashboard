import { useState, useCallback, useMemo } from "react"
import { useDataTableController } from "@/components/common/table/controllers/use-data-table-controller"
import { userColumns } from "./user-columns"
import { USER_ROLE_OPTIONS, USER_STATUS_OPTIONS } from "../../../types/admin/user-management.types"
import type {
  UserData,
  UserManagementControllerConfig,
  UserManagementControllerResponse
} from "../../../types/admin/user-management.types"



/**
 * UserManagement controller hook extending data table controller
 * Adds user-specific functionality and configuration
 */
export function useUserManagementController(
  initialData: UserData[],
  config: UserManagementControllerConfig = {}
): UserManagementControllerResponse {
  const {
    title: initialTitle = "User Management",
    description: initialDescription = "Manage users and their permissions efficiently",
    showCheckboxes = true,
    onUserClick,
    onUserEdit,
    onUserDelete,
    onUserActivate,
    onUserDeactivate,
    onTitleChange,
    onDescriptionChange,
    ...dataTableConfig
  } = config

  // Local state for title and description
  const [title, setTitle] = useState(initialTitle)
  const [description, setDescription] = useState(initialDescription)

  // Use data table controller with user-specific configuration
  const dataTableController = useDataTableController(
    initialData,
    userColumns,
    {
      ...dataTableConfig,
      showCheckboxes,
      showStatusFilter: false, // We'll use showUserStatusFilter instead
      showPriorityFilter: false, // Users don't have priority
      showPagination: true,
      showSearch: true,
      pageSize: config.pageSize || 10
    }
  )

  // Calculate role options with counts
  const roleOptions = useMemo(() => {
    if (dataTableController.getters.filteredData.length === 0) {
      return USER_ROLE_OPTIONS.map(option => ({ ...option, count: 0 }))
    }

    const roleCounts = dataTableController.getters.filteredData.reduce((acc, user) => {
      acc[user.role] = (acc[user.role] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return USER_ROLE_OPTIONS.map(option => ({
      value: option.value,
      label: option.label,
      count: roleCounts[option.value] || 0
    }))
  }, [dataTableController.getters.filteredData])

  // Calculate user status options with counts
  const userStatusOptions = useMemo(() => {
    if (dataTableController.getters.filteredData.length === 0) {
      return USER_STATUS_OPTIONS.map(option => ({ ...option, count: 0 }))
    }

    const statusCounts = dataTableController.getters.filteredData.reduce((acc, user) => {
      acc[user.status] = (acc[user.status] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return USER_STATUS_OPTIONS.map(option => ({
      value: option.value,
      label: option.label,
      count: statusCounts[option.value] || 0
    }))
  }, [dataTableController.getters.filteredData])

  // Get selected filter values
  const selectedRoles = useMemo(() => {
    const roleFilter = dataTableController.getters.filters.role
    return Array.isArray(roleFilter) ? roleFilter : []
  }, [dataTableController.getters.filters.role])

  const selectedUserStatuses = useMemo(() => {
    const statusFilter = dataTableController.getters.filters.status
    return Array.isArray(statusFilter) ? statusFilter : []
  }, [dataTableController.getters.filters.status])

  // Enhanced handlers for user management
  const handleTitleChange = useCallback((newTitle: string) => {
    setTitle(newTitle)
    if (onTitleChange) {
      onTitleChange(newTitle)
    }
  }, [onTitleChange])

  const handleDescriptionChange = useCallback((newDescription: string) => {
    setDescription(newDescription)
    if (onDescriptionChange) {
      onDescriptionChange(newDescription)
    }
  }, [onDescriptionChange])

  // Default user management handlers - can be overridden by config
  const handleUserClick = useCallback((user: UserData) => {
    if (onUserClick) {
      onUserClick(user)
    } else {
      console.log("User clicked:", user)
    }
  }, [onUserClick])

  const handleUserEdit = useCallback((user: UserData) => {
    if (onUserEdit) {
      onUserEdit(user)
    } else {
      console.log("Edit user:", user)
    }
  }, [onUserEdit])

  const handleUserDelete = useCallback((user: UserData) => {
    if (onUserDelete) {
      onUserDelete(user)
    } else {
      console.log("Delete user:", user)
    }
  }, [onUserDelete])

  const handleUserActivate = useCallback((user: UserData) => {
    if (onUserActivate) {
      onUserActivate(user)
    } else {
      console.log("Activate user:", user)
    }
  }, [onUserActivate])

  const handleUserDeactivate = useCallback((user: UserData) => {
    if (onUserDeactivate) {
      onUserDeactivate(user)
    } else {
      console.log("Deactivate user:", user)
    }
  }, [onUserDeactivate])

  // User-specific filter handlers
  const handleRoleFilter = useCallback((values: string[]) => {
    dataTableController.handlers.onFilter('role', values)
  }, [dataTableController.handlers])

  const handleUserStatusFilter = useCallback((values: string[]) => {
    dataTableController.handlers.onFilter('status', values)
  }, [dataTableController.handlers])

  return {
    getters: {
      ...dataTableController.getters,
      title,
      description,
      showCheckboxes,
      roleOptions,
      userStatusOptions,
      selectedRoles,
      selectedUserStatuses
    },
    handlers: {
      ...dataTableController.handlers,
      onUserClick: handleUserClick,
      onUserEdit: handleUserEdit,
      onUserDelete: handleUserDelete,
      onUserActivate: handleUserActivate,
      onUserDeactivate: handleUserDeactivate,
      onTitleChange: handleTitleChange,
      onDescriptionChange: handleDescriptionChange,
      onRoleFilter: handleRoleFilter,
      onUserStatusFilter: handleUserStatusFilter
    }
  }
}
