import { MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useRowActionsController, } from "../controllers"
import type { TableData, RowAction, RowActionsConfig } from "@/types"

interface RowActionsProps<T extends TableData> {
  // Controller-based props
  controller?: ReturnType<typeof useRowActionsController>

  // Required props
  row: T

  // Legacy props (for backward compatibility)
  actions?: RowAction[]
  onEdit?: (row: T) => void
  onDuplicate?: (row: T) => void
  onDelete?: (row: T) => void
  onCustomAction?: (action: RowAction, row: T) => void

  // Configuration
  config?: RowActionsConfig
  className?: string
}

export function RowActions<T extends TableData>({
  controller: externalController,
  row,
  // Legacy props
  actions: legacyActions,
  onEdit: legacyOnEdit,
  onDuplicate: legacyOnDuplicate,
  onDelete: legacyOnDelete,
  onCustomAction: legacyOnCustomAction,
  config,
  className,
}: RowActionsProps<T>) {
  // Create internal controller if not provided
  const internalController = useRowActionsController({
    row,
    customActions: legacyActions,
    config,
    onEdit: legacyOnEdit,
    onDuplicate: legacyOnDuplicate,
    onDelete: legacyOnDelete,
    onCustomAction: legacyOnCustomAction,
  })

  // Use external controller if provided, otherwise use internal
  const controller = externalController || internalController
  const { getters, handlers } = controller

  // Extract values from controller
  const { availableActions, hasActions } = getters
  const { onActionClick } = handlers

  if (!hasActions) {
    return null
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={`h-8 w-8 p-0 hover:bg-muted/50 text-muted-foreground hover:text-foreground ${className || ""}`}
          onClick={(e) => e.stopPropagation()}
        >
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-popover/95 backdrop-blur-sm border-border/50">
        {availableActions.map((action, index) => (
          <DropdownMenuItem
            key={index}
            className={`text-sm ${action.variant === "destructive" ? "text-destructive" : ""}`}
            onClick={() => onActionClick(action)}
            disabled={action.disabled}
          >
            {action.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
