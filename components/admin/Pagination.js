import Link from "next/link";

export default function Pagination({ page, pageSize, total, basePath, query = {} }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (pages <= 1) return null;

  function hrefFor(nextPage) {
    const params = new URLSearchParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    params.set("page", String(nextPage));
    return `${basePath}?${params.toString()}`;
  }

  return (
    <div className="mt-6 flex items-center justify-between text-sm">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} className="underline underline-offset-4">
          Previous
        </Link>
      ) : (
        <span className="text-navy/65">Previous</span>
      )}
      <span>
        Page {page} of {pages}
      </span>
      {page < pages ? (
        <Link href={hrefFor(page + 1)} className="underline underline-offset-4">
          Next
        </Link>
      ) : (
        <span className="text-navy/65">Next</span>
      )}
    </div>
  );
}
