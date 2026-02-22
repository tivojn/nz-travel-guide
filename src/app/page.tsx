"use client";

import { useState } from "react";
import travelData from "@/data/travel-data.json";

/* ──── helpers ──── */
function Stars({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20" fill={i <= Math.round(rating) ? "#f59e0b" : "#d1d5db"}>
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="ml-1 text-sm text-sand-600">{rating}</span>
    </span>
  );
}

function PriceBadge({ price }: { price: string }) {
  const colors: Record<string, string> = {
    $: "bg-emerald-100 text-emerald-700",
    $$: "bg-teal-100 text-teal-700",
    $$$: "bg-amber-100 text-amber-700",
    $$$$: "bg-rose-100 text-rose-700",
  };
  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${colors[price] || "bg-gray-100 text-gray-600"}`}>
      {price}
    </span>
  );
}

function TagBadge({ tag }: { tag: string }) {
  return (
    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-600 text-white">
      {tag}
    </span>
  );
}

function MapEmbed({ name, className = "" }: { name: string; className?: string }) {
  const q = encodeURIComponent(name + " NZ");
  return (
    <iframe
      className={`w-full rounded-xl border-0 ${className}`}
      src={`https://maps.google.com/maps?q=${q}&z=14&output=embed`}
      height="220"
      loading="lazy"
      allowFullScreen
    />
  );
}

/* ──── Restaurant Card ──── */
function RestaurantCard({ r }: { r: typeof travelData.days[0]["restaurants"][0] }) {
  const [showMap, setShowMap] = useState(false);
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-sand-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
          <div>
            <h4 className="text-lg font-bold text-sand-900">{r.name}</h4>
            <p className="text-sm text-sand-500 mt-0.5">{r.cuisine}</p>
          </div>
          <div className="flex items-center gap-2">
            <PriceBadge price={r.price} />
            <TagBadge tag={r.tag} />
          </div>
        </div>

        <div className="flex items-center gap-3 mb-3">
          <Stars rating={r.rating} />
          <span className="text-xs text-sand-400">({r.reviews}条评价)</span>
        </div>

        <p className="text-sm text-sand-700 leading-relaxed mb-4">{r.description}</p>

        {/* Must try */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-teal-700 uppercase tracking-wider mb-2">🔥 必点推荐</p>
          <div className="flex flex-wrap gap-2">
            {r.mustTry.map((item, i) => (
              <span key={i} className="px-2.5 py-1 bg-sand-100 text-sand-700 rounded-lg text-sm">{item}</span>
            ))}
          </div>
        </div>

        {/* Details grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm mb-4">
          <div className="flex items-start gap-2">
            <span className="text-sand-400">💰</span>
            <span className="text-sand-600">{r.priceRange}</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-sand-400">🕐</span>
            <span className="text-sand-600">{r.hours}</span>
          </div>
          <div className="flex items-start gap-2 sm:col-span-2">
            <span className="text-sand-400">📍</span>
            <span className="text-sand-600">{r.address}</span>
          </div>
        </div>

        {/* Tip */}
        {r.tip && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-800 mb-4">
            💡 <strong>小贴士：</strong>{r.tip}
          </div>
        )}

        <button
          onClick={() => setShowMap(!showMap)}
          className="text-sm text-teal-600 hover:text-teal-700 font-medium transition-colors"
        >
          {showMap ? "收起地图 ▲" : "查看地图 ▼"}
        </button>
        {showMap && <div className="mt-3"><MapEmbed name={r.name} /></div>}
      </div>
    </div>
  );
}

/* ──── Hotel Card ──── */
function HotelCard({ h }: { h: typeof travelData.days[0]["hotels"][0] }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-sand-200 p-5 sm:p-6 hover:shadow-md transition-shadow">
      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
        <h4 className="text-lg font-bold text-sand-900">{h.name}</h4>
        <div className="flex items-center gap-2">
          <PriceBadge price={h.price} />
          <TagBadge tag={h.tag} />
        </div>
      </div>
      <div className="flex items-center gap-3 mb-3">
        <Stars rating={h.rating} />
        <span className="text-xs text-sand-400">({h.reviews}条评价)</span>
      </div>
      <p className="text-sm text-sand-700 leading-relaxed mb-3">{h.description}</p>
      <div className="flex flex-wrap gap-4 text-sm text-sand-600">
        <span>💰 {h.priceRange}</span>
        <span>📍 {h.address}</span>
      </div>
    </div>
  );
}

