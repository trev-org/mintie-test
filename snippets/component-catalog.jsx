import { StatusPill } from "/snippets/status-pill.jsx";

const CATALOG_ITEMS = [
  {
    name: "CapabilityCallout",
    category: "Server-rendered",
    location: "react-components/overview.mdx",
    hooks: "None (plain props)",
    summary: "Static HTML template rendered in the initial server HTML.",
  },
  {
    name: "Counter",
    category: "Interactive",
    location: "react-components/inline-components.mdx",
    hooks: "useState",
    summary: "Inline MDX counter with configurable step size and reset.",
  },
  {
    name: "RateLimitCalculator",
    category: "Interactive",
    location: "react-components/inline-components.mdx",
    hooks: "useState, useMemo",
    summary: "Computes monthly request volume and burst ceilings live.",
  },
  {
    name: "ColorGenerator",
    category: "Interactive",
    location: "snippets/color-generator.jsx",
    hooks: "useState, useEffect, useRef",
    summary: "Reusable HSL palette builder with click-to-copy swatches.",
  },
  {
    name: "ComponentCatalog",
    category: "Nested snippet",
    location: "snippets/component-catalog.jsx",
    hooks: "useState, useMemo",
    summary: "Imports StatusPill directly and filters structured data.",
  },
  {
    name: "WorkflowStepper",
    category: "Interactive",
    location: "snippets/workflow-stepper.jsx",
    hooks: "useReducer, useCallback",
    summary: "Reducer-backed checklist with undo history and custom items.",
  },
  {
    name: "DeferredBenchmark",
    category: "Interactive",
    location: "snippets/deferred-benchmark.jsx",
    hooks: "useState, useEffect, useRef",
    summary: "Defers mounting heavy work until explicit user interaction.",
  },
];

const FILTERS = ["All", "Server-rendered", "Interactive", "Nested snippet"];

export const ComponentCatalog = ({ defaultFilter = "All" }) => {
  const [selectedFilter, setSelectedFilter] = useState(defaultFilter);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredItems = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      const matchesCategory =
        selectedFilter === "All" || item.category === selectedFilter;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.hooks.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [selectedFilter, searchTerm]);

  return (
    <div className="not-prose rounded-2xl border border-zinc-950/10 dark:border-white/10 bg-zinc-50/70 dark:bg-zinc-900/40 p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by rendering pattern">
          {FILTERS.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedFilter(filter)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors border ${
                  active
                    ? "bg-emerald-700 text-white border-emerald-700"
                    : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-950/10 dark:border-white/10 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <input
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search name or hook..."
          aria-label="Search components"
          className="w-full sm:w-56 rounded-lg border border-zinc-950/15 dark:border-white/15 bg-white dark:bg-zinc-950 px-3 py-1.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-600"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-zinc-950/10 dark:border-white/10 bg-white dark:bg-zinc-950/60">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-950/10 dark:border-white/10 text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            <tr>
              <th className="px-4 py-2.5 font-medium">Component</th>
              <th className="px-4 py-2.5 font-medium">Pattern</th>
              <th className="px-4 py-2.5 font-medium">Hooks</th>
              <th className="px-4 py-2.5 font-medium">Summary</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-950/10 dark:divide-white/10">
            {filteredItems.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-6 text-center text-sm text-zinc-500 dark:text-zinc-400"
                >
                  No components match your current filter.
                </td>
              </tr>
            ) : (
              filteredItems.map((item) => (
                <tr key={item.name} className="align-top">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100 whitespace-nowrap">
                    {item.name}
                    <div className="mt-0.5 font-sans font-normal text-[11px] text-zinc-500 dark:text-zinc-400">
                      {item.location}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <StatusPill status={item.category} />
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-zinc-600 dark:text-zinc-300 whitespace-nowrap">
                    {item.hooks}
                  </td>
                  <td className="px-4 py-3 text-xs text-zinc-700 dark:text-zinc-300">
                    {item.summary}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div
        aria-live="polite"
        className="text-xs text-zinc-600 dark:text-zinc-400"
      >
        Showing {filteredItems.length} of {CATALOG_ITEMS.length} showcase components
      </div>
    </div>
  );
};
