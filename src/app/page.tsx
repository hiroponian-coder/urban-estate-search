import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { Property } from "@/lib/types";
import { MapPin, Train, Home as HomeIcon, Heart } from "lucide-react";
import SearchSidebar from "@/components/SearchSidebar";
import FavoriteButton from "@/components/FavoriteButton";

type SearchParams = {
  area?: string;
  maxPrice?: string;
  floorPlan?: string;
  features?: string;
};

// Supabaseから物件データを取得する関数（サーバーサイド実行）
async function getProperties(params: SearchParams) {
  let query = supabase
    .from("properties")
    .select("*")
    .order("created_at", { ascending: false });

  if (params.area && params.area !== "すべて") {
    query = query.eq("area", params.area);
  }
  if (params.maxPrice) {
    query = query.lte("price", parseInt(params.maxPrice));
  }
  if (params.floorPlan && params.floorPlan !== "すべて") {
    if (params.floorPlan === "1R/1K") {
      query = query.in("floor_plan", ["1R", "1K"]);
    } else if (params.floorPlan === "2LDK/2DK") {
      query = query.in("floor_plan", ["2LDK", "2DK"]);
    } else if (params.floorPlan === "3LDK以上") {
      query = query.in("floor_plan", ["3LDK", "4LDK", "3DK", "4DK"]); // 簡易対応
    } else {
      query = query.eq("floor_plan", params.floorPlan);
    }
  }
  if (params.features) {
    const featureArray = params.features.split(",");
    query = query.contains("features", featureArray);
  }

  const { data, error } = await query;

  if (error) {
    console.error("物件データの取得に失敗しました:", error);
    return [];
  }
  return data as Property[];
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedParams = await searchParams;

  const parsedParams: SearchParams = {
    area: typeof resolvedParams.area === 'string' ? resolvedParams.area : undefined,
    maxPrice: typeof resolvedParams.maxPrice === 'string' ? resolvedParams.maxPrice : undefined,
    floorPlan: typeof resolvedParams.floorPlan === 'string' ? resolvedParams.floorPlan : undefined,
    features: typeof resolvedParams.features === 'string' ? resolvedParams.features : undefined,
  };

  const properties = await getProperties(parsedParams);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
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
              <li>
                <Link href="/favorites" className="flex items-center gap-1 hover:text-rose-500 transition">
                  <Heart className="w-4 h-4" /> お気に入り
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* 左側の検索サイドバー */}
          <aside className="lg:w-1/4">
            <SearchSidebar />
          </aside>

          {/* 右側の物件一覧 */}
          <div className="lg:w-3/4">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-indigo-600">
                新着物件一覧
              </h1>
              <span className="text-sm font-medium text-slate-500 bg-white px-3 py-1 rounded-full shadow-sm border border-slate-100">
                全 <span className="text-indigo-600 font-bold">{properties.length}</span> 件
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {properties.map((property) => (
                <Link
                  href={`/properties/${property.id}`}
                  key={property.id}
                  className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 flex flex-col h-full"
                >
                  <div className="relative h-56 w-full overflow-hidden shrink-0">
                    <Image
                      src={property.thumbnail_url}
                      alt={property.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* 新着やおすすめタグ */}
                    <div className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg z-10">
                      NEW
                    </div>
                    {/* お気に入りボタン */}
                    <div className="absolute top-3 right-3 z-10">
                      <FavoriteButton propertyId={property.id} />
                    </div>
                  </div>

                  <div className="p-5 flex flex-col flex-grow">
                    <h2 className="text-lg font-bold text-slate-800 mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                      {property.title}
                    </h2>

                    <div className="text-2xl font-black text-rose-600 mb-4 font-sans">
                      {(property.price / 10000).toFixed(1)}<span className="text-sm font-medium ml-1 text-slate-500">万円</span>
                      <span className="text-xs text-slate-400 font-normal ml-2 block mt-1">
                        管理費: {property.management_fee.toLocaleString()}円
                      </span>
                    </div>

                    <div className="space-y-2 text-sm text-slate-600 mb-4 flex-grow">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span className="truncate">{property.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Train className="w-4 h-4 text-slate-400" />
                        <span className="truncate">{property.access}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 py-3 border-t border-slate-100 mt-auto">
                      <div className="text-center">
                        <div className="text-xs text-slate-400 mb-1">間取り</div>
                        <div className="font-bold text-slate-700">{property.floor_plan}</div>
                      </div>
                      <div className="text-center border-l border-slate-100">
                        <div className="text-xs text-slate-400 mb-1">面積</div>
                        <div className="font-bold text-slate-700">{property.size}㎡</div>
                      </div>
                      <div className="text-center border-l border-slate-100">
                        <div className="text-xs text-slate-400 mb-1">築年数</div>
                        <div className="font-bold text-slate-700">築{property.age}年</div>
                      </div>
                    </div>

                    {/* こだわり条件タグ（3つまで表示） */}
                    <div className="flex flex-wrap gap-1 mt-4">
                      {property.features.slice(0, 3).map((feature, idx) => (
                        <span key={idx} className="text-[10px] font-medium bg-indigo-50 text-indigo-700 px-2 py-1 rounded">
                          {feature}
                        </span>
                      ))}
                      {property.features.length > 3 && (
                        <span className="text-[10px] font-medium bg-slate-50 text-slate-500 px-2 py-1 rounded">
                          +{property.features.length - 3}
                        </span>
                      )}
                    </div>

                  </div>
                </Link>
              ))}
            </div>

            {properties.length === 0 && (
              <div className="text-center py-20 bg-white rounded-xl border border-slate-100">
                <p className="text-slate-500">物件が見つかりませんでした。</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