/* ──── Day Section ──── */
function DaySection({ day }: { day: typeof travelData.days[0] }) {
  const [priceFilter, setPriceFilter] = useState("all");
  const [ratingSort, setRatingSort] = useState(false);

  let restaurants = [...day.restaurants];
  if (priceFilter !== "all") restaurants = restaurants.filter((r) => r.price === priceFilter);
  if (ratingSort) restaurants.sort((a, b) => b.rating - a.rating);

  return (
    <section id={`day-${day.day}`} className="scroll-mt-20">
      {/* Day header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-14 h-14 rounded-2xl bg-teal-600 text-white flex items-center justify-center text-xl font-bold shrink-0">
          D{day.day}
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-sand-900">{day.title}</h2>
          <p className="text-sand-500 text-sm mt-1">🚗 {day.distance} · {day.driving}</p>
        </div>
      </div>

      <p className="text-sand-700 leading-relaxed mb-6 text-base">{day.description}</p>

      {/* Highlights */}
      <div className="flex flex-wrap gap-2 mb-8">
        {day.highlights.map((h, i) => (
          <span key={i} className="px-3 py-1.5 bg-teal-50 text-teal-700 rounded-full text-sm font-medium">
            {h}
          </span>
        ))}
      </div>

      {/* Hotels */}
      <h3 className="text-xl font-bold text-sand-800 mb-4 flex items-center gap-2">
        <span>🏨</span> 推荐住宿
      </h3>
      <div className="grid md:grid-cols-2 gap-4 mb-10">
        {day.hotels.map((h, i) => (
          <HotelCard key={i} h={h} />
        ))}
      </div>

      {/* Restaurants */}
      <h3 className="text-xl font-bold text-sand-800 mb-4 flex items-center gap-2">
        <span>🍽️</span> 推荐餐厅
      </h3>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <span className="text-sm text-sand-500">筛选：</span>
        {["all", "$", "$$", "$$$", "$$$$"].map((p) => (
          <button
            key={p}
            onClick={() => setPriceFilter(p)}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              priceFilter === p
                ? "bg-teal-600 text-white"
                : "bg-sand-100 text-sand-600 hover:bg-sand-200"
            }`}
          >
            {p === "all" ? "全部" : p}
          </button>
        ))}
        <button
          onClick={() => setRatingSort(!ratingSort)}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
            ratingSort ? "bg-amber-500 text-white" : "bg-sand-100 text-sand-600 hover:bg-sand-200"
          }`}
        >
          ⭐ 评分排序
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {restaurants.map((r, i) => (
          <RestaurantCard key={i} r={r} />
        ))}
      </div>
    </section>
  );
}

/* ──── Main Page ──── */
export default function Home() {
  const [activeDay, setActiveDay] = useState(1);
  const { practicalInfo } = travelData;

  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-sand-50/80 backdrop-blur-xl border-b border-sand-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <span className="font-bold text-sand-800">🇳🇿 NZ 自驾攻略</span>
          <div className="flex items-center gap-1 overflow-x-auto">
            {travelData.days.map((d) => (
              <a
                key={d.day}
                href={`#day-${d.day}`}
                onClick={() => setActiveDay(d.day)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeDay === d.day
                    ? "bg-teal-600 text-white"
                    : "text-sand-500 hover:text-sand-700 hover:bg-sand-100"
                }`}
              >
                D{d.day}
              </a>
            ))}
            <a href="#practical" className="px-3 py-1.5 rounded-full text-sm font-medium text-sand-500 hover:text-sand-700 hover:bg-sand-100 whitespace-nowrap">
              实用信息
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="relative overflow-hidden bg-gradient-to-br from-teal-800 via-teal-700 to-teal-900 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"}} />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
          <p className="text-teal-200 text-sm font-semibold tracking-widest uppercase mb-4">Road Trip Guide</p>
          <h1 className="text-4xl sm:text-6xl font-black leading-tight mb-4">
            新西兰北岛→南岛<br />
            <span className="text-teal-200">5天自驾攻略</span>
          </h1>
          <p className="text-lg sm:text-xl text-teal-100 max-w-2xl mb-8 leading-relaxed">
            Auckland to Queenstown · {travelData.totalDistance} · {travelData.totalDriving}驾驶时间
          </p>
          <div className="flex flex-wrap gap-4">
            {travelData.days.map((d) => (
              <a
                key={d.day}
                href={`#day-${d.day}`}
                onClick={() => setActiveDay(d.day)}
                className="group bg-white/10 backdrop-blur border border-white/20 rounded-2xl px-5 py-4 hover:bg-white/20 transition-all"
              >
                <div className="text-2xl font-bold">Day {d.day}</div>
                <div className="text-teal-200 text-sm">{d.title}</div>
                <div className="text-teal-300 text-xs mt-1">🚗 {d.distance}</div>
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Day sections */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="space-y-20 py-16">
          {travelData.days.map((day) => (
            <DaySection key={day.day} day={day} />
          ))}
        </div>

        {/* Practical Info */}
        <section id="practical" className="scroll-mt-20 pb-20">
          <h2 className="text-3xl font-bold text-sand-900 mb-8">📋 实用信息</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Ferry */}
            <div className="bg-white rounded-2xl shadow-sm border border-sand-200 p-6">
              <h3 className="text-lg font-bold text-sand-800 mb-3">⛴️ 渡轮信息</h3>
              <div className="space-y-2 text-sm text-sand-700">
                <p><strong>{practicalInfo.ferry.name}</strong></p>
                <p>🚢 {practicalInfo.ferry.route}</p>
                <p>⏱️ {practicalInfo.ferry.duration}</p>
                <p>💰 {practicalInfo.ferry.price}</p>
                <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mt-3 text-amber-800">
                  💡 {practicalInfo.ferry.tip}
                </div>
              </div>
            </div>

            {/* Driving */}
            <div className="bg-white rounded-2xl shadow-sm border border-sand-200 p-6">
              <h3 className="text-lg font-bold text-sand-800 mb-3">🚗 驾驶须知</h3>
              <ul className="space-y-2 text-sm text-sand-700">
                {practicalInfo.driving.tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-teal-500 mt-0.5">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            {/* General */}
            <div className="bg-white rounded-2xl shadow-sm border border-sand-200 p-6">
              <h3 className="text-lg font-bold text-sand-800 mb-3">ℹ️ 其他信息</h3>
              <div className="space-y-2 text-sm text-sand-700">
                <p>🌞 <strong>最佳季节：</strong>{practicalInfo.bestSeason}</p>
                <p>💱 <strong>货币：</strong>{practicalInfo.currency}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-sand-900 text-sand-400 py-8 text-center text-sm">
        <p>🇳🇿 新西兰自驾攻略 · Auckland → Queenstown · Made with ❤️</p>
      </footer>
    </div>
  );
}
