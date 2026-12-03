import { cn } from "@/lib/utils"
import { TableHeader } from "./components/table-header"
import { TableBodyComponent } from "./components/table-body"
import { TablePagination } from "./components/table-pagination"
import { TableToolbar } from "./components/table-toolbar"
import { useDataTableController } from "./controllers/use-data-table-controller"
import type { DataTableProps, TableData } from "@/types"

export function DataTable<T extends TableData>({
  data,
  columns,
  config = {},
  className,
  onRowClick,
  showStatusFilter = false,
  showPriorityFilter = false,
  showRoleFilter = false,
  showUserStatusFilter = false,
  showActions = true,
  showSerialNumber = true,
  controller: externalController,
}: DataTableProps<T>) {
  const {
    showCheckboxes = false,
    showPagination = true,
    showSearch = true,
    showActions: configShowActions = true,
    showSerialNumber: configShowSerialNumber = true,
    pageSize = 10,
  } = config

  // Use prop value or config value, with prop taking precedence
  const shouldShowActions = showActions && configShowActions
  const shouldShowSerialNumber = showSerialNumber && configShowSerialNumber

  // Use external controller if provided, otherwise create internal controller
  const internalController = useDataTableController(data, columns, {
    showCheckboxes,
    showPagination,
    showSearch,
    showStatusFilter,
    showPriorityFilter,
    pageSize,
    onRowClick
  })

  const controller = externalController || internalController
  const { getters, handlers } = controller

  return (
    <div className={cn("space-y-2 w-full", className)}>
      {/* Header with search and filters */}
      <div className="flex items-center justify-between">
        <TableHeader
          searchQuery={getters.searchQuery}
          onSearchChange={handlers.onSearchChange}
          showSearch={showSearch}
          showStatusFilter={showStatusFilter}
          showPriorityFilter={showPriorityFilter}
          showRoleFilter={showRoleFilter}
          showUserStatusFilter={showUserStatusFilter}
          statusOptions={getters.statusOptions}
          priorityOptions={getters.priorityOptions}
          roleOptions={'roleOptions' in getters ? getters.roleOptions : []}
          userStatusOptions={'userStatusOptions' in getters ? getters.userStatusOptions : []}
          selectedStatuses={getters.selectedStatuses}
          selectedPriorities={getters.selectedPriorities}
          selectedRoles={'selectedRoles' in getters ? getters.selectedRoles : []}
          selectedUserStatuses={'selectedUserStatuses' in getters ? getters.selectedUserStatuses : []}
          onStatusFilter={handlers.onStatusFilter}
          onPriorityFilter={handlers.onPriorityFilter}
          onRoleFilter={'onRoleFilter' in handlers ? handlers.onRoleFilter : undefined}
          onUserStatusFilter={'onUserStatusFilter' in handlers ? handlers.onUserStatusFilter : undefined}
          onResetFilters={handlers.onResetFilters}
          hasActiveFilters={getters.hasActiveFilters}
        />

        <TableToolbar
          columns={columns}
          columnVisibility={getters.columnVisibility}
          onColumnVisibilityChange={handlers.onColumnVisibilityChange}
          hasActiveFilters={getters.hasActiveFilters}
          onResetFilters={handlers.onResetFilters}
        />
      </div>

      {/* Table Container - Contained within parent */}
      <div className="w-full overflow-hidden">
        <TableBodyComponent
          key={`table-${getters.totalItems}-${getters.currentPage}-${JSON.stringify(getters.filters)}`}
          data={getters.data}
          visibleColumns={getters.visibleColumns}
          showCheckboxes={showCheckboxes}
          showActions={shouldShowActions}
          showSerialNumber={shouldShowSerialNumber}
          currentPage={getters.currentPage}
          pageSize={getters.pageSize}
          selectedRows={getters.selectedRows}
          onRowClick={handlers.onRowClick}
          onRowSelection={handlers.onRowSelection}
          onAllRowsSelection={handlers.onAllRowsSelection}
          onEdit={handlers.onEdit}
          onDuplicate={handlers.onDuplicate}
          onDelete={handlers.onDelete}
        />
      </div>

      {/* Pagination */}
      {showPagination && (
        <TablePagination
          currentPage={getters.currentPage}
          totalPages={getters.totalPages}
          pageSize={getters.pageSize}
          totalItems={getters.totalItems}
          selectedRowsCount={getters.selectedRows.length}
          onPageChange={handlers.onPageChange}
          onPageSizeChange={handlers.onPageSizeChange}
        />
      )}
    </div>
  )
}
