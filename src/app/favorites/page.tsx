"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { Property } from "@/lib/types";
import { useFavorites } from "@/hooks/useFavorites";
import { Home as HomeIcon, MapPin, Train, HeartCrack } from "lucide-react";
import FavoriteButton from "@/components/FavoriteButton";

export default function FavoritesPage() {
    const { favorites, isLoaded } = useFavorites();
    const [properties, setProperties] = useState<Property[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchFavorites() {
            if (!isLoaded) return;
            if (favorites.length === 0) {
                setProperties([]);
                setLoading(false);
                return;
            }

            // お気に入りID配列に合致する物件を一括取得
            const { data, error } = await supabase
                .from("properties")
                .select("*")
                .in("id", favorites)
                .order("created_at", { ascending: false });

            if (!error && data) {
                setProperties(data as Property[]);
            }
            setLoading(false);
        }

        fetchFavorites();
    }, [favorites, isLoaded]);

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
            {/* 簡易ヘッダー */}
            <header className="bg-white border-b sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <HomeIcon className="w-6 h-6 text-indigo-600" />
                        <span className="font-bold text-xl tracking-tight text-slate-800">
                            UrbanEstate <span className="text-indigo-600">Search</span>
                        </span>
                    </Link>
                    <nav>
                        <ul className="flex gap-6 text-sm font-medium">
                            <li><Link href="/" className="hover:text-indigo-600 transition">物件を探す</Link></li>
                        </ul>
                    </nav>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 py-8">
                <h1 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-2 border-b border-slate-200 pb-4">
                    保存したお気に入り物件
                    <span className="text-sm font-medium bg-slate-100 text-slate-600 px-3 py-1 rounded-full ml-2">
                        {favorites.length}件
                    </span>
                </h1>

                {!isLoaded || loading ? (
                    <div className="text-center py-20 text-slate-500">読み込み中...</div>
                ) : properties.length === 0 ? (
                    <div className="bg-white p-12 rounded-2xl border border-slate-100 text-center flex flex-col items-center justify-center">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                            <HeartCrack className="w-8 h-8 text-slate-300" />
                        </div>
                        <h2 className="text-lg font-bold text-slate-700 mb-2">お気に入りの物件がありません</h2>
                        <p className="text-slate-500 mb-6">気になる物件を見つけて、ハートマークをタップして保存しましょう。</p>
                        <Link
                            href="/"
                            className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-sm hover:bg-indigo-700 transition"
                        >
                            物件を探しに行く
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {properties.map((property) => (
                            <Link
                                href={`/properties/${property.id}`}
                                key={property.id}
                                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 flex flex-col h-full relative"
                            >
                                <div className="relative h-48 w-full overflow-hidden shrink-0">
                                    <Image src={property.thumbnail_url} alt={property.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <div className="absolute top-3 right-3 z-10">
                                        <FavoriteButton propertyId={property.id} />
                                    </div>
                                </div>

                                <div className="p-5 flex flex-col flex-grow">
                                    <h2 className="text-lg font-bold text-slate-800 mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                                        {property.title}
                                    </h2>
                                    <div className="text-xl font-black text-rose-600 mb-3">
                                        {(property.price / 10000).toFixed(1)}万円
                                    </div>
                                    <div className="space-y-1 text-xs text-slate-600 mb-4 flex-grow">
                                        <div className="flex items-center gap-1"><MapPin className="w-3 h-3 text-slate-400" /><span className="truncate">{property.address}</span></div>
                                        <div className="flex items-center gap-1"><Train className="w-3 h-3 text-slate-400" /><span className="truncate">{property.access}</span></div>
                                    </div>
                                    <div className="flex justify-between text-xs text-slate-500 border-t border-slate-100 pt-3 mt-auto">
                                        <span>{property.floor_plan}</span>
                                        <span>{property.size}㎡</span>
                                        <span>築{property.age}年</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
