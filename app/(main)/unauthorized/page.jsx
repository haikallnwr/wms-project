import Image from "next/image";
import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <div className="h-screen pt-16 flex justify-center px-4">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-6">
          <Image
            src="/asset-unauthorized.svg"
            alt="Unauthorized Access"
            width={300}
            height={300}
            priority
          />
        </div>
        <h1 className="text-4xl font-bold text-zinc-800 dark:text-zinc-100 mb-2">
          Access Denied
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8">
          Oops! You don&apos;t have access to this page.
          This section is restricted to authorized administrators only.
        </p>
        <Link
          href="/home"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-sky-700 text-white text-sm font-medium hover:bg-zinc-700 dark:hover:bg-zinc-600 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
