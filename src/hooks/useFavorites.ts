"use client";

import { useState, useEffect } from "react";

// ローカルストレージを使って「お気に入り物件ID」の配列を管理するフック
export function useFavorites() {
    const [favorites, setFavorites] = useState<string[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // 初回マウント時にLocalStorageから読み込む
        const saved = localStorage.getItem("urban_estate_favorites");
        if (saved) {
            try {
                setFavorites(JSON.parse(saved));
            } catch (e) {
                console.error("お気に入りデータの読み込みに失敗しました", e);
            }
        }
        setIsLoaded(true);
    }, []);

    const toggleFavorite = (propertyId: string) => {
        setFavorites((prev) => {
            let newFavorites;
            if (prev.includes(propertyId)) {
                newFavorites = prev.filter((id) => id !== propertyId);
            } else {
                newFavorites = [...prev, propertyId];
            }
            localStorage.setItem("urban_estate_favorites", JSON.stringify(newFavorites));
            return newFavorites;
        });
    };

    const isFavorite = (propertyId: string) => {
        return favorites.includes(propertyId);
    };

    return { favorites, toggleFavorite, isFavorite, isLoaded };
}
