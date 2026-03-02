"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Room = {
  id: string;
  name: string;
  x: number; // 0..1
  y: number; // 0..1
  w: number; // 0..1
  h: number; // 0..1
};

const PLAN_STORAGE_KEY = "tour_plan_v1";

function clamp01(n: number) {
  return Math.max(0, Math.min(1, n));
}

function uid(prefix = "r") {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

export default function PlanPage() {
  const router = useRouter();

  const [rooms, setRooms] = useState<Room[]>([
    { id: "r-1", name: "Коридор", x: 0.08, y: 0.62, w: 0.25, h: 0.25 },
    { id: "r-2", name: "Кухня", x: 0.36, y: 0.55, w: 0.28, h: 0.3 },
    { id: "r-3", name: "Кімната", x: 0.66, y: 0.25, w: 0.26, h: 0.35 },
    { id: "r-4", name: "С/в", x: 0.36, y: 0.28, w: 0.2, h: 0.22 },
  ]);

  const [selectedId, setSelectedId] = useState<string>("r-1");

  // drag state
  const [drag, setDrag] = useState<{
    id: string;
    startMouseX: number;
    startMouseY: number;
    startX: number;
    startY: number;
    mode: "move" | "resize";
    startW: number;
    startH: number;
  } | null>(null);

  const selected = useMemo(
    () => rooms.find((r) => r.id === selectedId) ?? rooms[0] ?? null,
    [rooms, selectedId]
  );

  useEffect(() => {
    // якщо є збережений план — можна підхопити (опційно)
    try {
      const raw = localStorage.getItem(PLAN_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.rooms) && parsed.rooms.length > 0) {
        setRooms(parsed.rooms);
        setSelectedId(parsed.rooms[0].id);
      }
    } catch {
      // ignore
    }
  }, []);

  const savePlan = () => {
    localStorage.setItem(
      PLAN_STORAGE_KEY,
      JSON.stringify({ version: 1, rooms }, null, 2)
    );
    alert("План збережено ✅");
  };

  const done = () => {
    savePlan();
    router.push("/demo");
  };

  const addRoom = () => {
    const id = uid("r");
    const newRoom: Room = {
      id,
      name: `Кімната ${rooms.length + 1}`,
      x: 0.1,
      y: 0.1,
      w: 0.25,
      h: 0.2,
    };
    setRooms((prev) => [...prev, newRoom]);
    setSelectedId(id);
  };

  const deleteRoom = (id: string) => {
    setRooms((prev) => prev.filter((r) => r.id !== id));
    if (selectedId === id) {
      const next = rooms.filter((r) => r.id !== id);
      setSelectedId(next[0]?.id ?? "");
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <header className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Крок 1: Намалюй план</h1>
            <p className="mt-1 text-zinc-300">
              Це супер-простий редактор: кімнати як прямокутники. Перетягни кімнату, 
              або потягни за маленький квадратик справа-знизу, щоб змінити розмір.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={addRoom}
              className="rounded-xl border border-zinc-700 px-3 py-2 text-sm hover:bg-zinc-900"
            >
              + Додати кімнату
            </button>
            <button
              onClick={savePlan}
              className="rounded-xl border border-zinc-700 px-3 py-2 text-sm hover:bg-zinc-900"
            >
              Save
            </button>
            <button
              onClick={done}
              className="rounded-xl bg-white px-3 py-2 text-sm text-zinc-950 font-medium hover:opacity-90"
            >
              Готово → до фото
            </button>
            <Link
              href="/demo"
              className="rounded-xl border border-zinc-700 px-3 py-2 text-sm hover:bg-zinc-900"
            >
              Пропустити (до demo)
            </Link>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Canvas */}
          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4">
            <div className="mb-3 text-sm text-zinc-300">
              Полотно плану (SVG). Клік по кімнаті — вибрати.
            </div>

            <div
              className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-800"
              onMouseMove={(e) => {
                if (!drag) return;

                const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
                const mx = (e.clientX - rect.left) / rect.width;
                const my = (e.clientY - rect.top) / rect.height;

                const dx = mx - drag.startMouseX;
                const dy = my - drag.startMouseY;

                setRooms((prev) =>
                  prev.map((r) => {
                    if (r.id !== drag.id) return r;

                    if (drag.mode === "move") {
                      return {
                        ...r,
                        x: clamp01(drag.startX + dx),
                        y: clamp01(drag.startY + dy),
                      };
                    }

                    // resize
                    return {
                      ...r,
                      w: clamp01(Math.max(0.05, drag.startW + dx)),
                      h: clamp01(Math.max(0.05, drag.startH + dy)),
                    };
                  })
                );
              }}
              onMouseUp={() => setDrag(null)}
              onMouseLeave={() => setDrag(null)}
            >
              <svg viewBox="0 0 1000 750" className="h-full w-full">
                <rect x="0" y="0" width="1000" height="750" fill="transparent" />

                {rooms.map((r) => {
                  const isSelected = r.id === selectedId;
                  const x = r.x * 1000;
                  const y = r.y * 750;
                  const w = r.w * 1000;
                  const h = r.h * 750;

                  return (
                    <g
                      key={r.id}
                      onMouseDown={(ev) => {
                        ev.preventDefault();
                        setSelectedId(r.id);

                        // move
                        const rect = (ev.currentTarget.ownerSVGElement as SVGSVGElement).getBoundingClientRect();
                        const mx = (ev.clientX - rect.left) / rect.width;
                        const my = (ev.clientY - rect.top) / rect.height;

                        setDrag({
                          id: r.id,
                          mode: "move",
                          startMouseX: mx,
                          startMouseY: my,
                          startX: r.x,
                          startY: r.y,
                          startW: r.w,
                          startH: r.h,
                        });
                      }}
                      style={{ cursor: "move" }}
                    >
                      <rect
                        x={x}
                        y={y}
                        width={w}
                        height={h}
                        rx="18"
                        fill={isSelected ? "rgba(59,130,246,0.25)" : "rgba(255,255,255,0.06)"}
                        stroke={isSelected ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.25)"}
                        strokeWidth="2"
                      />
                      <text x={x + 16} y={y + 28} fill="rgba(255,255,255,0.9)" fontSize="18">
                        {r.name}
                      </text>

                      {/* resize handle */}
                      <rect
                        x={x + w - 16}
                        y={y + h - 16}
                        width="12"
                        height="12"
                        rx="3"
                        fill={isSelected ? "rgba(59,130,246,0.9)" : "rgba(255,255,255,0.5)"}
                        onMouseDown={(ev) => {
                          ev.preventDefault();
                          ev.stopPropagation();
                          setSelectedId(r.id);

                          const rect = (ev.currentTarget.ownerSVGElement as SVGSVGElement).getBoundingClientRect();
                          const mx = (ev.clientX - rect.left) / rect.width;
                          const my = (ev.clientY - rect.top) / rect.height;

                          setDrag({
                            id: r.id,
                            mode: "resize",
                            startMouseX: mx,
                            startMouseY: my,
                            startX: r.x,
                            startY: r.y,
                            startW: r.w,
                            startH: r.h,
                          });
                        }}
                        style={{ cursor: "nwse-resize" }}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
          </section>

          {/* Right panel */}
          <aside className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4">
            <div className="mb-2 text-sm text-zinc-300">Кімнати</div>
            <div className="text-xs text-zinc-400">
              Виділена кімната — редагується тут.
            </div>

            {!selected ? (
              <div className="mt-4 rounded-2xl border border-zinc-800 bg-zinc-950/40 p-4 text-sm text-zinc-300">
                Нема кімнат. Додай “+ Додати кімнату”.
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <label className="block">
                  <div className="mb-1 text-xs text-zinc-400">Назва</div>
                  <input
                    value={selected.name}
                    onChange={(e) =>
                      setRooms((prev) =>
                        prev.map((r) =>
                          r.id === selected.id ? { ...r, name: e.target.value } : r
                        )
                      )
                    }
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm outline-none focus:border-zinc-400"
                    placeholder="Напр: Кухня"
                  />
                </label>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => deleteRoom(selected.id)}
                    className="rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-200 hover:bg-red-500/15"
                  >
                    Видалити
                  </button>
                  <button
                    onClick={() => {
                      // швидкий “вирівняти”
                      setRooms((prev) =>
                        prev.map((r) =>
                          r.id === selected.id
                            ? { ...r, x: 0.1, y: 0.1, w: 0.25, h: 0.2 }
                            : r
                        )
                      );
                    }}
                    className="rounded-xl border border-zinc-700 px-3 py-2 text-sm hover:bg-zinc-900"
                  >
                    Reset pos
                  </button>
                </div>

                <div className="text-xs text-zinc-400">
                  x={selected.x.toFixed(3)} y={selected.y.toFixed(3)} w={selected.w.toFixed(3)} h={selected.h.toFixed(3)}
                </div>

                <div className="mt-4">
                  <div className="mb-2 text-sm text-zinc-300">Список</div>
                  <div className="space-y-2">
                    {rooms.map((r) => (
                      <button
                        key={r.id}
                        onClick={() => setSelectedId(r.id)}
                        className={[
                          "w-full rounded-xl border px-3 py-2 text-left text-sm",
                          r.id === selectedId
                            ? "border-white/60 bg-white/10"
                            : "border-zinc-800 bg-zinc-950/40 hover:bg-zinc-900/40",
                        ].join(" ")}
                      >
                        {r.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}