import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

export default function Pagination({ currentPage, totalPage, onPageChange }) {
  const getPageNumbers = () => {
    const pages = [];

    if (totalPage <= 5) {
      for (let i = 1; i <= totalPage; i++) pages.push(i);
    } else {
      pages.push(1);

      if (currentPage > 3) pages.push("...");

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPage - 1, currentPage + 1);

      for (let i = start; i <= end; i++) pages.push(i);

      if (currentPage < totalPage - 2) pages.push("...");

      pages.push(totalPage);
    }
    return pages;
  };

  return (
    <div className="flex items-center gap-1">
      <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage <= 1} className="w-9 h-9 flex items-center justify-center rounded-lg border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-300 disabled:opacity-50 disabled:pointer-events-none cursor-pointer hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors">
        <IconChevronLeft size={20} />
      </button>

      {getPageNumbers().map((page, index) =>
        page === "..." ? (
          <span key={`dots-${index}`} className="w-9 h-9 flex items-center justify-center text-zinc-400">
            ...
          </span>
        ) : (
          <button
            key={`page-${page}`}
            onClick={() => onPageChange(page)}
            className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-colors cursor-pointer
              ${currentPage === page ? "bg-sky-700 text-white" : "text-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-700 hover:bg-zinc-300"}`}
          >
            {page}
          </button>
        ),
      )}
      <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage >= totalPage} className="w-9 h-9 flex items-center justify-center rounded-lg border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-300 disabled:opacity-50 disabled:pointer-events-none  hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors cursor-pointer">
        <IconChevronRight size={20} />
      </button>
    </div>
  );
}
