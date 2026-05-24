export default function ItemsTableSkeleton() {
  const skeletonRows = Array.from({ length: 10 });
  return (
    <>
      {skeletonRows.map((_, index) => (
        <tr key={index} className="bg-zinc-50 dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700/50">
          <td className="py-1 px-6">
            <div className="h-4 w-28 bg-zinc-200 dark:bg-zinc-700/50 rounded animate-pulse"></div>
          </td>
          <td className="py-1 px-4">
            <div className="h-4 w-20 bg-zinc-200 dark:bg-zinc-700/50 rounded animate-pulse"></div>
          </td>
          <td className="py-1 px-4">
            <div className="h-4 w-24 bg-zinc-200 dark:bg-zinc-700/50 rounded animate-pulse"></div>
          </td>
          <td className="py-1 px-4">
            <div className="h-4 w-12 bg-zinc-200 dark:bg-zinc-700/50 rounded animate-pulse"></div>
          </td>
          <td className="py-1 px-4">
            <div className="h-4 w-32 bg-zinc-200 dark:bg-zinc-700/50 rounded animate-pulse"></div>
          </td>
          <td className="py-1 px-4 space-y-2">
            <div className="h-4 w-32 bg-zinc-200 dark:bg-zinc-700/50 rounded animate-pulse"></div>
            <div className="h-4 w-24 bg-zinc-200 dark:bg-zinc-700/50 rounded animate-pulse"></div>
          </td>
          <td className="py-1 px-4">
            <div className="h-4 w-20 bg-zinc-200 dark:bg-zinc-700/50 rounded-lg animate-pulse"></div>
          </td>
          <td className="py-1 px-4">
            <div className="h-4 w-20 bg-zinc-200 dark:bg-zinc-700/50 rounded-lg animate-pulse"></div>
          </td>
        </tr>
      ))}
    </>
  );
}
