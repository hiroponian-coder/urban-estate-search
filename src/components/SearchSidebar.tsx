"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, FormEvent } from "react";
import { Search } from "lucide-react";

const AREAS = ["すべて", "渋谷区", "新宿区", "目黒区", "世田谷区", "港区", "武蔵野市"];
const MAX_PRICES = [
    { label: "上限なし", value: "" },
    { label: "10万円以下", value: "100000" },
    { label: "15万円以下", value: "150000" },
    { label: "20万円以下", value: "200000" },
    { label: "25万円以下", value: "250000" },
    { label: "30万円以下", value: "300000" },
];
const FLOOR_PLANS = ["すべて", "1R/1K", "1LDK", "2LDK/2DK", "3LDK以上"];
const FEATURES_LIST = ["オートロック", "バス・トイレ別", "2階以上", "独立洗面台", "ペット相談可", "南向き", "角部屋"];

export default function SearchSidebar() {
    const router = useRouter();
    const searchParams = useSearchParams();

    // 初期値の取得
    const initialArea = searchParams.get("area") || "すべて";
    const initialMaxPrice = searchParams.get("maxPrice") || "";
    const initialFloorPlan = searchParams.get("floorPlan") || "すべて";
    const initialFeatures = searchParams.get("features") ? searchParams.get("features")!.split(",") : [];

    const [area, setArea] = useState(initialArea);
    const [maxPrice, setMaxPrice] = useState(initialMaxPrice);
    const [floorPlan, setFloorPlan] = useState(initialFloorPlan);
    const [features, setFeatures] = useState<string[]>(initialFeatures);

    const toggleFeature = (feature: string) => {
        if (features.includes(feature)) {
            setFeatures(features.filter((f) => f !== feature));
        } else {
            setFeatures([...features, feature]);
        }
    };

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();

        if (area !== "すべて") params.set("area", area);
        if (maxPrice !== "") params.set("maxPrice", maxPrice);
        if (floorPlan !== "すべて") params.set("floorPlan", floorPlan);
        if (features.length > 0) params.set("features", features.join(","));

        // クエリを付与してトップページへ遷移（サーバーで再フェッチされる）
        router.push(`/?${params.toString()}`);
    };

    // 検索条件をリセットする
    const handleReset = () => {
        setArea("すべて");
        setMaxPrice("");
        setFloorPlan("すべて");
        setFeatures([]);
        router.push("/");
    };

    return (
        <form onSubmit={handleSearch} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 sticky top-24">
            <h2 className="font-bold text-lg mb-6 flex items-center gap-2 text-slate-800 border-b border-slate-100 pb-4">
                <Search className="w-5 h-5 text-indigo-600" />
                条件で絞り込む
            </h2>

            <div className="space-y-6">
                {/* エリア */}
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">エリア</label>
                    <select
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 text-slate-700 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all"
                    >
                        {AREAS.map((a) => (
                            <option key={a} value={a}>{a}</option>
                        ))}
                    </select>
                </div>

                {/* 家賃上限 */}
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">家賃（管理費込）</label>
                    <select
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 text-slate-700 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all"
                    >
                        {MAX_PRICES.map((p) => (
                            <option key={p.label} value={p.value}>{p.label}</option>
                        ))}
                    </select>
                </div>

                {/* 間取り */}
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">間取り</label>
                    <select
                        value={floorPlan}
                        onChange={(e) => setFloorPlan(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 text-slate-700 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all"
                    >
                        {FLOOR_PLANS.map((f) => (
                            <option key={f} value={f}>{f}</option>
                        ))}
                    </select>
                </div>

                {/* こだわり条件（チェックボックス群） */}
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-3">こだわり条件</label>
                    <div className="flex flex-col gap-2.5">
                        {FEATURES_LIST.map((feature) => (
                            <label key={feature} className="flex items-center gap-2 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    checked={features.includes(feature)}
                                    onChange={() => toggleFeature(feature)}
                                    className="w-4 h-4 text-indigo-600 bg-slate-100 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                                />
                                <span className="text-sm text-slate-600 group-hover:text-indigo-600 transition-colors">
                                    {feature}
                                </span>
                            </label>
                        ))}
                    </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-md shadow-indigo-200 transition-all"
                    >
                        この条件で検索
                    </button>
                    <button
                        type="button"
                        onClick={handleReset}
                        className="w-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 font-bold py-3 rounded-xl transition-all"
                    >
                        条件をクリア
                    </button>
                </div>
            </div>
        </form>
    );
}
