import type { ReactNode } from "react"

// Base table data structure
export interface TableData {
  id: string
  [key: string]: any
}

// Column definition for the table
export interface TableColumn<T = TableData> {
  key: string
  title: string
  width?: string
  sortable?: boolean
  filterable?: boolean
  render?: (value: any, row: T) => ReactNode
  className?: string
}

// Sort configuration
export interface SortConfig {
  key: string
  direction: "asc" | "desc"
}

// Filter configuration
export interface FilterConfig {
  [key: string]: string | string[]
}

// Table state
export interface TableState<T = TableData> {
  data: T[]
  filteredData: T[]
  selectedRows: string[]
  currentPage: number
  pageSize: number
  totalPages: number
  sortConfig: SortConfig | null
  filters: FilterConfig
  searchQuery: string
  loading: boolean
}

// Table actions
export interface TableActions<T = TableData> {
  setData: (data: T[]) => void
  setSelectedRows: (rows: string[]) => void
  setCurrentPage: (page: number) => void
  setPageSize: (size: number) => void
  setSortConfig: (config: SortConfig | null) => void
  setFilters: (filters: FilterConfig) => void
  setSearchQuery: (query: string) => void
  setLoading: (loading: boolean) => void
  toggleRowSelection: (rowId: string) => void
  toggleAllRowsSelection: () => void
  resetFilters: () => void
}

// Task-specific types based on the image
export interface TaskData extends TableData {
  id: string
  taskId: string
  description: string
  status: "In Progress" | "Backlog" | "Todo" | "Done" | "Cancelled"
  priority: "High" | "Medium" | "Low"
  type: "Documentation" | "Bug" | "Feature"
}

// Filter option interface
export interface FilterOption {
  value: string
  label: string
  count?: number
  variant?: string
}

// Row action interface
export interface RowAction {
  label: string
  onClick: () => void
  variant?: "default" | "destructive"
  disabled?: boolean
}

// Table action types
export interface ITableActionData {
  target: {
    value: string
  }
}
