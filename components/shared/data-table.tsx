import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

export type Column<T> = {
  header: string
  accessor: keyof T | ((row: T) => React.ReactNode)
  className?: string
}

function getCellValue<T>(row: T, accessor: Column<T>["accessor"]): React.ReactNode {
  if (typeof accessor === "function") {
    return accessor(row)
  }
  const value = row[accessor]
  return value as React.ReactNode
}

export function DataTable<T extends { id?: string | number }>({
  columns,
  data,
  emptyMessage = "No data available.",
  className,
}: {
  columns: Column<T>[]
  data: T[]
  emptyMessage?: string
  className?: string
}) {
  return (
    <Table className={cn(className)}>
      <TableHeader>
        <TableRow>
          {columns.map((column) => (
            <TableHead key={column.header} className={column.className}>
              {column.header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.length === 0 ? (
          <TableRow>
            <TableCell
              colSpan={columns.length}
              className="h-24 text-center text-muted-foreground"
            >
              {emptyMessage}
            </TableCell>
          </TableRow>
        ) : (
          data.map((row, index) => (
            <TableRow key={(row as Record<string, unknown>).id as string ?? index}>
              {columns.map((column) => (
                <TableCell key={column.header} className={column.className}>
                  {getCellValue(row, column.accessor)}
                </TableCell>
              ))}
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  )
}
