const HeavyComputationPanel = ({ sampleSize, onLifecycle }) => {
  const [result, setResult] = useState(null);

  useEffect(() => {
    onLifecycle("Mounted heavy panel — computing samples");

    const start = performance.now();
    const bars = [];
    const buckets = 12;
    const step = Math.floor(sampleSize / buckets);

    for (let i = 1; i <= buckets; i += 1) {
      const n = step * i;
      let total = 0;
      for (let j = 1; j <= n; j += 1) {
        total += Math.sqrt(j);
      }
      bars.push({
        label: `${Math.round(n / 1000)}k`,
        value: Math.round(total),
      });
    }

    const elapsedMs = Math.max(0.1, Number((performance.now() - start).toFixed(2)));
    setResult({ bars, elapsedMs });

    return () => {
      onLifecycle("Unmounted heavy panel — cleaned up effect");
    };
  }, [sampleSize, onLifecycle]);

  if (!result) {
    return (
      <div className="rounded-xl border border-zinc-950/10 dark:border-white/10 bg-white dark:bg-zinc-950/60 p-4 text-xs text-zinc-500">
        Computing...
      </div>
    );
  }

  const maxValue = result.bars[result.bars.length - 1].value || 1;

  return (
    <div className="rounded-xl border border-emerald-600/30 bg-white dark:bg-zinc-950/60 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">
          Cumulative work across {sampleSize.toLocaleString()} iterations
        </span>
        <span className="font-mono text-emerald-700 dark:text-emerald-400">
          Computed in {result.elapsedMs} ms
        </span>
      </div>

      <div className="flex items-end gap-1.5 h-28 pt-2">
        {result.bars.map((bar) => {
          const heightPct = Math.max(8, Math.round((bar.value / maxValue) * 100));
          return (
            <div key={bar.label} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
              <div
                className="w-full rounded-t bg-emerald-600/80 dark:bg-emerald-500/80 transition-all duration-200"
                style={{ height: `${heightPct}%` }}
                title={`n=${bar.label}: ${bar.value.toLocaleString()}`}
              />
              <span className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
                {bar.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const DeferredBenchmark = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [sampleSize, setSampleSize] = useState(60000);
  const [logs, setLogs] = useState([
    "Initial page load skipped heavy computation.",
  ]);
  const mountCountRef = useRef(0);

  const handleLifecycle = useCallback((message) => {
    const timestamp = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    setLogs((prev) => [`[${timestamp}] ${message}`, ...prev].slice(0, 4));
  }, []);

  const toggleMount = () => {
    setIsMounted((prev) => {
      if (!prev) {
        mountCountRef.current += 1;
      }
      return !prev;
    });
  };

  return (
    <div className="not-prose rounded-2xl border border-zinc-950/10 dark:border-white/10 bg-zinc-50/70 dark:bg-zinc-900/40 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={toggleMount}
            className="rounded-lg bg-emerald-700 px-3.5 py-1.5 text-sm font-medium text-white hover:bg-emerald-600 transition-colors"
          >
            {isMounted ? "Unmount heavy panel" : "Mount heavy panel"}
          </button>

          <label className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300">
            <span>Iterations</span>
            <select
              value={sampleSize}
              onChange={(e) => setSampleSize(Number.parseInt(e.target.value, 10))}
              className="rounded-lg border border-zinc-950/15 dark:border-white/15 bg-white dark:bg-zinc-950 px-2 py-1 text-xs text-zinc-900 dark:text-zinc-100"
            >
              <option value={30000}>30,000</option>
              <option value={60000}>60,000</option>
              <option value={120000}>120,000</option>
            </select>
          </label>
        </div>

        <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
          Mounts this session: {mountCountRef.current}
        </span>
      </div>

      {isMounted ? (
        <HeavyComputationPanel
          sampleSize={sampleSize}
          onLifecycle={handleLifecycle}
        />
      ) : (
        <div className="rounded-xl border border-dashed border-zinc-950/20 dark:border-white/20 p-5 text-center text-sm text-zinc-600 dark:text-zinc-400">
          Panel is unmounted. Click <strong>Mount heavy panel</strong> to run the
          computation on demand.
        </div>
      )}

      <div
        aria-live="polite"
        className="rounded-xl border border-zinc-950/10 dark:border-white/10 bg-white dark:bg-zinc-950/60 p-3 space-y-1"
      >
        <div className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Lifecycle log
        </div>
        {logs.map((entry, idx) => (
          <div
            key={`${entry}-${idx}`}
            className="font-mono text-xs text-zinc-700 dark:text-zinc-300"
          >
            {entry}
          </div>
        ))}
      </div>
    </div>
  );
};
