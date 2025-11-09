/**
 * DataTable Component
 * 
 * Accessible data table with sorting, pagination, and keyboard navigation.
 * 
 * @accessibility
 * - Semantic HTML: Uses proper table elements
 * - ARIA: Labels for sort buttons and pagination
 * - Keyboard: Sortable headers via Enter/Space
 * - Screen Reader: Announces sort state and pagination info
 * - Focus Management: Maintains focus context during operations
 * 
 * @keyboard
 * - Tab: Navigate through interactive elements
 * - Enter/Space: Sort columns
 * - Arrow keys: Navigate table cells (future enhancement)
 * 
 * @example
 * ```tsx
 * <DataTable
 *   columns={[
 *     { key: 'name', label: 'Name', sortable: true },
 *     { key: 'date', label: 'Date', sortable: true },
 *     { key: 'status', label: 'Status' }
 *   ]}
 *   data={patients}
 *   onSort={(key, direction) => console.log(key, direction)}
 * />
 * ```
 */

import { cn } from '@/lib/utils';
import { ReactNode, useState } from 'react';
import { ArrowUp, ArrowDown, ChevronsUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface Column<T = any> {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
  render?: (value: any, row: T) => ReactNode;
}

export interface DataTableProps<T = any> {
  columns: Column<T>[];
  data: T[];
  keyField?: string;
  sortBy?: string;
  sortDirection?: 'asc' | 'desc';
  onSort?: (key: string, direction: 'asc' | 'desc') => void;
  emptyMessage?: string;
  className?: string;
  pagination?: {
    currentPage: number;
    totalPages: number;
    pageSize: number;
    totalItems: number;
    onPageChange: (page: number) => void;
  };
}

type SortDirection = 'asc' | 'desc' | null;

export function DataTable<T = any>({
  columns,
  data,
  keyField = 'id',
  sortBy: controlledSortBy,
  sortDirection: controlledSortDirection,
  onSort,
  emptyMessage = 'No data available',
  className,
  pagination,
}: DataTableProps<T>) {
  const [internalSortBy, setInternalSortBy] = useState<string | null>(null);
  const [internalSortDirection, setInternalSortDirection] = useState<SortDirection>(null);

  const sortBy = controlledSortBy !== undefined ? controlledSortBy : internalSortBy;
  const sortDirection = controlledSortDirection !== undefined ? controlledSortDirection : internalSortDirection;

  const handleSort = (key: string) => {
    let newDirection: 'asc' | 'desc' = 'asc';
    
    if (sortBy === key) {
      newDirection = sortDirection === 'asc' ? 'desc' : 'asc';
    }

    if (onSort) {
      onSort(key, newDirection);
    } else {
      setInternalSortBy(key);
      setInternalSortDirection(newDirection);
    }
  };

  const getSortIcon = (columnKey: string) => {
    if (sortBy !== columnKey) {
      return <ChevronsUpDown className="h-4 w-4" aria-hidden="true" />;
    }
    return sortDirection === 'asc' ? (
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    ) : (
      <ArrowDown className="h-4 w-4" aria-hidden="true" />
    );
  };

  const getSortAriaLabel = (column: Column) => {
    if (sortBy === column.key) {
      const direction = sortDirection === 'asc' ? 'ascending' : 'descending';
      return `${column.label}, sorted ${direction}. Click to sort ${sortDirection === 'asc' ? 'descending' : 'ascending'}`;
    }
    return `${column.label}, not sorted. Click to sort ascending`;
  };

  return (
    <div className={cn('space-y-4', className)}>
      <div className="rounded-lg border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full" role="table">
            <thead className="border-b bg-muted/50">
              <tr role="row">
                {columns.map((column) => (
                  <th
                    key={column.key}
                    scope="col"
                    className={cn(
                      'px-4 py-3 text-left text-sm font-medium',
                      column.width
                    )}
                    style={column.width ? { width: column.width } : undefined}
                  >
                    {column.sortable ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSort(column.key)}
                        className="h-auto p-0 hover:bg-transparent font-medium"
                        aria-label={getSortAriaLabel(column)}
                      >
                        <span>{column.label}</span>
                        <span className="ml-2">{getSortIcon(column.key)}</span>
                      </Button>
                    ) : (
                      column.label
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.length === 0 ? (
                <tr role="row">
                  <td
                    colSpan={columns.length}
                    className="px-4 py-8 text-center text-muted-foreground"
                    role="cell"
                  >
                    {emptyMessage}
                  </td>
                </tr>
              ) : (
                data.map((row: any, rowIndex) => (
                  <tr
                    key={row[keyField] || rowIndex}
                    className="border-b last:border-0 hover:bg-muted/30 transition-colors"
                    role="row"
                  >
                    {columns.map((column) => (
                      <td
                        key={column.key}
                        className="px-4 py-3 text-sm"
                        role="cell"
                      >
                        {column.render
                          ? column.render(row[column.key], row)
                          : row[column.key]}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div
          className="flex items-center justify-between"
          role="navigation"
          aria-label="Pagination"
        >
          <div className="text-sm text-muted-foreground">
            Showing {((pagination.currentPage - 1) * pagination.pageSize) + 1} to{' '}
            {Math.min(pagination.currentPage * pagination.pageSize, pagination.totalItems)} of{' '}
            {pagination.totalItems} results
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => pagination.onPageChange(pagination.currentPage - 1)}
              disabled={pagination.currentPage === 1}
              aria-label="Previous page"
            >
              Previous
            </Button>
            
            <div className="flex gap-1" role="list" aria-label="Page numbers">
              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={page === pagination.currentPage ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => pagination.onPageChange(page)}
                  aria-label={`Page ${page}`}
                  aria-current={page === pagination.currentPage ? 'page' : undefined}
                  className="min-w-[2.5rem]"
                >
                  {page}
                </Button>
              ))}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => pagination.onPageChange(pagination.currentPage + 1)}
              disabled={pagination.currentPage === pagination.totalPages}
              aria-label="Next page"
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
