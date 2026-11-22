export default function LeadFilters({ action, q = "", status = "", statuses }) {
  return (
    <form method="GET" action={action} className="mb-6 flex flex-col gap-3 md:flex-row">
      <input
        type="search"
        name="q"
        defaultValue={q}
        placeholder="Search name, email, phone"
        className="min-h-11 flex-1 border border-navy/10 bg-white px-3 text-navy"
      />
      <select
        name="status"
        defaultValue={status}
        className="min-h-11 border border-navy/10 bg-white px-3 text-navy"
      >
        <option value="">All statuses</option>
        {statuses.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="min-h-11 bg-navy px-5 text-sm font-medium text-white"
      >
        Filter
      </button>
    </form>
  );
}
