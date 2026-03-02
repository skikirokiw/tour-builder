"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const PLAN_STORAGE_KEY = "tb_plan_svg_v1";
const ROOMS_STORAGE_KEY = "tb_rooms_v1";

type Room = {
  id: string;
  name: string;
  // 0..1 координати на полотні
  x: number;
  y: number;
  w: number;
  h: number;
};

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

export default function BuilderPage() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [rooms, setRooms] = useState<Room[]>([
    { id: "r1", name: "Кухня", x: 0.18, y: 0.30, w: 0.22, h: 0.38 },
    { id: "r2", name: "Спальня", x: 0.42, y: 0.30, w: 0.22, h: 0.28 },
    { id: "r3", name: "Коридор", x: 0.44, y: 0.60, w: 0.12, h: 0.30 },
    { id: "r4", name: "Туалет", x: 0.60, y: 0.55, w: 0.12, h: 0.18 },
  ]);
  const [activeId, setActiveId] = useState<string>("r3");

  // drag/resize state
  const dragRef = useRef<
    | null
    | {
        mode: "move" | "resize";
        id: string;
        startX: number;
        startY: number;
        startRoom: Room;
      }
  >(null);

  // load from localStorage
  useEffect(() => {
    try {
      const rawRooms = localStorage.getItem(ROOMS_STORAGE_KEY);
      if (rawRooms) {
        const parsed = JSON.parse(rawRooms) as Room[];
        if (Array.isArray(parsed) && parsed.length) {
          setRooms(parsed);
          setActiveId(parsed[0].id);
        }
      }
    } catch {}
  }, []);

  const active = useMemo(() => rooms.find((r) => r.id === activeId) ?? null, [rooms, activeId]);

  function exportSvgText(): string {
    // fixed viewBox for stable export
    const vbW = 1000;
    const vbH = 700;

    const rects = rooms
      .map((r) => {
        const x = Math.round(r.x * vbW);
        const y = Math.round(r.y * vbH);
        const w = Math.round(r.w * vbW);
        const h = Math.round(r.h * vbH);
        const name = (r.name || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const stroke = r.id === activeId ? "#60a5fa" : "#a1a1aa";
        const fill = r.id === activeId ? "rgba(96,165,250,0.18)" : "rgba(255,255,255,0.04)";

        return `
<g>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" ry="18" fill="${fill}" stroke="${stroke}" stroke-width="3"/>
  <text x="${x + 16}" y="${y + 34}" fill="#e5e7eb" font-family="system-ui, -apple-system, Segoe UI, Roboto" font-size="18" font-weight="600">${name}</text>
</g>`;
      })
      .join("\n");

    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${vbW}" height="${vbH}" viewBox="0 0 ${vbW} ${vbH}">
  <rect x="0" y="0" width="${vbW}" height="${vbH}" fill="#2b2b2f"/>
  ${rects}
</svg>`;
  }

  function saveAll() {
    const svgText = exportSvgText();
    localStorage.setItem(PLAN_STORAGE_KEY, svgText);
    localStorage.setItem(ROOMS_STORAGE_KEY, JSON.stringify(rooms));
  }

  function addRoom() {
    const id = `r-${Date.now()}`;
    const next: Room = { id, name: "Нова кімната", x: 0.10, y: 0.10, w: 0.18, h: 0.18 };
    setRooms((prev) => [next, ...prev]);
    setActiveId(id);
  }

  function removeActive() {
    if (!active) return;
    const nextRooms = rooms.filter((r) => r.id !== active.id);
    setRooms(nextRooms);
    setActiveId(nextRooms[0]?.id ?? "");
  }

  function resetPos() {
    if (!active) return;
    setRooms((prev) =>
      prev.map((r) => (r.id === active.id ? { ...r, x: 0.10, y: 0.10, w: 0.18, h: 0.18 } : r))
    );
  }

  function onPointerDownRoom(e: React.PointerEvent, id: string, mode: "move" | "resize") {
    const el = containerRef.current;
    if (!el) return;

    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);

    const room = rooms.find((r) => r.id === id);
    if (!room) return;

    dragRef.current = {
      mode,
      id,
      startX: e.clientX,
      startY: e.clientY,
      startRoom: { ...room },
    };
    setActiveId(id);
  }

  function onPointerMove(e: React.PointerEvent) {
    const el = containerRef.current;
    const drag = dragRef.current;
    if (!el || !drag) return;

    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - drag.startX) / rect.width;
    const dy = (e.clientY - drag.startY) / rect.height;

    setRooms((prev) =>
      prev.map((r) => {
        if (r.id !== drag.id) return r;

        if (drag.mode === "move") {
          const nx = clamp01(drag.startRoom.x + dx);
          const ny = clamp01(drag.startRoom.y + dy);
          return { ...r, x: nx, y: ny };
        } else {
          const nw = clamp01(drag.startRoom.w + dx);
          const nh = clamp01(drag.startRoom.h + dy);
          return { ...r, w: Math.max(0.06, nw), h: Math.max(0.06, nh) };
        }
      })
    );
  }

  function onPointerUp() {
    dragRef.current = null;
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <header className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Крок 1: Намалюй план</h1>
            <p className="mt-2 text-zinc-300 max-w-2xl">
              Супер-простий редактор: кімнати — прямокутники. Перетягни кімнату або потягни за маленький
              квадратик справа-знизу, щоб змінити розмір. Потім натисни <b className="text-zinc-100">“Готово → до фото”</b>.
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
              onClick={() => {
                saveAll();
              }}
              className="rounded-xl border border-zinc-700 px-3 py-2 text-sm hover:bg-zinc-900"
            >
              Save
            </button>
            <button
              onClick={() => router.push("/demo")}
              className="rounded-xl border border-zinc-700 px-3 py-2 text-sm hover:bg-zinc-900"
            >
              Пропустити (до demo)
            </button>
            <button
              onClick={() => {
                saveAll();
                router.push("/demo");
              }}
              className="rounded-xl bg-white px-3 py-2 text-sm font-medium text-zinc-950 hover:opacity-90"
            >
              Готово → до фото
            </button>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Canvas */}
          <section className="lg:col-span-2 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4">
            <div className="mb-3 text-sm text-zinc-300">Полотно плану (SVG). Клік по кімнаті — вибрати.</div>

            <div
              ref={containerRef}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-800"
            >
              {/* SVG в DOM, щоб можна було серіалізувати (і щоб ти бачив точну верстку) */}
              <svg
                id="plan-svg"
                viewBox="0 0 1000 700"
                className="absolute inset-0 h-full w-full"
                style={{ background: "#2b2b2f" }}
              >
                {rooms.map((r) => {
                  const isActive = r.id === activeId;
                  const x = r.x * 1000;
                  const y = r.y * 700;
                  const w = r.w * 1000;
                  const h = r.h * 700;

                  return (
                    <g key={r.id} onPointerDown={(e) => onPointerDownRoom(e, r.id, "move")}>
                      <rect
                        x={x}
                        y={y}
                        width={w}
                        height={h}
                        rx={18}
                        ry={18}
                        fill={isActive ? "rgba(96,165,250,0.18)" : "rgba(255,255,255,0.04)"}
                        stroke={isActive ? "#60a5fa" : "#a1a1aa"}
                        strokeWidth={3}
                      />
                      <text
                        x={x + 16}
                        y={y + 34}
                        fill="#e5e7eb"
                        style={{ fontFamily: "system-ui, -apple-system, Segoe UI, Roboto", fontSize: 18, fontWeight: 600 }}
                        pointerEvents="none"
                      >
                        {r.name}
                      </text>

                      {/* Resize handle */}
                      <rect
                        x={x + w - 14}
                        y={y + h - 14}
                        width={10}
                        height={10}
                        rx={2}
                        ry={2}
                        fill={isActive ? "#60a5fa" : "#d4d4d8"}
                        stroke="rgba(0,0,0,0.2)"
                        strokeWidth={1}
                        style={{ cursor: "nwse-resize" }}
                        onPointerDown={(e) => onPointerDownRoom(e, r.id, "resize")}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
          </section>

          {/* Right panel */}
          <aside className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4">
            <div className="text-sm text-zinc-300">Кімнати</div>
            <div className="mt-1 text-xs text-zinc-400">Виділена кімната — редагується тут.</div>

            <div className="mt-4">
              <div className="text-xs text-zinc-400 mb-1">Назва</div>
              <input
                value={active?.name ?? ""}
                onChange={(e) => {
                  const v = e.target.value;
                  if (!active) return;
                  setRooms((prev) => prev.map((r) => (r.id === active.id ? { ...r, name: v } : r)));
                }}
                placeholder="Напр. Кухня"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950/40 px-3 py-2 text-sm outline-none focus:border-zinc-500"
              />
            </div>

            <div className="mt-3 flex gap-2">
              <button
                onClick={removeActive}
                className="flex-1 rounded-xl border border-red-900/60 bg-red-950/30 px-3 py-2 text-sm hover:bg-red-950/40"
              >
                Видалити
              </button>
              <button
                onClick={resetPos}
                className="flex-1 rounded-xl border border-zinc-700 px-3 py-2 text-sm hover:bg-zinc-900"
              >
                Reset pos
              </button>
            </div>

            <div className="mt-3 text-xs text-zinc-400">
              {active ? `x=${active.x.toFixed(3)} y=${active.y.toFixed(3)} w=${active.w.toFixed(3)} h=${active.h.toFixed(3)}` : "Нічого не вибрано"}
            </div>

            <div className="mt-5 text-xs text-zinc-400 mb-2">Список</div>
            <div className="space-y-2">
              {rooms.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setActiveId(r.id)}
                  className={[
                    "w-full rounded-xl border px-3 py-2 text-sm text-left",
                    r.id === activeId ? "border-zinc-500 bg-white/5" : "border-zinc-800 hover:bg-zinc-900/50",
                  ].join(" ")}
                >
                  {r.name}
                </button>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}