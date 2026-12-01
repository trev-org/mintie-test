export const StatusPill = ({ status }) => {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${
        status === "Server-rendered"
          ? "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30"
          : status === "Interactive"
            ? "bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-500/30"
            : status === "Nested snippet"
              ? "bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30"
              : "bg-zinc-500/15 text-zinc-800 dark:text-zinc-300 border-zinc-500/30"
      }`}
    >
      {status}
    </span>
  );
};
