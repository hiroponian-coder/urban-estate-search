"use client";

import { useFavorites } from "@/hooks/useFavorites";
import { Heart } from "lucide-react";
import { MouseEvent } from "react";

type Props = {
    propertyId: string;
    size?: number;
};

export default function FavoriteButton({ propertyId, size = 5 }: Props) {
    const { isFavorite, toggleFavorite, isLoaded } = useFavorites();

    const handleClick = (e: MouseEvent) => {
        e.preventDefault(); // 親のリンク（next/link）遷移をキャンセルする
        e.stopPropagation();
        toggleFavorite(propertyId);
    };

    if (!isLoaded) return <div className={`w-${size} h-${size} opacity-0`} />;

    const active = isFavorite(propertyId);

    return (
        <button
            onClick={handleClick}
            aria-label="お気に入りに追加"
            className="p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm hover:bg-white hover:scale-110 transition-all border border-slate-100 group"
        >
            <Heart
                className={`w-${size} h-${size} transition-colors ${active
                        ? "fill-rose-500 text-rose-500"
                        : "text-slate-400 group-hover:text-rose-400"
                    }`}
            />
        </button>
    );
}
