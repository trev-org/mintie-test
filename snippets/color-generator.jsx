export const ColorGenerator = () => {
  const [hue, setHue] = useState(158);
  const [saturation, setSaturation] = useState(84);
  const [lightness, setLightness] = useState(30);
  const [colors, setColors] = useState([]);
  const [copiedColor, setCopiedColor] = useState("");
  const timeoutRef = useRef(null);

  useEffect(() => {
    const nextColors = [];
    for (let i = 0; i < 5; i += 1) {
      const stepLightness = Math.max(10, Math.min(90, lightness - 20 + i * 10));
      nextColors.push(`hsl(${hue}, ${saturation}%, ${stepLightness}%)`);
    }
    setColors(nextColors);
  }, [hue, saturation, lightness]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const copyToClipboard = (color) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(color)
        .then(() => {
          setCopiedColor(color);
          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
          }
          timeoutRef.current = setTimeout(() => {
            setCopiedColor("");
          }, 1800);
        })
        .catch(() => {
          setCopiedColor("");
        });
    }
  };

  return (
    <div className="not-prose rounded-2xl border border-zinc-950/10 dark:border-white/10 bg-zinc-50/70 dark:bg-zinc-900/40 p-5 space-y-5">
      <div className="space-y-3">
        <label className="block text-sm font-medium text-zinc-800 dark:text-zinc-200">
          <div className="flex items-center justify-between mb-1.5">
            <span>Hue</span>
            <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
              {hue}°
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="360"
            value={hue}
            onChange={(e) => setHue(Number.parseInt(e.target.value, 10))}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right,
                hsl(0, ${saturation}%, ${lightness}%),
                hsl(60, ${saturation}%, ${lightness}%),
                hsl(120, ${saturation}%, ${lightness}%),
                hsl(180, ${saturation}%, ${lightness}%),
                hsl(240, ${saturation}%, ${lightness}%),
                hsl(300, ${saturation}%, ${lightness}%),
                hsl(360, ${saturation}%, ${lightness}%))`,
            }}
          />
        </label>

        <label className="block text-sm font-medium text-zinc-800 dark:text-zinc-200">
          <div className="flex items-center justify-between mb-1.5">
            <span>Saturation</span>
            <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
              {saturation}%
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={saturation}
            onChange={(e) => setSaturation(Number.parseInt(e.target.value, 10))}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right,
                hsl(${hue}, 0%, ${lightness}%),
                hsl(${hue}, 50%, ${lightness}%),
                hsl(${hue}, 100%, ${lightness}%))`,
            }}
          />
        </label>

        <label className="block text-sm font-medium text-zinc-800 dark:text-zinc-200">
          <div className="flex items-center justify-between mb-1.5">
            <span>Lightness</span>
            <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
              {lightness}%
            </span>
          </div>
          <input
            type="range"
            min="10"
            max="90"
            value={lightness}
            onChange={(e) => setLightness(Number.parseInt(e.target.value, 10))}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right,
                hsl(${hue}, ${saturation}%, 10%),
                hsl(${hue}, ${saturation}%, 50%),
                hsl(${hue}, ${saturation}%, 90%))`,
            }}
          />
        </label>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {colors.map((color, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => copyToClipboard(color)}
            title={`Copy ${color}`}
            aria-label={`Copy swatch ${color}`}
            className="group relative h-16 rounded-xl border border-black/10 dark:border-white/10 transition-transform hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-emerald-600"
            style={{ backgroundColor: color }}
          >
            <span className="sr-only">{color}</span>
          </button>
        ))}
      </div>

      <div
        aria-live="polite"
        className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-600 dark:text-zinc-400"
      >
        <span>
          Base color: hsl({hue}, {saturation}%, {lightness}%)
        </span>
        <span className="text-emerald-700 dark:text-emerald-400">
          {copiedColor ? `Copied ${copiedColor}` : "Click any swatch to copy"}
        </span>
      </div>
    </div>
  );
};
