import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';

export interface DataTableColumn<T> {
  /** Column header label */
  header: React.ReactNode;
  /** Cell renderer */
  cell: (row: T, index: number) => React.ReactNode;
  /** Optional className for the <TableHead> */
  headClassName?: string;
  /** Optional className for each <TableCell> in this column */
  cellClassName?: string;
  /** Align content */
  align?: 'left' | 'center' | 'right';
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  /** Stable key extractor */
  rowKey: (row: T, index: number) => string | number;
  /** Stagger animation delay per row (ms). Set 0 to disable. */
  staggerDelay?: number;
  /** Render when data is empty */
  emptyState?: React.ReactNode;
  /** Optional row click handler */
  onRowClick?: (row: T) => void;
  className?: string;
}

const alignMap = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
} as const;

/**
 * DataTable — opinionated table dengan staggered fade-in, header bold,
 * dan empty state slot. Untuk kebutuhan custom, pakai komponen Table mentah.
 */
export function DataTable<T>({
  columns,
  data,
  rowKey,
  staggerDelay = 40,
  emptyState,
  onRowClick,
  className,
}: DataTableProps<T>) {
  if (data.length === 0 && emptyState) {
    return <div className={className}>{emptyState}</div>;
  }

  return (
    <Table className={className}>
      <TableHeader>
        <TableRow className="bg-muted/50 hover:bg-muted/50">
          {columns.map((col, i) => (
            <TableHead
              key={i}
              className={cn('font-bold', col.align && alignMap[col.align], col.headClassName)}
            >
              {col.header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row, i) => (
          <TableRow
            key={rowKey(row, i)}
            className={cn('animate-fade-in', onRowClick && 'cursor-pointer')}
            style={{
              animationDelay: `${i * staggerDelay}ms`,
              animationFillMode: 'both',
            }}
            onClick={onRowClick ? () => onRowClick(row) : undefined}
          >
            {columns.map((col, j) => (
              <TableCell
                key={j}
                className={cn(col.align && alignMap[col.align], col.cellClassName)}
              >
                {col.cell(row, i)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default DataTable;