"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

const PLAN_STORAGE_KEY = "tb_plan_svg_v1";

type Point = {
  id: string;
  label: string;
  x: number; // 0..1
  y: number; // 0..1
  imageUrl: string;
};

const INITIAL_POINTS: Point[] = [
  { id: "entrance", label: "Коридор", x: 0.22, y: 0.72, imageUrl: "https://picsum.photos/seed/hall/1200/800" },
  { id: "kitchen", label: "Кухня", x: 0.45, y: 0.62, imageUrl: "https://picsum.photos/seed/kitchen/1200/800" },
  { id: "room", label: "Кімната", x: 0.64, y: 0.40, imageUrl: "https://picsum.photos/seed/room/1200/800" },
  { id: "bath", label: "С/в", x: 0.34, y: 0.50, imageUrl: "https://picsum.photos/seed/bath/1200/800" },
];

export default function DemoPage() {
  const router = useRouter();

  const [planSrc, setPlanSrc] = useState<string>("/floorplan.png");
  const [points, setPoints] = useState<Point[]>(INITIAL_POINTS);
  const [activeId, setActiveId] = useState<string>(INITIAL_POINTS[0].id);
  const [editMode, setEditMode] = useState(false);

  // читаємо svg план з localStorage
  useEffect(() => {
    const svgText = localStorage.getItem(PLAN_STORAGE_KEY);
    if (!svgText) return;

    const encoded = encodeURIComponent(svgText).replace(/'/g, "%27").replace(/"/g, "%22");
    setPlanSrc(`data:image/svg+xml;charset=utf-8,${encoded}`);
  }, []);

  const active = useMemo(() => points.find((p) => p.id === activeId) ?? null, [points, activeId]);

  const activeIndex = useMemo(() => {
    if (!active) return -1;
    return points.findIndex((p) => p.id === active.id);
  }, [points, active]);

  const goPrev = () => {
    if (!active) return;
    const next = Math.max(0, activeIndex - 1);
    setActiveId(points[next].id);
  };

  const goNext = () => {
    if (!active) return;
    const next = Math.min(points.length - 1, activeIndex + 1);
    setActiveId(points[next].id);
  };

  const deletePoint = (id: string) => {
    setPoints((prev) => prev.filter((p) => p.id !== id));
    setActiveId((prevActive) => {
      if (prevActive !== id) return prevActive;
      const left = points.filter((p) => p.id !== id);
      return left[0]?.id ?? "";
    });
  };

  // Якщо немає точок — “порожній” стан (не падаємо)
  if (!active) {
    return (
      <main className="min-h-screen bg-zinc-950 text-zinc-50">
        <div className="mx-auto max-w-3xl px-6 py-10">
          <header className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">Demo</h1>
              <p className="mt-2 text-zinc-300">
                Тут поки <span className="text-zinc-100 font-medium">немає точок</span>.
                <br />
                <span className="text-zinc-100 font-medium">1)</span> Натисни{" "}
                <span className="text-zinc-100 font-medium">“Увімкнути Edit”</span>
                <br />
                <span className="text-zinc-100 font-medium">2)</span> Клікни по плану там, де хочеш поставити точку
                <br />
                <span className="text-zinc-100 font-medium">3)</span> ПКМ по точці — видалити (коли Edit ON)
              </p>
            </div>

            <button
              onClick={() => setEditMode(true)}
              className="rounded-xl border border-zinc-700 px-3 py-2 text-sm hover:bg-zinc-900"
            >
              Увімкнути Edit
            </button>
          </header>

          <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4">
            <div className="mb-3 text-sm text-zinc-300 flex items-center justify-between">
              <span>План</span>
              <button
                onClick={() => router.push("/builder")}
                className="rounded-xl border border-zinc-700 px-3 py-2 text-sm hover:bg-zinc-900"
              >
                ← Назад до редактора плану
              </button>
            </div>

            <div
              className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-800"
              onClick={(e) => {
                if (!editMode) return;

                const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;

                const id = `p-${Date.now()}`;
                setPoints([
                  {
                    id,
                    label: "Точка 1",
                    x,
                    y,
                    imageUrl: "https://picsum.photos/seed/new/1200/800",
                  },
                ]);
                setActiveId(id);
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={planSrc} alt="Floor plan" className="h-full w-full object-contain" draggable={false} />
            </div>

            <div className="mt-3 text-sm text-zinc-300">Порада: ПКМ по точці (коли Edit ON) — видалити.</div>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <header className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Tour Builder</h1>
            <p className="mt-1 text-zinc-300">
              Максимально простий редактор: план + точки + панель редагування.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            <button
              onClick={() => setEditMode((v) => !v)}
              className="rounded-xl border border-zinc-700 px-3 py-2 text-sm hover:bg-zinc-900"
            >
              Add Point: {editMode ? "ON" : "OFF"}
            </button>

            <button
              onClick={() => router.push("/builder")}
              className="rounded-xl border border-zinc-700 px-3 py-2 text-sm hover:bg-zinc-900"
            >
              ← План (редактор)
            </button>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Plan */}
          <section className="lg:col-span-2 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <div className="text-sm text-zinc-300">План</div>
                <div className="text-xs text-zinc-400">
                  ЛКМ по точці — вибрати • ПКМ по точці (в будь-якому режимі) — видалити
                </div>
              </div>
              <div className="text-xs text-zinc-400">Точок: {points.length}</div>
            </div>

            <div
              className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-800"
              onClick={(e) => {
                if (!editMode) return;

                const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;

                const id = `p-${Date.now()}`;
                setPoints((prev) => [
                  ...prev,
                  {
                    id,
                    label: `Точка ${prev.length + 1}`,
                    x,
                    y,
                    imageUrl: "https://picsum.photos/seed/new/1200/800",
                  },
                ]);
                setActiveId(id);
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={planSrc} alt="Floor plan" className="absolute inset-0 h-full w-full object-contain" draggable={false} />

              {points.map((p) => {
                const isActive = p.id === activeId;
                return (
                  <button
                    key={p.id}
                    onClick={(ev) => {
                      ev.stopPropagation();
                      setActiveId(p.id);
                    }}
                    onContextMenu={(ev) => {
                      ev.preventDefault();
                      ev.stopPropagation();
                      deletePoint(p.id);
                    }}
                    className={[
                      "absolute -translate-x-1/2 -translate-y-1/2 rounded-full",
                      "h-4 w-4 border-2 shadow",
                      isActive ? "bg-blue-500 border-blue-200" : "bg-blue-500 border-blue-200 opacity-80",
                    ].join(" ")}
                    style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%` }}
                    title={p.label}
                  />
                );
              })}
            </div>
          </section>

          {/* Right */}
          <aside className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4">
            <div className="text-sm text-zinc-300">Редактор</div>
            <div className="mt-1 text-xs text-zinc-400">Обери точку зліва або зі списку нижче.</div>

            <div className="mt-4 rounded-2xl border border-zinc-800 bg-zinc-950/40 p-3">
              <div className="flex items-center justify-between">
                <div className="text-xs text-zinc-400">Вибрана точка</div>
                <div className="text-xs text-zinc-400">
                  {activeIndex + 1} / {points.length}
                </div>
              </div>

              <div className="mt-3">
                <div className="text-xs text-zinc-400 mb-1">Назва</div>
                <input
                  value={active.label}
                  onChange={(e) => {
                    const v = e.target.value;
                    setPoints((prev) => prev.map((p) => (p.id === active.id ? { ...p, label: v } : p)));
                  }}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/40 px-3 py-2 text-sm outline-none focus:border-zinc-500"
                />
              </div>

              <div className="mt-3">
                <div className="text-xs text-zinc-400 mb-1">Image URL</div>
                <input
                  value={active.imageUrl}
                  onChange={(e) => {
                    const v = e.target.value;
                    setPoints((prev) => prev.map((p) => (p.id === active.id ? { ...p, imageUrl: v } : p)));
                  }}
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950/40 px-3 py-2 text-sm outline-none focus:border-zinc-500"
                />
              </div>

              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => deletePoint(active.id)}
                  className="flex-1 rounded-xl border border-red-900/60 bg-red-950/30 px-3 py-2 text-sm hover:bg-red-950/40"
                >
                  Видалити точку
                </button>
                <button
                  onClick={() => {
                    // mini-help
                    alert("Порада: Add Point ON → клік по плану додає точку. ПКМ по точці — видалити.");
                  }}
                  className="flex-1 rounded-xl border border-zinc-700 px-3 py-2 text-sm hover:bg-zinc-900"
                >
                  Порада
                </button>
              </div>

              <div className="mt-3 text-xs text-zinc-400">
                Координати: x={active.x.toFixed(3)}, y={active.y.toFixed(3)}
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-zinc-800 bg-zinc-950/40 p-3">
              <div className="text-xs text-zinc-400 mb-2">Превʼю</div>
              <div className="overflow-hidden rounded-xl border border-zinc-800 bg-black">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={active.imageUrl} alt={active.label} className="w-full h-auto block" />
              </div>
              <div className="mt-2 text-xs text-zinc-400">Пізніше замінимо на 360-режим.</div>
            </div>

            <div className="mt-4">
              <div className="text-xs text-zinc-400 mb-2">Список точок</div>
              <div className="space-y-2">
                {points.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setActiveId(p.id)}
                    className={[
                      "w-full rounded-xl border px-3 py-2 text-sm text-left flex items-center justify-between gap-3",
                      p.id === activeId ? "border-zinc-500 bg-white/5" : "border-zinc-800 hover:bg-zinc-900/50",
                    ].join(" ")}
                  >
                    <span className="truncate">{p.label}</span>
                    <span className="text-xs text-zinc-500">
                      {p.x.toFixed(2)}, {p.y.toFixed(2)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                onClick={goPrev}
                disabled={activeIndex <= 0}
                className="flex-1 rounded-xl border border-zinc-700 px-3 py-2 text-sm disabled:opacity-40 hover:bg-zinc-900"
              >
                ← Назад
              </button>
              <button
                onClick={goNext}
                disabled={activeIndex >= points.length - 1}
                className="flex-1 rounded-xl bg-white px-3 py-2 text-sm text-zinc-950 font-medium disabled:opacity-60 hover:opacity-90"
              >
                Вперед →
              </button>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}