import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Property } from "@/lib/types";
import { MapPin, Train, Home as HomeIcon, CheckCircle2, ChevronRight, Share2, Heart } from "lucide-react";
import FavoriteButton from "@/components/FavoriteButton";

// Supabaseから特定IDの物件データを取得
async function getProperty(id: string) {
    const { data, error } = await supabase
        .from("properties")
        .select("*")
        .eq("id", id)
        .single();

    if (error || !data) {
        return null;
    }
    return data as Property;
}

export default async function PropertyDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const resolvedParams = await params;
    const property = await getProperty(resolvedParams.id);

    if (!property) {
        notFound();
    }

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
                            <li>
                                <Link href="/favorites" className="flex items-center gap-1 hover:text-rose-500 transition">
                                    <Heart className="w-4 h-4" /> お気に入り
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>
            </header>

            {/* パンくずリスト */}
            <div className="max-w-7xl mx-auto px-4 py-4 text-sm text-slate-500 flex items-center gap-2 flex-wrap">
                <Link href="/" className="hover:text-indigo-600 transition">ホーム</Link>
                <ChevronRight className="w-4 h-4" />
                <Link href="/" className="hover:text-indigo-600 transition">{property.area}の賃貸</Link>
                <ChevronRight className="w-4 h-4" />
                <span className="text-slate-800 font-medium truncate">{property.title}</span>
            </div>

            <main className="max-w-7xl mx-auto px-4">
                {/* タイトル＆アクション */}
                <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <span className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                                居住用賃貸
                            </span>
                            <span className="text-sm font-medium text-slate-500">
                                情報公開日: {new Date(property.created_at).toLocaleDateString("ja-JP")}
                            </span>
                        </div>
                        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
                            {property.title}
                        </h1>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 text-sm text-slate-600">
                            <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4 text-slate-400" />
                                {property.address}
                            </div>
                            <div className="flex items-center gap-1">
                                <Train className="w-4 h-4 text-slate-400" />
                                {property.access}
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3 w-full md:w-auto mt-4 md:mt-0">
                        <div className="flex-1 md:flex-none relative">
                            <FavoriteButton propertyId={property.id} size={6} />
                            <span className="absolute top-1/2 left-14 -translate-y-1/2 text-sm font-bold text-slate-700 pointer-events-none hidden md:block">
                                保存
                            </span>
                        </div>
                        <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-all">
                            <Share2 className="w-5 h-5" />
                            <span>共有</span>
                        </button>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* メインコンテンツ（左側） */}
                    <div className="lg:w-2/3 space-y-8">
                        {/* 画像ギャラリー */}
                        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                            <div className="relative w-full h-[300px] md:h-[500px] rounded-xl overflow-hidden mb-4">
                                <Image
                                    src={property.thumbnail_url}
                                    alt={property.title}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>
                            {property.images && property.images.length > 0 && (
                                <div className="grid grid-cols-4 gap-2 md:gap-4">
                                    {property.images.map((img, idx) => (
                                        <div key={idx} className="relative h-20 md:h-32 rounded-lg overflow-hidden cursor-pointer hover:opacity-80 transition-opacity border border-slate-200">
                                            <Image src={img} alt={`サブ画像 ${idx + 1}`} fill className="object-cover" />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* おすすめポイント */}
                        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h2 className="text-xl font-bold border-l-4 border-indigo-600 pl-4 mb-6">
                                おすすめポイント
                            </h2>
                            <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                                {property.description}
                            </p>
                        </section>

                        {/* こだわり条件 */}
                        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100">
                            <h2 className="text-xl font-bold border-l-4 border-indigo-600 pl-4 mb-6">
                                こだわり・設備
                            </h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4">
                                {property.features.map((feature, idx) => (
                                    <div key={idx} className="flex items-center gap-2 text-slate-700">
                                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                                        <span className="text-sm md:text-base">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* サイドバー（右側：価格・コンバージョン） */}
                    <div className="lg:w-1/3">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 sticky top-24">
                            <div className="mb-6 pb-6 border-b border-slate-100">
                                <div className="text-sm font-bold text-slate-500 mb-1">賃料（管理費等）</div>
                                <div className="text-4xl font-black text-rose-600 font-sans tracking-tight">
                                    {(property.price / 10000).toFixed(1)}<span className="text-lg font-medium ml-1 text-slate-600">万円</span>
                                    <span className="text-sm text-slate-500 font-normal ml-2">
                                        （{property.management_fee.toLocaleString()}円）
                                    </span>
                                </div>
                            </div>

                            {/* スペック表 */}
                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between items-center py-3 border-b border-slate-100 border-dashed">
                                    <span className="text-slate-500 font-medium">間取り</span>
                                    <span className="font-bold text-slate-800 text-lg">{property.floor_plan}</span>
                                </div>
                                <div className="flex justify-between items-center py-3 border-b border-slate-100 border-dashed">
                                    <span className="text-slate-500 font-medium">専有面積</span>
                                    <span className="font-bold text-slate-800">{property.size} ㎡</span>
                                </div>
                                <div className="flex justify-between items-center py-3 border-b border-slate-100 border-dashed">
                                    <span className="text-slate-500 font-medium">築年数</span>
                                    <span className="font-bold text-slate-800">築{property.age}年</span>
                                </div>
                                <div className="flex justify-between items-center py-3 border-b border-slate-100 border-dashed">
                                    <span className="text-slate-500 font-medium">所在階</span>
                                    <span className="font-bold text-slate-800">{property.floor}階</span>
                                </div>
                                <div className="flex justify-between items-center py-3 border-b border-slate-100 border-dashed">
                                    <span className="text-slate-500 font-medium">敷金 / 礼金</span>
                                    <span className="font-bold text-slate-800">1ヶ月 / 1ヶ月</span>
                                </div>
                            </div>

                            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg py-4 rounded-xl shadow-lg shadow-indigo-200 transition-all hover:-translate-y-1 mb-3">
                                空室状況をお問い合わせ
                            </button>
                            <p className="text-xs text-center text-slate-500">
                                ※このサイトはデモ用のため、実際の送信は行われません。
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
