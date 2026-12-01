const INITIAL_STEPS = [
  {
    id: "named-export",
    label: "Use named exports (export const MyComponent = ...)",
    done: true,
  },
  {
    id: "arrow-syntax",
    label: "Write snippet components with arrow function syntax",
    done: true,
  },
  {
    id: "pre-injected-hooks",
    label: "Call pre-injected React hooks without importing react",
    done: false,
  },
  {
    id: "accessible-live",
    label: "Add labels and aria-live announcements for dynamic updates",
    done: false,
  },
];

const INITIAL_STATE = {
  steps: INITIAL_STEPS,
  history: [],
  lastAction: "Loaded default checklist.",
};

const checklistReducer = (state, action) => {
  if (action.type === "toggle") {
    const target = state.steps.find((step) => step.id === action.id);
    if (!target) {
      return state;
    }
    const nextSteps = state.steps.map((step) =>
      step.id === action.id ? { ...step, done: !step.done } : step
    );
    return {
      steps: nextSteps,
      history: [...state.history, state.steps],
      lastAction: `${target.done ? "Unchecked" : "Completed"} "${target.label}".`,
    };
  }

  if (action.type === "add") {
    const label = action.label.trim();
    if (!label) {
      return state;
    }
    const nextSteps = [
      ...state.steps,
      { id: `custom-${Date.now()}`, label, done: false },
    ];
    return {
      steps: nextSteps,
      history: [...state.history, state.steps],
      lastAction: `Added "${label}".`,
    };
  }

  if (action.type === "undo") {
    if (state.history.length === 0) {
      return state;
    }
    const previousSteps = state.history[state.history.length - 1];
    return {
      steps: previousSteps,
      history: state.history.slice(0, -1),
      lastAction: "Reverted the last checklist change.",
    };
  }

  if (action.type === "reset") {
    return {
      steps: INITIAL_STEPS,
      history: [],
      lastAction: "Reset checklist to default state.",
    };
  }

  return state;
};

export const WorkflowStepper = () => {
  const [state, dispatch] = useReducer(checklistReducer, INITIAL_STATE);
  const [draft, setDraft] = useState("");

  const completedCount = useMemo(
    () => state.steps.filter((step) => step.done).length,
    [state.steps]
  );

  const percent = state.steps.length
    ? Math.round((completedCount / state.steps.length) * 100)
    : 0;

  const handleToggle = useCallback((id) => {
    dispatch({ type: "toggle", id });
  }, []);

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();
      if (!draft.trim()) {
        return;
      }
      dispatch({ type: "add", label: draft });
      setDraft("");
    },
    [draft]
  );

  return (
    <div className="not-prose rounded-2xl border border-zinc-950/10 dark:border-white/10 bg-zinc-50/70 dark:bg-zinc-900/40 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Component review checklist
          </div>
          <div className="text-xs text-zinc-600 dark:text-zinc-400">
            {completedCount} of {state.steps.length} checks complete ({percent}%)
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => dispatch({ type: "undo" })}
            disabled={state.history.length === 0}
            className="rounded-lg border border-zinc-950/15 dark:border-white/15 bg-white dark:bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            Undo ({state.history.length})
          </button>
          <button
            type="button"
            onClick={() => dispatch({ type: "reset" })}
            className="rounded-lg border border-zinc-950/15 dark:border-white/15 bg-white dark:bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div
          className="h-full rounded-full bg-emerald-600 transition-all duration-200"
          style={{ width: `${percent}%` }}
        />
      </div>

      <ul className="space-y-2">
        {state.steps.map((step) => (
          <li key={step.id}>
            <label className="flex items-center gap-3 rounded-xl border border-zinc-950/10 dark:border-white/10 bg-white dark:bg-zinc-950/60 px-3.5 py-2.5 cursor-pointer hover:border-emerald-600/50 transition-colors">
              <input
                type="checkbox"
                checked={step.done}
                onChange={() => handleToggle(step.id)}
                className="h-4 w-4 rounded accent-emerald-600 cursor-pointer"
              />
              <span
                className={`text-sm ${
                  step.done
                    ? "line-through text-zinc-400 dark:text-zinc-500"
                    : "text-zinc-800 dark:text-zinc-200"
                }`}
              >
                {step.label}
              </span>
            </label>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a custom review check..."
          aria-label="Add a custom review check"
          className="flex-1 rounded-lg border border-zinc-950/15 dark:border-white/15 bg-white dark:bg-zinc-950 px-3 py-1.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-600"
        />
        <button
          type="submit"
          className="rounded-lg bg-emerald-700 px-4 py-1.5 text-sm font-medium text-white hover:bg-emerald-600 transition-colors"
        >
          Add check
        </button>
      </form>

      <div
        aria-live="polite"
        className="text-xs font-mono text-zinc-600 dark:text-zinc-400"
      >
        Status: {state.lastAction}
      </div>
    </div>
  );
};
