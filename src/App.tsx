import { useState } from "react"
import { useWebHaptics } from "web-haptics/react"

const presetGroups = [
  { label: "Feedback", presets: ["success", "warning", "error"] },
  { label: "Impact", presets: ["light", "medium", "heavy"] },
  { label: "Feel", presets: ["soft", "rigid", "selection"] },
  { label: "Other", presets: ["nudge", "buzz"] },
] as const

function App() {
  const [debug, setDebug] = useState(true)
  const [intensity, setIntensity] = useState(0.5)
  const [customPattern, setCustomPattern] = useState("100, 50, 100")
  const { trigger, cancel, isSupported } = useWebHaptics({ debug })

  function handlePreset(name: string) {
    trigger(name, { intensity })
  }

  function handleCustom() {
    const nums = customPattern
      .split(",")
      .map((s) => Number(s.trim()))
      .filter((n) => !isNaN(n) && n > 0)
    if (nums.length > 0) trigger(nums, { intensity })
  }

  return (
    <div className="mx-auto min-h-screen max-w-md bg-zinc-950 px-4 py-8 text-zinc-100">
      <header className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Haptic</h1>
        <div className="mt-2 flex items-center gap-3">
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-medium ${
              isSupported ? "bg-emerald-900/50 text-emerald-400" : "bg-zinc-800 text-zinc-500"
            }`}
          >
            {isSupported ? "Vibration supported" : "Vibration not supported"}
          </span>
        </div>
      </header>

      <section className="mb-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold tracking-wider text-zinc-500 uppercase">Settings</h2>
        </div>
        <div className="space-y-4 rounded-xl bg-zinc-900 p-4">
          <label className="flex items-center justify-between">
            <span className="text-sm">Debug audio</span>
            <button
              onClick={() => setDebug(!debug)}
              className={`relative h-6 w-10 rounded-full transition-colors ${
                debug ? "bg-emerald-600" : "bg-zinc-700"
              }`}
            >
              <span
                className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition-transform ${
                  debug ? "translate-x-4" : ""
                }`}
              />
            </button>
          </label>
          <div>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-sm">Intensity</span>
              <span className="text-xs text-zinc-500 tabular-nums">{intensity.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              className="w-full accent-emerald-500"
            />
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-sm font-semibold tracking-wider text-zinc-500 uppercase">
          Presets
        </h2>
        <div className="space-y-4">
          {presetGroups.map((group) => (
            <div key={group.label}>
              <p className="mb-2 text-xs text-zinc-600">{group.label}</p>
              <div className="flex flex-wrap gap-2">
                {group.presets.map((name) => (
                  <button
                    key={name}
                    onClick={() => handlePreset(name)}
                    className="rounded-lg bg-zinc-900 px-3 py-2 text-sm transition-colors hover:bg-zinc-800 active:bg-zinc-700"
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-sm font-semibold tracking-wider text-zinc-500 uppercase">
          Custom pattern
        </h2>
        <div className="space-y-3 rounded-xl bg-zinc-900 p-4">
          <input
            type="text"
            value={customPattern}
            onChange={(e) => setCustomPattern(e.target.value)}
            placeholder="100, 50, 100"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-600 focus:border-emerald-600 focus:outline-none"
          />
          <p className="text-xs text-zinc-600">
            Comma-separated durations in ms (alternating on/off)
          </p>
          <div className="flex gap-2">
            <button
              onClick={handleCustom}
              className="flex-1 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium transition-colors hover:bg-emerald-500 active:bg-emerald-700"
            >
              Trigger
            </button>
            <button
              onClick={() => cancel()}
              className="rounded-lg bg-zinc-800 px-3 py-2 text-sm transition-colors hover:bg-zinc-700 active:bg-zinc-600"
            >
              Cancel
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
