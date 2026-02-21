// properties テーブルにダミーデータを投入するためのシーディングスクリプト
import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { resolve } from 'path';

// .env.localファイルを読み込む
dotenv.config({ path: resolve(process.cwd(), '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('エラー: .env.local に NEXT_PUBLIC_SUPABASE_URL と SUPABASE_SERVICE_ROLE_KEY を設定してください。');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const dummyProperties = [
    {
        title: 'アーバンレジデンス渋谷',
        price: 125000,
        management_fee: 10000,
        area: '渋谷区',
        address: '東京都渋谷区神南1-2-3',
        access: '渋谷駅 徒歩5分',
        floor_plan: '1LDK',
        size: 40.5,
        age: 5,
        floor: 3,
        features: ['オートロック', 'バス・トイレ別', '独立洗面台', '宅配ボックス', '2階以上'],
        thumbnail_url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800',
        images: [
            'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=800'
        ],
        description: '渋谷駅から徒歩5分の好立地。設備充実の築浅マンションです。オートロック・宅配ボックス完備でセキュリティも安心。'
    },
    {
        title: 'グランドタワー新宿',
        price: 250000,
        management_fee: 20000,
        area: '新宿区',
        address: '東京都新宿区西新宿8-1-1',
        access: '西新宿駅 徒歩2分 / 新宿駅 徒歩10分',
        floor_plan: '2LDK',
        size: 65.0,
        age: 12,
        floor: 25,
        features: ['オートロック', 'タワーマンション', 'コンシェルジュ', 'システムキッチン', '南向き'],
        thumbnail_url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800',
        images: [
            'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800'
        ],
        description: '高層階からの夜景が魅力のタワーマンション。広々とした2LDKでファミリーにもおすすめです。'
    },
    {
        title: 'メゾン・ド・目黒',
        price: 98000,
        management_fee: 5000,
        area: '目黒区',
        address: '東京都目黒区下目黒2-4-5',
        access: '目黒駅 徒歩12分',
        floor_plan: '1K',
        size: 25.0,
        age: 20,
        floor: 1,
        features: ['最上階', '角部屋', '室内洗濯機置場'],
        thumbnail_url: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=800',
        images: [
            'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=800'
        ],
        description: '落ち着いた住環境が魅力の目黒エリア。角部屋で日当たり良好です。初めての一人暮らしに最適です。'
    },
    {
        title: 'パークサイド吉祥寺',
        price: 180000,
        management_fee: 8000,
        area: '武蔵野市',
        address: '東京都武蔵野市吉祥寺南町1-1-1',
        access: '吉祥寺駅 徒歩3分',
        floor_plan: '2DK',
        size: 50.2,
        age: 15,
        floor: 4,
        features: ['オートロック', '追い焚き機能', '角部屋', '南向き', 'ペット相談可'],
        thumbnail_url: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&q=80&w=800',
        images: [
            'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&q=80&w=800'
        ],
        description: '井の頭公園至近の閑静な住宅街。人気の吉祥寺エリアでペットと一緒に暮らせる貴重な物件です。'
    },
    {
        title: 'スカイビュー世田谷',
        price: 145000,
        management_fee: 12000,
        area: '世田谷区',
        address: '東京都世田谷区三軒茶屋2-2-2',
        access: '三軒茶屋駅 徒歩7分',
        floor_plan: '1LDK',
        size: 42.0,
        age: 2,
        floor: 8,
        features: ['オートロック', '新築', 'システムキッチン', '浴室乾燥機', '2階以上'],
        thumbnail_url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
        images: [
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800'
        ],
        description: '人気の三軒茶屋エリアに建つ築浅マンション。最上階の角部屋で、開放感のある眺望が楽しめます。'
    },
    {
        title: 'リバーサイド中目黒',
        price: 210000,
        management_fee: 15000,
        area: '目黒区',
        address: '東京都目黒区上目黒3-3-3',
        access: '中目黒駅 徒歩4分',
        floor_plan: '2LDK',
        size: 60.5,
        age: 8,
        floor: 5,
        features: ['オートロック', 'デザイナーズ', '角部屋', 'カウンターキッチン'],
        thumbnail_url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800',
        images: [
            'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800'
        ],
        description: '目黒川沿いのデザイナーズマンション。春にはお部屋から桜並木が一望できる特等席です。充実の設備で快適な暮らしをサポート。'
    },
    {
        title: 'シティテラス品川',
        price: 168000,
        management_fee: 10000,
        area: '港区',
        address: '東京都港区港南4-4-4',
        access: '品川駅 徒歩11分',
        floor_plan: '1LDK',
        size: 45.0,
        age: 6,
        floor: 12,
        features: ['オートロック', 'タワーマンション', '浴室乾燥機', '南向き'],
        thumbnail_url: 'https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80&w=800',
        images: [
            'https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80&w=800'
        ],
        description: '再開発が進む品川ベイエリアの築浅物件。都心へのアクセスも良好で、テレワークにも適した静かな環境です。'
    },
    {
        title: 'ヴィラ初台',
        price: 85000,
        management_fee: 6000,
        area: '渋谷区',
        address: '東京都渋谷区本町2-8-8',
        access: '初台駅 徒歩8分',
        floor_plan: '1R',
        size: 22.5,
        age: 18,
        floor: 2,
        features: ['オートロック', 'バス・トイレ別', 'ロフト付き'],
        thumbnail_url: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=800',
        images: [
            'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=800'
        ],
        description: '新宿・渋谷へ自転車圏内の好立地。高い天井とロフト空間が魅力のワンルームです。初めてのお一人暮らしに。'
    },
    {
        title: 'グランフォート恵比寿',
        price: 320000,
        management_fee: 25000,
        area: '渋谷区',
        address: '東京都渋谷区恵比寿南3-5-5',
        access: '恵比寿駅 徒歩5分 / 代官山駅 徒歩8分',
        floor_plan: '3LDK',
        size: 85.0,
        age: 10,
        floor: 15,
        features: ['オートロック', 'コンシェルジュ', 'ペット相談可', '南向き', 'システムキッチン'],
        thumbnail_url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800',
        images: [
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800'
        ],
        description: '恵比寿と代官山を庭にする贅沢なロケーション。広々としたリビングと充実の収納で、ファミリー層から人気の高い物件です。'
    },
    {
        title: 'ハイツ下北沢',
        price: 115000,
        management_fee: 5000,
        area: '世田谷区',
        address: '東京都世田谷区北沢2-6-6',
        access: '下北沢駅 徒歩4分',
        floor_plan: '1K',
        size: 28.0,
        age: 14,
        floor: 3,
        features: ['角部屋', '独立洗面台', '最上階'],
        thumbnail_url: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=800',
        images: [
            'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=800'
        ],
        description: 'カルチャーの街、下北沢の中心地に位置する物件。角部屋で通風良好です。駅近で生活至便な環境。'
    }
];

async function seedProperties() {
    console.log('Seeding dummy properties to Supabase...');

    try {
        // 重複を防ぐため、一度既存の全データを削除する
        const { error: deleteError } = await supabase
            .from('properties')
            .delete()
            .neq('id', '00000000-0000-0000-0000-000000000000');

        if (deleteError) {
            console.error('Error cleaning existing properties:', deleteError);
            throw deleteError;
        }

        const { data, error } = await supabase
            .from('properties')
            .insert(dummyProperties)
            .select();

        if (error) {
            console.error('Error inserting properties:', error);
            throw error;
        }

        console.log(`Successfully added ${data.length} dummy properties.`);
    } catch (err) {
        console.error('Seeding failed:', err);
    }
}

seedProperties();
