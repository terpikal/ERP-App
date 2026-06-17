import React from 'react';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Number of sibling pages around current. Default 1 */
  siblingCount?: number;
  /** Optional summary text shown on the left, e.g. "1–10 dari 42" */
  summary?: React.ReactNode;
  className?: string;
}

function range(start: number, end: number) {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

function getPages(page: number, pageCount: number, sibling: number): (number | 'dots')[] {
  const total = sibling * 2 + 5; // first, last, current, 2*sibling, 2*dots
  if (pageCount <= total) return range(1, pageCount);

  const left = Math.max(page - sibling, 2);
  const right = Math.min(page + sibling, pageCount - 1);
  const showLeftDots = left > 2;
  const showRightDots = right < pageCount - 1;

  const pages: (number | 'dots')[] = [1];
  if (showLeftDots) pages.push('dots');
  pages.push(...range(left, right));
  if (showRightDots) pages.push('dots');
  pages.push(pageCount);
  return pages;
}

/**
 * Pagination — kontrol halaman standar untuk DataTable.
 * Mendukung sibling pages, dots collapsing, dan summary slot.
 */
export function Pagination({
  page,
  pageCount,
  onPageChange,
  siblingCount = 1,
  summary,
  className,
}: PaginationProps) {
  if (pageCount <= 1) {
    return summary ? (
      <div className={cn('flex items-center justify-between text-xs text-muted-foreground', className)}>
        <div>{summary}</div>
      </div>
    ) : null;
  }

  const pages = getPages(page, pageCount, siblingCount);

  return (
    <div className={cn('flex items-center justify-between gap-3', className)}>
      <div className="text-xs text-muted-foreground">{summary}</div>
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label="Halaman sebelumnya"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        {pages.map((p, i) =>
          p === 'dots' ? (
            <span key={`d-${i}`} className="px-1 text-muted-foreground">
              <MoreHorizontal className="h-4 w-4" />
            </span>
          ) : (
            <Button
              key={p}
              variant={p === page ? 'default' : 'outline'}
              size="icon"
              className="h-8 w-8 font-semibold text-xs"
              onClick={() => onPageChange(p)}
              aria-current={p === page ? 'page' : undefined}
            >
              {p}
            </Button>
          ),
        )}
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
          aria-label="Halaman selanjutnya"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export default Pagination;