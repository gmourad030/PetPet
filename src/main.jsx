import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowLeft,
  BadgeCheck,
  BarChart3,
  Bell,
  BriefcaseBusiness,
  Building2,
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  Home,
  Info,
  MapPin,
  Menu,
  PawPrint,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  Tag,
  TrendingUp,
  X
} from 'lucide-react';
import './styles.css';

const categories = ['全部', '動物醫院', '寵物美容', '寵物旅館', '寵物用品店', '寵物安親 / 日托'];
const sortOptions = ['推薦排序', '評分最高', '距離最近', '預約數最多'];

const businessDefaultImages = {
  動物醫院: 'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1000&q=80',
  寵物美容: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1000&q=80',
  寵物旅館: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=80',
  寵物用品店: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=1000&q=80',
  '寵物安親 / 日托': 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1000&q=80'
};

const categoryImages = {
  動物醫院: [
    'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1000&q=80'
  ],
  寵物美容: [
    'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1000&q=80'
  ],
  寵物旅館: [
    'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=1000&q=80'
  ],
  寵物用品店: [
    'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=1000&q=80'
  ],
  '寵物安親 / 日托': [
    'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=1000&q=80'
  ]
};

const petAssetByName = {
  柴犬: 'https://commons.wikimedia.org/wiki/Special:FilePath/Taka_Shiba.jpg',
  柯基犬: 'https://commons.wikimedia.org/wiki/Special:FilePath/Welsh_Pembroke_Corgi.jpg',
  貴賓犬: 'https://commons.wikimedia.org/wiki/Special:FilePath/Full_attention_%288067543690%29.jpg',
  黃金獵犬: 'https://commons.wikimedia.org/wiki/Special:FilePath/Golden_Retriever_Dukedestiny01_drvd.jpg',
  拉布拉多: 'https://commons.wikimedia.org/wiki/Special:FilePath/Labrador_on_Quantock_%282175262184%29.jpg',
  米克斯犬: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mongrel_1.jpg',
  哈士奇: 'https://commons.wikimedia.org/wiki/Special:FilePath/Husky_L.jpg',
  博美犬: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pomeranian.JPG',
  法國鬥牛犬: 'https://commons.wikimedia.org/wiki/Special:FilePath/2008-07-28_Dog_at_Frolick_Field.jpg',
  馬爾濟斯: 'https://commons.wikimedia.org/wiki/Special:FilePath/Maltese_600.jpg',
  英國短毛貓: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mystica_from_British_Empire_Cattery.jpg',
  美國短毛貓: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jewelkatz_Romeo_Of_Stalker-Bars.jpg',
  布偶貓: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ragdoll_from_Gatil_Ragbelas.jpg',
  暹羅貓: 'https://commons.wikimedia.org/wiki/Special:FilePath/Siam_lilacpoint.jpg',
  波斯貓: 'https://commons.wikimedia.org/wiki/Special:FilePath/Persialainen.jpg',
  橘貓: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cat_November_2010-1a.jpg',
  緬因貓: 'https://commons.wikimedia.org/wiki/Special:FilePath/Maine_Coon_cat_by_Tomitheos.JPG',
  挪威森林貓: 'https://commons.wikimedia.org/wiki/Special:FilePath/Norwegian_Forest_Cat_in_snow_%28closeup%29.jpg',
  曼赤肯貓: 'https://commons.wikimedia.org/wiki/Special:FilePath/Longhairedmunchkin.jpg',
  米克斯貓: 'https://commons.wikimedia.org/wiki/Special:FilePath/Domestic_short-haired_cat_face.jpg',
  邊境牧羊犬: 'https://commons.wikimedia.org/wiki/Special:FilePath/Border_Collie_600.jpg',
  吉娃娃: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chihuahua1_bvdb.jpg'
};

const serviceByCategory = {
  動物醫院: ['基礎健檢', '疫苗施打', '牙科檢查', '高齡照護', '皮膚諮詢'],
  寵物美容: ['基礎洗澡', '造型修剪', '深層除毛', '貓咪美容', '護毛 SPA'],
  寵物旅館: ['犬貓住宿', '日間托育', '照片回報', '餵藥協助', '接送加購'],
  寵物用品店: ['飼料選購', '用品包搭配', '貓砂訂閱', '零食推薦', '聯盟導購'],
  '寵物安親 / 日托': ['半日安親', '全日安親', '社交遊戲', '散步服務', '行為觀察']
};

const cityPrefixes = {
  台北: ['台北市大安區', '台北市信義區', '台北市松山區', '台北市內湖區', '台北市中山區'],
  新北: ['新北市板橋區', '新北市永和區', '新北市新店區', '新北市三重區', '新北市淡水區'],
  桃園: ['桃園市中壢區', '桃園市桃園區', '桃園市青埔區'],
  台中: ['台中市西區', '台中市北屯區', '台中市南屯區'],
  台南: ['台南市東區', '台南市安平區', '台南市中西區'],
  高雄: ['高雄市左營區', '高雄市鼓山區', '高雄市苓雅區']
};

const businessSpecs = [
  ['happy-vet', '幸福動物醫院', '動物醫院', '台北', 4.8, 0.8, true, true, '新客基礎健檢 85 折'],
  ['safe-vet', '安心動物醫院', '動物醫院', '台北', 4.9, 2.8, true, true, '高齡犬貓健檢加贈報告諮詢'],
  ['river-vet', '河岸動物診療所', '動物醫院', '新北', 4.7, 4.2, true, false, '疫苗預約免掛號費'],
  ['sun-vet', '日光動物醫院', '動物醫院', '桃園', 4.6, 5.1, false, false, '幼犬幼貓健檢組合價'],
  ['harbor-vet', '港邊毛孩醫療中心', '動物醫院', '高雄', 4.5, 7.4, true, true, '口腔檢查組合價'],
  ['forest-vet', '森森動物醫院', '動物醫院', '台中', 4.8, 3.9, true, true, '心臟超音波諮詢優惠'],
  ['orange-vet', '橘光動物醫院', '動物醫院', '台南', 4.4, 6.8, false, false, '週三貓咪門診諮詢優惠'],
  ['north-vet', '北城犬貓診所', '動物醫院', '台北', 4.6, 1.9, true, false, '年度疫苗提醒服務'],
  ['green-vet', '綠芽動物照護中心', '動物醫院', '新北', 4.7, 5.9, true, true, '皮膚照護初診優惠'],
  ['wave-vet', '海線動物醫院', '動物醫院', '台中', 4.3, 8.1, false, false, '基礎血檢優惠'],
  ['fur-time', '毛孩時光寵物美容', '寵物美容', '台北', 4.7, 1.2, true, true, '首次造型修剪 9 折'],
  ['little-tail', '小尾巴寵物美容', '寵物美容', '新北', 4.4, 3.0, false, false, '洗澡加購護毛 7 折'],
  ['bubble-paws', '泡泡爪寵物沙龍', '寵物美容', '台北', 4.8, 2.2, true, true, '護毛 SPA 體驗價'],
  ['softfur-studio', '柔毛計畫美容工作室', '寵物美容', '台中', 4.6, 4.8, false, false, '貓咪梳毛體驗價'],
  ['orange-groom', '橘子尾巴美容館', '寵物美容', '台南', 4.5, 6.3, true, false, '幼犬適應美容優惠'],
  ['cloud-groom', '雲朵毛髮管理所', '寵物美容', '桃園', 4.6, 4.4, true, true, '除毛保養組合價'],
  ['momo-groom', '摸摸爪美容沙龍', '寵物美容', '高雄', 4.7, 5.7, true, true, '首次洗澡 9 折'],
  ['quiet-cat-groom', '安靜貓美容室', '寵物美容', '台北', 4.5, 2.6, false, false, '貓咪低壓美容體驗'],
  ['candy-groom', '糖果尾巴美容館', '寵物美容', '新北', 4.3, 6.1, false, false, '小型犬洗澡優惠'],
  ['loft-groom', 'Loft Paw 寵物沙龍', '寵物美容', '台中', 4.8, 3.2, true, true, '造型修剪會員價'],
  ['pawstay', 'PawStay 寵物旅館', '寵物旅館', '新北', 4.6, 2.1, false, true, '週末住宿第二晚 8 折'],
  ['city-paws', '城市毛孩旅館', '寵物旅館', '台北', 4.3, 3.4, false, false, '大型犬住宿體驗價'],
  ['moonlight-hotel', '月光毛孩旅宿', '寵物旅館', '台中', 4.8, 5.6, true, true, '三晚以上接送 5 折'],
  ['forest-stay', '森屋寵物日托旅館', '寵物旅館', '新竹', 4.4, 8.2, false, false, '平日日托優惠'],
  ['cozy-cat-inn', '貓窩窩旅宿', '寵物旅館', '高雄', 4.7, 9.0, true, true, '貓咪長住滿五晚折 NT$500'],
  ['bay-hotel', '灣岸犬貓旅店', '寵物旅館', '台南', 4.5, 7.6, true, false, '週末照片回報免費'],
  ['park-hotel', '公園旁寵物旅宿', '寵物旅館', '桃園', 4.6, 6.7, false, true, '週末住宿早鳥價'],
  ['sunny-hotel', '晴天寵物寄宿所', '寵物旅館', '台北', 4.4, 4.9, true, false, '小型犬住宿折扣'],
  ['good-friend', '好朋友寵物生活館', '寵物用品店', '台北', 4.5, 1.6, false, false, '新手用品包滿千折百'],
  ['furball-home', '毛球之家寵物用品', '寵物用品店', '台北', 4.6, 2.5, true, true, '貓砂訂閱本月免運'],
  ['petmarket-plus', 'PetMarket+ 寵物選物', '寵物用品店', '台北', 4.4, 3.7, false, false, '飼料品牌聯盟折扣'],
  ['cat-sand-club', '貓砂研究社', '寵物用品店', '台中', 4.7, 4.4, true, true, '訂閱制首月 88 折'],
  ['daily-pet', '日日寵物補給站', '寵物用品店', '高雄', 4.3, 6.9, false, false, '玩具任選第二件 8 折'],
  ['green-bowl', '綠碗寵物選品', '寵物用品店', '新北', 4.6, 3.8, true, false, '天然零食組合價'],
  ['tail-box', '尾巴盒子用品店', '寵物用品店', '桃園', 4.5, 5.3, false, false, '新手用品包 NT$999 起'],
  ['paw-goods', 'Paw Goods 聯盟選物', '寵物用品店', '台南', 4.7, 7.1, true, true, '聯盟商品點擊折扣'],
  ['playday-care', '玩整天寵物安親', '寵物安親 / 日托', '台北', 4.8, 2.4, true, true, '日托體驗半日價'],
  ['happy-daycare', '樂日毛孩日托', '寵物安親 / 日托', '新北', 4.6, 4.6, false, false, '平日安親 9 折'],
  ['park-daycare', '公園社交日托中心', '寵物安親 / 日托', '台中', 4.7, 5.5, true, true, '社交評估免費'],
  ['warm-daycare', '暖窩寵物安親班', '寵物安親 / 日托', '高雄', 4.5, 6.4, true, false, '全日安親加散步優惠']
];

function buildBusiness([id, name, category, city, rating, distance, verified, popular, weeklyDeal], index) {
  const districts = cityPrefixes[city] || cityPrefixes.桃園;
  const images = categoryImages[category];
  const services = serviceByCategory[category];
  const address = `${districts[index % districts.length]}${['暖心路', '友善街', '陽光路', '毛球巷', '安心大道'][index % 5]} ${18 + index * 3} 號`;
  const priceMap = {
    動物醫院: `NT$${500 + (index % 4) * 100} - ${2600 + (index % 5) * 500}`,
    寵物美容: `NT$${600 + (index % 4) * 100} - ${1900 + (index % 5) * 300}`,
    寵物旅館: `NT$${850 + (index % 5) * 100} - ${2600 + (index % 4) * 400} / 晚`,
    寵物用品店: `NT$${120 + (index % 4) * 50} - ${2200 + (index % 5) * 350}`,
    '寵物安親 / 日托': `NT$${500 + (index % 4) * 100} - ${1800 + (index % 3) * 300} / 日`
  };
  return {
    id,
    name,
    category,
    rating,
    distance: `${distance.toFixed(1)} km`,
    address,
    price: priceMap[category],
    verified,
    popular,
    weeklyDeal,
    tags: services.slice(0, 3),
    hours: index % 3 === 0 ? '每日 10:00 - 21:00' : index % 3 === 1 ? '週一至週六 09:30 - 20:30' : '週二至週日 11:00 - 22:00',
    bookings30: 24 + ((index * 11) % 86),
    reply: index % 4 === 0 ? '15 分鐘內' : index % 4 === 1 ? '30 分鐘內' : index % 4 === 2 ? '1 小時內' : '2 小時內',
    image: businessDefaultImages[category],
    gallery: [businessDefaultImages[category], images[(index + 1) % images.length], images[(index + 2) % images.length]],
    services,
    reviews: [
      ['林小姐', '資訊標示清楚，預約前就能先比較價格與服務內容。'],
      ['阿哲', '店家回覆速度快，服務流程比想像中完整。'],
      ['Mina', 'PetPet 資訊檢核與評價整理讓新手比較安心。']
    ]
  };
}

const businesses = businessSpecs.map(buildBusiness);

const breedSpecs = [
  ['柴犬', 'shiba inu dog', '12 - 15 年', '8 - 11 kg', '獨立、警覺、忠誠', '高', '中高', '中等', '皮膚敏感、膝關節問題', 'NT$3,000 - 6,000', '有固定散步路線的公寓或透天', '需要穩定散步與界線訓練，適合願意投入陪伴的新手。'],
  ['柯基犬', 'welsh corgi dog', '12 - 14 年', '10 - 14 kg', '活潑、親人、聰明', '中高', '高', '中等', '椎間盤、肥胖', 'NT$3,500 - 6,500', '避免過多樓梯的居家環境', '控制體重與避免頻繁跳上跳下，對長背短腿犬很重要。'],
  ['貴賓犬', 'poodle dog', '12 - 15 年', '3 - 8 kg', '聰明、親人、學習快', '中', '低', '高', '淚痕、牙結石', 'NT$3,500 - 7,000', '公寓友善，需定期美容', '定期美容與口腔清潔很重要，適合公寓生活。'],
  ['黃金獵犬', 'golden retriever dog', '10 - 12 年', '25 - 34 kg', '穩定、友善、親人', '高', '高', '中高', '髖關節、皮膚問題', 'NT$5,000 - 9,000', '空間較大或可長時間戶外活動', '大型犬照護成本較高，需要規律運動與關節保養。'],
  ['拉布拉多', 'labrador retriever dog', '10 - 12 年', '25 - 36 kg', '活潑、溫和、食慾佳', '高', '中高', '中高', '肥胖、髖關節問題', 'NT$5,000 - 9,000', '可長時間散步的家庭', '需要控制飲食與安排足夠運動，適合家庭陪伴。'],
  ['米克斯犬', 'mixed breed dog', '10 - 16 年', '依體型而定', '差異大、適應力佳', '依個體而定', '中', '高', '需依體型評估', 'NT$2,500 - 5,500', '依體型與活動量調整', '建議先了解年齡、體型、個性與生活史。'],
  ['哈士奇', 'siberian husky dog', '12 - 14 年', '16 - 27 kg', '精力旺盛、外向、固執', '非常高', '高', '中低', '眼疾、髖關節', 'NT$5,000 - 10,000', '有大量運動時間與涼爽環境', '需要大量運動與穩定訓練，不適合長時間關籠。'],
  ['博美犬', 'pomeranian dog', '12 - 16 年', '2 - 4 kg', '活潑、警覺、黏人', '中', '中高', '中高', '氣管塌陷、牙齒問題', 'NT$3,000 - 6,500', '小坪數公寓也合適', '需要定期梳毛與口腔照護，外出留意小型犬安全。'],
  ['法國鬥牛犬', 'french bulldog', '10 - 12 年', '8 - 14 kg', '親人、穩定、怕熱', '低中', '中', '中等', '呼吸道、皮膚問題', 'NT$4,500 - 9,000', '室內恆溫、避免高溫運動', '夏季要留意散熱與呼吸狀況，運動以短時間為主。'],
  ['邊境牧羊犬', 'border collie dog', '12 - 15 年', '14 - 20 kg', '高智商、敏捷、工作慾強', '非常高', '中', '中低', '髖關節、眼疾', 'NT$4,500 - 8,500', '有大量運動與訓練時間的家庭', '需要腦力遊戲與規律訓練，適合有時間陪伴的飼主。'],
  ['吉娃娃', 'chihuahua dog', '14 - 17 年', '1.5 - 3 kg', '警覺、黏人、勇敢', '低中', '低中', '中等', '牙齒、膝關節', 'NT$2,800 - 5,800', '室內小坪數、避免高低落差', '留意保暖與口腔照護，外出需注意小型犬安全。'],
  ['馬爾濟斯', 'maltese dog', '12 - 15 年', '2 - 4 kg', '親人、敏感、陪伴需求高', '低中', '低', '高', '淚痕、牙齒問題', 'NT$3,000 - 6,500', '小坪數公寓也合適', '需要定期美容與口腔照護，適合室內生活。'],
  ['英國短毛貓', 'british shorthair cat', '12 - 17 年', '4 - 8 kg', '穩定、安靜、親人', '低中', '中', '高', '肥胖、心肌病', 'NT$2,500 - 5,500', '室內環境與跳台即可', '控制飲食與增加互動遊戲，避免體重過重。'],
  ['美國短毛貓', 'american shorthair cat', '15 - 20 年', '4 - 7 kg', '適應力佳、活潑、友善', '中', '中', '高', '肥胖、心臟問題', 'NT$2,500 - 5,500', '室內跳台與遊戲空間', '透過遊戲與定量餵食維持健康。'],
  ['布偶貓', 'ragdoll cat', '12 - 15 年', '4 - 9 kg', '溫和、親人、放鬆', '低中', '中高', '中高', '心肌病、腎臟問題', 'NT$3,500 - 7,500', '安靜室內、多梳毛空間', '長毛照護需要耐心，建議每週多次梳毛。'],
  ['暹羅貓', 'siamese cat', '12 - 20 年', '3 - 6 kg', '聰明、愛互動、話多', '高', '低中', '中等', '牙齒、呼吸道問題', 'NT$3,000 - 6,500', '有人陪伴、互動頻率高的家庭', '需要固定互動與環境刺激，避免長時間無聊。'],
  ['波斯貓', 'persian cat', '12 - 17 年', '3 - 6 kg', '安靜、溫和、低活動', '低', '高', '中等', '呼吸道、眼睛分泌物', 'NT$4,000 - 8,000', '穩定室溫、低壓力室內', '需要頻繁梳毛與眼部清潔，適合有耐心的飼主。'],
  ['橘貓', 'orange tabby cat', '12 - 18 年', '3 - 7 kg', '親人、貪吃、差異大', '中', '中', '高', '肥胖、泌尿道問題', 'NT$2,200 - 5,000', '室內環境、足夠飲水點', '重視飲水與體重管理，透過遊戲維持活動量。'],
  ['緬因貓', 'maine coon cat', '12 - 15 年', '5 - 10 kg', '穩定、親人、大型', '中', '高', '中等', '心肌病、關節問題', 'NT$4,500 - 9,000', '較大室內空間與穩固跳台', '大型貓需要更大的用品與穩固家具，定期梳毛。'],
  ['挪威森林貓', 'norwegian forest cat', '14 - 16 年', '4 - 9 kg', '獨立、穩定、愛攀爬', '中高', '高', '中等', '心肌病、髖關節', 'NT$4,000 - 8,000', '有垂直空間與跳台的室內', '毛量豐厚，需要規律梳毛與活動空間。'],
  ['曼赤肯貓', 'munchkin cat', '12 - 15 年', '2.5 - 4 kg', '活潑、親人、好奇', '中', '中', '中等', '脊椎與關節問題', 'NT$3,500 - 7,000', '低跳台、避免高處跳落', '短腿體型需注意關節壓力，環境高度要友善。'],
  ['米克斯貓', 'mixed breed cat', '12 - 18 年', '依個體而定', '差異大、適應力佳', '依個體而定', '中', '高', '需依年齡與體況評估', 'NT$2,000 - 5,000', '多數室內環境皆可調整', '先了解個性與健康狀況，建立穩定飲食與遊戲習慣。']
];

function guideImage(query) {
  return query;
}

function levelScore(value) {
  if (value.includes('非常高')) return 5;
  if (value.includes('中高')) return 4;
  if (value.includes('低中')) return 2;
  if (value.includes('高')) return 4;
  if (value.includes('中等')) return 3;
  if (value.includes('中')) return 3;
  if (value.includes('低')) return 1;
  return 3;
}

const petGuides = breedSpecs.map(([name, query, lifespan, weight, personality, activity, shedding, beginner, disease, cost, environment, tip], index) => ({
  name,
  image: petAssetByName[name] || guideImage(query),
  lifespan,
  weight,
  personality,
  activity,
  shedding,
  beginner,
  disease,
  cost,
  environment,
  tip,
  bodySize: weight.includes('25') || weight.includes('36') || name.includes('緬因') ? '大型' : weight.includes('14') || weight.includes('20') || weight.includes('11') ? '中型' : '小型',
  beginnerScore: levelScore(beginner),
  sheddingScore: levelScore(shedding),
  activityScore: levelScore(activity),
  smartScore: name.includes('貴賓') || name.includes('邊境') || name.includes('暹羅') ? 5 : 4,
  familyScore: name.includes('黃金') || name.includes('拉布拉多') || name.includes('柯基') || name.includes('布偶') ? 5 : 4,
  recommended: ['動物醫院', index % 3 === 0 ? '寵物旅館' : '寵物美容', index % 2 === 0 ? '寵物用品店' : '寵物安親 / 日托'],
  calculator: {
    initial: name.includes('大型') || name.includes('黃金') || name.includes('拉布拉多') ? 9000 : 6000 + (index % 4) * 800,
    vaccine: 2200 + (index % 5) * 300,
    food: 900 + (index % 6) * 300,
    grooming: name.includes('貓') ? 500 + (index % 4) * 250 : 700 + (index % 5) * 300,
    supplies: 700 + (index % 5) * 180
  }
}));

const promotions = [
  ['新客健康檢查 85 折', '安心動物醫院', '2026/06/30', 1800, 1530, '限時優惠', categoryImages.動物醫院[0]],
  ['疫苗套餐優惠', '幸福動物醫院', '2026/07/15', 2600, 2080, '合作推廣', categoryImages.動物醫院[1]],
  ['晶片登記諮詢送健檢', '河岸動物診療所', '2026/07/31', 2200, 1680, 'Sponsored', categoryImages.動物醫院[2]],
  ['首次美容半價', '毛孩時光寵物美容', '2026/06/25', 1600, 800, '限時優惠', categoryImages.寵物美容[0]],
  ['洗澡送指甲修剪', '泡泡爪寵物沙龍', '2026/07/05', 1200, 899, '合作推廣', categoryImages.寵物美容[1]],
  ['包月美容方案', 'Loft Paw 寵物沙龍', '2026/07/20', 5200, 4200, '廣告', categoryImages.寵物美容[2]],
  ['週末住宿優惠', 'PawStay 寵物旅館', '2026/06/30', 2400, 1920, '限時優惠', categoryImages.寵物旅館[0]],
  ['連住三天送一天', '月光毛孩旅宿', '2026/07/18', 7200, 5400, '合作推廣', categoryImages.寵物旅館[1]],
  ['長期寄宿折扣', '貓窩窩旅宿', '2026/08/10', 12800, 9800, 'Sponsored', categoryImages.寵物旅館[2]],
  ['飼料買二送一', 'PetMarket+ 寵物選物', '2026/07/12', 2850, 1900, '聯盟導購', categoryImages.寵物用品店[0]],
  ['貓砂訂閱優惠', '貓砂研究社', '2026/07/31', 1680, 1290, '合作推廣', categoryImages.寵物用品店[1]],
  ['新手養寵組合包', '好朋友寵物生活館', '2026/08/15', 3600, 2490, '廣告', categoryImages.寵物用品店[2]],
  ['寵物健檢 VIP 方案', '森森動物醫院', '2026/07/31', 6800, 5200, 'Sponsored', categoryImages.動物醫院[1]],
  ['毛孩生日專案', '玩整天寵物安親', '2026/08/08', 2200, 1680, '合作推廣', categoryImages['寵物安親 / 日托'][0]],
  ['老年犬健康管理方案', '綠芽動物照護中心', '2026/08/20', 5600, 4300, '限時優惠', categoryImages.動物醫院[2]]
].map(([title, brand, expires, original, sale, label, image]) => ({
  title,
  brand,
  expires,
  original,
  sale,
  saved: original - sale,
  label,
  image
}));

const platformStats = [
  ['今日新增預約', '27'],
  ['今日新增評論', '63'],
  ['認證商家', '328'],
  ['合作品牌', '42'],
  ['平台會員', '12,438'],
  ['本月服務媒合', '1,426']
];

const businessCases = [
  ['安心動物醫院', [['曝光數', '52,381'], ['點擊數', '8,214'], ['新增預約', '236'], ['新客戶增加', '+37%']], '高齡犬貓方案與資訊檢核提升新手飼主信任'],
  ['幸福寵物美容', [['曝光數', '46,812'], ['新增會員', '189'], ['回購率', '72%'], ['優惠兌換', '314 次']], '首次美容活動帶動會員累積與回訪'],
  ['PawStay 寵物旅館', [['週末入住率', '78%'], ['地圖曝光', '+235%'], ['新增預約', '168'], ['優惠使用', '128 次']], '地圖曝光與週末優惠提升訂房率'],
  ['毛球之家寵物用品', [['月導流', '2,100'], ['聯盟點擊率', '4.8%'], ['收藏轉換', '+52%'], ['通知開啟', '1,240 次']], '首頁廣告與優惠通知提升聯盟導購成效']
];

const recentActivities = [
  ['王小姐', '剛預約', '安心動物醫院', '3 分鐘前'],
  ['陳先生', '剛預約', '泡泡爪寵物沙龍', '8 分鐘前'],
  ['劉小姐', '剛收藏', '月光毛孩旅宿', '12 分鐘前'],
  ['張小姐', '剛預約', '毛孩時光寵物美容', '16 分鐘前'],
  ['林先生', '剛查看優惠', '貓砂研究社', '21 分鐘前'],
  ['黃小姐', '剛預約', '玩整天寵物安親', '25 分鐘前']
];

const plans = [
  ['免費刊登', '基本資料曝光', 'NT$0', ['店家頁面', '分類搜尋露出', '基本評價累積']],
  ['認證商家', '平台認證標章與優先曝光', 'NT$2,000 / 月', ['PetPet 資訊檢核', '列表優先曝光', '信任資料區塊']],
  ['進階推廣', '首頁推薦、數據報告、活動曝光', 'NT$5,000 / 月', ['首頁推薦位', '瀏覽與預約報告', '活動優惠曝光']]
];

const navItems = [
  ['home', '首頁', Home],
  ['services', '找服務', Search],
  ['guide', '寵物資訊', Info],
  ['dashboard', '收藏預約', CalendarCheck],
  ['business', '商家合作', BriefcaseBusiness]
];

const initialFavorites = ['happy-vet', 'fur-time', 'pawstay', 'cat-sand-club'];
const initialBookings = [
  { id: 'b1', businessId: 'happy-vet', name: '幸福動物醫院', service: '基礎健檢', date: '2026-06-12', time: '14:30', petName: '奶茶', note: '年度健檢', status: '即將到來' },
  { id: 'b2', businessId: 'fur-time', name: '毛孩時光寵物美容', service: '造型修剪', date: '2026-06-14', time: '16:00', petName: '布丁', note: '保留圓臉造型', status: '即將到來' },
  { id: 'b3', businessId: 'pawstay', name: 'PawStay 寵物旅館', service: '週末住宿', date: '2026-06-20', time: '10:00', petName: 'Lucky', note: '需要照片回報', status: '即將到來' },
  { id: 'b4', businessId: 'safe-vet', name: '安心動物醫院', service: '牙科檢查', date: '2026-05-18', time: '11:00', petName: '小花', note: '已完成評價', status: '已完成' },
  { id: 'b5', businessId: 'cat-sand-club', name: '貓砂研究社', service: '貓砂訂閱', date: '2026-05-24', time: '18:30', petName: '橘子', note: '已完成導購', status: '已完成' },
  { id: 'b6', businessId: 'city-paws', name: '城市毛孩旅館', service: '大型犬住宿', date: '2026-06-03', time: '09:30', petName: 'Max', note: '行程取消', status: '已取消' }
];

function App() {
  const [page, setPage] = useState('home');
  const [selectedBusinessId, setSelectedBusinessId] = useState(businesses[0].id);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('全部');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [highRatingOnly, setHighRatingOnly] = useState(false);
  const [sortBy, setSortBy] = useState('推薦排序');
  const [favorites, setFavorites] = useState(initialFavorites);
  const [bookings, setBookings] = useState(initialBookings);
  const [successMessage, setSuccessMessage] = useState(null);
  const [bookingTarget, setBookingTarget] = useState(null);
  const [editingBooking, setEditingBooking] = useState(null);
  const [guideModal, setGuideModal] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const filteredBusinesses = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    const result = businesses.filter((business) => {
      const matchesKeyword =
        !keyword ||
        [business.name, business.category, business.address, business.weeklyDeal, ...business.tags].some((item) =>
          item.toLowerCase().includes(keyword)
        );
      return (
        matchesKeyword &&
        (category === '全部' || business.category === category) &&
        (!verifiedOnly || business.verified) &&
        (!highRatingOnly || business.rating >= 4.5)
      );
    });
    return [...result].sort((a, b) => {
      if (sortBy === '評分最高') return b.rating - a.rating;
      if (sortBy === '距離最近') return parseFloat(a.distance) - parseFloat(b.distance);
      if (sortBy === '預約數最多') return b.bookings30 - a.bookings30;
      return Number(b.verified) - Number(a.verified) || Number(b.popular) - Number(a.popular) || b.rating - a.rating;
    });
  }, [query, category, verifiedOnly, highRatingOnly, sortBy]);

  const selectedBusiness = businesses.find((item) => item.id === selectedBusinessId) || businesses[0];
  const favoriteBusinesses = businesses.filter((business) => favorites.includes(business.id));

  const navigate = (target) => {
    setPage(target);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDetail = (id) => {
    setSelectedBusinessId(id);
    navigate('detail');
  };

  const goToCategory = (nextCategory) => {
    setCategory(nextCategory);
    navigate('services');
  };

  const toggleFavorite = (id) => {
    setFavorites((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  };

  const confirmBooking = (business, form) => {
    setBookings((current) => [
      {
        id: `booking-${Date.now()}`,
        businessId: business.id,
        name: business.name,
        service: form.service,
        date: form.date,
        time: form.time,
        petName: form.petName || '未填寫',
        note: form.note || '無備註',
        status: '即將到來'
      },
      ...current
    ]);
    setBookingTarget(null);
    setSuccessMessage(`${business.name} 預約成功，已加入我的預約中心`);
  };

  const cancelBooking = (id) => {
    setBookings((current) => current.map((booking) => (booking.id === id ? { ...booking, status: '已取消' } : booking)));
  };

  const updateBooking = (id, date, time) => {
    setBookings((current) => current.map((booking) => (booking.id === id ? { ...booking, date, time } : booking)));
    setEditingBooking(null);
  };

  return (
    <div className="min-h-screen bg-cream text-coffee">
      <Header page={page} navigate={navigate} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      {page === 'home' && <HomePage navigate={navigate} setQuery={setQuery} openDetail={openDetail} />}
      {page === 'services' && (
        <ServicesPage
          query={query}
          setQuery={setQuery}
          category={category}
          setCategory={setCategory}
          verifiedOnly={verifiedOnly}
          setVerifiedOnly={setVerifiedOnly}
          highRatingOnly={highRatingOnly}
          setHighRatingOnly={setHighRatingOnly}
          sortBy={sortBy}
          setSortBy={setSortBy}
          filteredBusinesses={filteredBusinesses}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
          requestBooking={setBookingTarget}
          openDetail={openDetail}
        />
      )}
      {page === 'detail' && <BusinessDetail business={selectedBusiness} isFavorite={favorites.includes(selectedBusiness.id)} toggleFavorite={toggleFavorite} requestBooking={setBookingTarget} navigate={navigate} />}
      {page === 'guide' && <GuidePage setGuideModal={setGuideModal} goToCategory={goToCategory} openDetail={openDetail} />}
      {page === 'dashboard' && <DashboardPage favoriteBusinesses={favoriteBusinesses} bookings={bookings} openDetail={openDetail} requestBooking={setBookingTarget} cancelBooking={cancelBooking} setEditingBooking={setEditingBooking} />}
      {page === 'business' && <BusinessPage />}
      <Footer />
      {bookingTarget && <BookingModal business={bookingTarget} onClose={() => setBookingTarget(null)} onConfirm={confirmBooking} />}
      {editingBooking && <EditBookingModal booking={editingBooking} onClose={() => setEditingBooking(null)} onSave={updateBooking} />}
      {successMessage && <SuccessModal message={successMessage} onClose={() => setSuccessMessage(null)} navigate={navigate} />}
      {guideModal && <GuideModal guide={guideModal} onClose={() => setGuideModal(null)} goToCategory={goToCategory} openDetail={openDetail} />}
    </div>
  );
}

function Header({ page, navigate, menuOpen, setMenuOpen }) {
  return (
    <header className="sticky top-0 z-40 border-b border-coffee/10 bg-cream/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button className="flex items-center gap-2" onClick={() => navigate('home')}>
          <span className="brand-mark"><PawPrint size={22} /></span>
          <span className="text-xl font-black tracking-normal">PetPet</span>
        </button>
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map(([id, label, Icon]) => (
            <button key={id} onClick={() => navigate(id)} className={`nav-button ${page === id ? 'nav-button-active' : ''}`}>
              <Icon size={17} /> {label}
            </button>
          ))}
        </nav>
        <button className="icon-button md:hidden" onClick={() => setMenuOpen((current) => !current)} aria-label="開啟選單">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {menuOpen && (
        <div className="border-t border-coffee/10 bg-cream px-4 pb-4 md:hidden">
          {navItems.map(([id, label, Icon]) => (
            <button key={id} onClick={() => navigate(id)} className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 font-semibold">
              <Icon size={18} /> {label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

function HomePage({ navigate, setQuery, openDetail }) {
  return (
    <>
      <section className="hero-band">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:px-8 lg:py-16">
          <div className="relative z-10">
            <span className="pill mb-5 inline-flex"><Sparkles size={16} /> 寵物版 Google Maps + Airbnb</span>
            <h1 className="max-w-2xl text-4xl font-black leading-tight text-coffee sm:text-5xl lg:text-6xl">
              PetPet｜寵物資訊透明與服務整合平台
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-cocoa">
              幫助飼主快速找到可信任的寵物資訊、平台認證商家、預約導流與合作推廣服務。
            </p>
            <div className="mt-7 flex max-w-2xl flex-col gap-3 rounded-[2rem] bg-white/90 p-3 shadow-soft sm:flex-row">
              <div className="flex flex-1 items-center gap-3 px-3">
                <Search className="text-coral" size={22} />
                <input className="w-full bg-transparent py-3 outline-none placeholder:text-cocoa/60" placeholder="搜尋寵物醫院、美容、旅館、用品、日托" onChange={(event) => setQuery(event.target.value)} />
              </div>
              <button className="primary-button" onClick={() => navigate('services')}>開始搜尋服務</button>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <button className="secondary-button" onClick={() => navigate('services')}>查看認證商家</button>
              <button className="ghost-button" onClick={() => navigate('guide')}>瀏覽寵物指南</button>
            </div>
          </div>
          <div className="hero-visual min-h-[360px] overflow-hidden rounded-[2rem] border border-white/70 shadow-soft">
            <div className="hero-float-card"><BadgeCheck size={18} /> 328 家完成 PetPet 資訊檢核</div>
          </div>
        </div>
      </section>
      <StatsAndValues />
      <LiveStats />
      <RecentActivityTicker />
      <PromotionCarousel />
      <CostCalculator openDetail={openDetail} />
    </>
  );
}

function StatsAndValues() {
  const values = [
    ['資訊透明', '整合評分、價格、地址與服務標籤，減少飼主比較成本。', ShieldCheck],
    ['平台認證標章', '以 PetPet 資訊檢核呈現商家基本資料確認、回覆速度與評價機制。', BadgeCheck],
    ['一站式服務', '從內容、搜尋、收藏到預約導流，讓照護決策更順暢。', ShoppingBag]
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-5 md:grid-cols-3">
        {values.map(([title, copy, Icon]) => (
          <div key={title} className="soft-card lift-card p-6">
            <Icon className="mb-4 text-coral" size={34} />
            <h3 className="text-xl font-black">{title}</h3>
            <p className="mt-2 leading-7 text-cocoa">{copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function LiveStats() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
      <div className="mb-5">
        <span className="pill mb-3 inline-flex"><BarChart3 size={16} /> 平台正在運作</span>
        <h2 className="text-3xl font-black">平台即時數據</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {platformStats.map(([label, value]) => (
          <div key={label} className="metric-card">
            <span>{label}</span>
            <strong className="!text-3xl">{value}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

function RecentActivityTicker() {
  const items = [...recentActivities, ...recentActivities];
  return (
    <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
      <div className="activity-ticker">
        <div className="activity-heading"><CalendarCheck size={18} /> 最近完成預約</div>
        <div className="ticker-window">
          <div className="ticker-track">
            {items.map(([person, action, target, time], index) => (
              <div className="ticker-item" key={`${person}-${target}-${index}`}>
                <strong>{person}</strong>
                <span>{action}</span>
                <b>{target}</b>
                <em>{time}</em>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PromotionCarousel() {
  const [index, setIndex] = useState(0);
  const visible = [0, 1, 2].map((offset) => promotions[(index + offset) % promotions.length]);
  return (
    <section className="promo-band px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <span className="pill mb-3 inline-flex"><Tag size={16} /> 廣告收入展示</span>
            <h2 className="text-3xl font-black sm:text-4xl">熱門優惠與合作推廣</h2>
            <p className="mt-2 text-cocoa">展示首頁廣告位、合作推廣、限時優惠與聯盟導購營收模式。</p>
          </div>
          <div className="hidden gap-2 sm:flex">
            <button className="icon-button" onClick={() => setIndex((current) => (current + promotions.length - 1) % promotions.length)}><ChevronLeft size={20} /></button>
            <button className="icon-button" onClick={() => setIndex((current) => (current + 1) % promotions.length)}><ChevronRight size={20} /></button>
          </div>
        </div>
        <div className="promo-scroll">
          {visible.map((promo) => (
            <article className="promo-card" key={`${promo.title}-${promo.brand}`}>
              <ImageWithFallback src={promo.image} kind="promo" title={promo.title} subtitle={promo.brand} meta={promo.label} />
              <div className="promo-overlay">
                <div className="flex items-center justify-between gap-3">
                  <span className="ad-label">{promo.label}</span>
                  <span className="promo-deadline">{promo.expires}</span>
                </div>
                <div className="mt-auto">
                  <p className="promo-brand">{promo.brand}</p>
                  <h3>{promo.title}</h3>
                  <div className="promo-offer-strip">
                    <span>原價 <b>NT${promo.original.toLocaleString()}</b></span>
                    <span>優惠價 <strong>NT${promo.sale.toLocaleString()}</strong></span>
                    <span>現省 <strong>NT${promo.saved.toLocaleString()}</strong></span>
                  </div>
                  <button className="promo-cta">{promo.title.includes('美容') || promo.title.includes('住宿') ? '立即預約' : '立即查看'}</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CostCalculator({ openDetail }) {
  const [breedName, setBreedName] = useState('柴犬');
  const guide = petGuides.find((item) => item.name === breedName) || petGuides[0];
  const c = guide.calculator;
  const firstYear = c.initial + c.vaccine + (c.food + c.grooming + c.supplies) * 12;
  const recommended = businesses.filter((item) => ['happy-vet', 'fur-time', 'good-friend'].includes(item.id));
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="soft-card grid gap-6 p-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="pill mb-3 inline-flex"><PawPrint size={16} /> 決策工具</span>
          <h2 className="text-3xl font-black">新手養寵成本試算器</h2>
          <p className="mt-3 leading-7 text-cocoa">展示 PetPet 如何從內容工具導流到商家服務。</p>
          <label className="form-field mt-5">
            <span>選擇寵物品種</span>
            <select value={breedName} onChange={(event) => setBreedName(event.target.value)}>
              {petGuides.map((item) => <option key={item.name}>{item.name}</option>)}
            </select>
          </label>
        </div>
        <div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <CalcItem label="初期用品費" value={c.initial} />
            <CalcItem label="疫苗 / 健檢費" value={c.vaccine} />
            <CalcItem label="每月飼料費" value={c.food} />
            <CalcItem label="每月美容費" value={c.grooming} />
            <CalcItem label="每月用品耗材" value={c.supplies} />
            <CalcItem label="預估首年支出" value={firstYear} highlight />
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {recommended.map((business) => (
              <button key={business.id} className="secondary-button" onClick={() => openDetail(business.id)}>
                推薦：{business.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CalcItem({ label, value, highlight }) {
  return (
    <div className={`rounded-3xl p-4 ${highlight ? 'bg-coffee text-cream' : 'bg-white'}`}>
      <p className={highlight ? 'text-cream/80' : 'text-cocoa'}>{label}</p>
      <strong className="mt-1 block text-2xl">NT${value.toLocaleString()}</strong>
    </div>
  );
}

function ServicesPage(props) {
  const { query, setQuery, category, setCategory, verifiedOnly, setVerifiedOnly, highRatingOnly, setHighRatingOnly, sortBy, setSortBy, filteredBusinesses, favorites, toggleFavorite, requestBooking, openDetail } = props;
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <span className="pill mb-3 inline-flex"><MapPin size={16} /> 附近可信任服務</span>
          <h2 className="text-3xl font-black sm:text-4xl">搜尋平台認證商家與周邊服務</h2>
          <p className="mt-2 font-semibold text-cocoa">找到 {filteredBusinesses.length} 家符合條件的商家</p>
        </div>
        <div className="search-box lg:w-[420px]">
          <Search size={20} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜尋店名、類別、地址或服務" />
        </div>
      </div>
      <div className="mb-6 flex flex-col gap-3 rounded-[2rem] border border-coffee/10 bg-white/70 p-4 shadow-soft">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`chip ${category === item ? 'chip-active' : ''}`}>{item}</button>)}
        </div>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setVerifiedOnly(!verifiedOnly)} className={`filter-button ${verifiedOnly ? 'filter-active' : ''}`}><BadgeCheck size={17} /> 只看 PetPet 資訊檢核</button>
            <button onClick={() => setHighRatingOnly(!highRatingOnly)} className={`filter-button ${highRatingOnly ? 'filter-active' : ''}`}><Star size={17} /> 評分 4.5 以上</button>
          </div>
          <label className="sort-control">
            <SlidersHorizontal size={18} />
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              {sortOptions.map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div className="space-y-4">
          {filteredBusinesses.map((business) => (
            <BusinessCard key={business.id} business={business} isFavorite={favorites.includes(business.id)} toggleFavorite={toggleFavorite} requestBooking={requestBooking} openDetail={openDetail} />
          ))}
        </div>
        <MapPanel businesses={filteredBusinesses} />
      </div>
    </section>
  );
}

function BusinessCard({ business, isFavorite, toggleFavorite, requestBooking, openDetail }) {
  return (
    <article className="business-card">
      <div className="business-photo">
        <ImageWithFallback src={business.image} kind="business" title={business.name} subtitle={business.category} meta={business.tags.join(' / ')} />
        <div className="photo-badges">
          {business.popular && <span className="hot-badge">熱門</span>}
          {business.weeklyDeal && <span className="deal-badge">本週優惠</span>}
        </div>
      </div>
      <div className="min-w-0 flex-1 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl font-black">{business.name}</h3>
              {business.verified && <VerifiedBadge />}
            </div>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-cocoa">
              <span>{business.category}</span>
              <span className="inline-flex items-center gap-1"><Star size={15} className="fill-coral text-coral" /> {business.rating}</span>
              <span>{business.distance}</span>
              <span className="inline-flex items-center gap-1"><TrendingUp size={15} /> 近 30 天 {business.bookings30} 筆預約</span>
            </p>
          </div>
          <button className={`icon-button ${isFavorite ? 'favorite-active' : ''}`} onClick={() => toggleFavorite(business.id)} aria-label="收藏">
            <Heart size={20} className={isFavorite ? 'fill-current' : ''} />
          </button>
        </div>
        <p className="mt-3 flex items-center gap-2 text-sm text-cocoa"><MapPin size={16} /> {business.address}</p>
        <p className="mt-2 text-sm font-bold text-coffee">{business.price}</p>
        {business.weeklyDeal && <p className="mt-2 rounded-2xl bg-coral/10 px-3 py-2 text-sm font-black text-coral">{business.weeklyDeal}</p>}
        <div className="mt-3 flex flex-wrap gap-2">{business.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}</div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button className="secondary-button" onClick={() => openDetail(business.id)}>查看詳情</button>
          <button className="primary-button" onClick={() => requestBooking(business)}>預約</button>
        </div>
      </div>
    </article>
  );
}

function MapPanel({ businesses: mapBusinesses }) {
  return (
    <aside className="sticky top-24 h-fit rounded-[2rem] border border-coffee/10 bg-[#f6d9ae] p-4 shadow-soft">
      <div className="fake-map">
        <div className="absolute left-5 top-5 rounded-2xl bg-white/90 p-4 shadow-soft">
          <p className="text-sm font-bold text-cocoa">地圖展示區</p>
          <h3 className="text-xl font-black">PetPet 周邊服務地圖</h3>
        </div>
        <div className="map-road road-a" />
        <div className="map-road road-b" />
        <div className="map-road road-c" />
        {mapBusinesses.slice(0, 10).map((business, index) => (
          <div key={business.id} className="map-pin" style={{ left: `${15 + (index % 3) * 28}%`, top: `${26 + Math.floor(index / 3) * 15}%` }}>
            <MapPin size={18} className="fill-coral text-coffee" /><span>{business.name.slice(0, 4)}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}

function BusinessDetail({ business, isFavorite, toggleFavorite, requestBooking, navigate }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <button className="ghost-button mb-4" onClick={() => navigate('services')}><ArrowLeft size={18} /> 返回搜尋</button>
      <div className="grid gap-7 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <Gallery business={business} />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <InfoRow icon={Star} label="商家評分" value={`${business.rating} / 5`} />
            <InfoRow icon={MapPin} label="地址" value={business.address} />
            <InfoRow icon={Clock} label="營業時間" value={business.hours} />
            <InfoRow icon={ShoppingBag} label="服務價格區間" value={business.price} />
          </div>
          <Panel title="服務項目">
            <div className="grid gap-3 sm:grid-cols-2">{business.services.map((service) => <div key={service} className="flex items-center gap-3 rounded-2xl bg-cream p-4 font-bold"><Check className="text-sage" size={18} />{service}</div>)}</div>
          </Panel>
          <Panel title="用戶評價">
            <div className="space-y-3">{business.reviews.map(([name, review]) => <div key={name} className="rounded-3xl bg-white p-4"><div className="flex justify-between"><strong>{name}</strong><span className="text-coral">★ {business.rating}</span></div><p className="mt-2 text-cocoa">{review}</p></div>)}</div>
          </Panel>
        </div>
        <aside className="space-y-5">
          <div className="soft-card p-6">
            <div className="flex flex-wrap items-center gap-2">{business.verified && <VerifiedBadge />}{business.popular && <span className="hot-badge">熱門</span>}</div>
            <h1 className="mt-3 text-3xl font-black">{business.name}</h1>
            <p className="mt-2 text-cocoa">{business.category} · {business.distance}</p>
            {business.weeklyDeal && <div className="mt-5 rounded-3xl bg-gradient-to-br from-[#ff7a59] to-[#ffb35c] p-5 text-white"><span className="text-sm font-black opacity-90">本週優惠</span><p className="mt-2 text-xl font-black">{business.weeklyDeal}</p></div>}
          </div>
          <Panel title="透明資訊">
            <Certification label="價格是否公開" value="已公開區間" />
            <Certification label="線上預約" value="支援預約導流" />
            <Certification label="取消預約" value="依店家規則" />
            <Certification label="服務後回饋" value="可留下評價" />
          </Panel>
          <Panel title="PetPet Verified 說明">
            {['已確認商家基本資料', '已建立評價機制', '已通過平台資訊檢核'].map((item) => <p key={item} className="flex items-center gap-3 font-semibold text-cocoa"><BadgeCheck className="text-sage" size={18} /> {item}</p>)}
          </Panel>
          <div className="soft-card p-5">
            <button className="primary-button w-full justify-center" onClick={() => requestBooking(business)}>立即預約</button>
            <button className={`secondary-button mt-3 w-full justify-center ${isFavorite ? 'favorite-active' : ''}`} onClick={() => toggleFavorite(business.id)}>
              <Heart size={18} className={isFavorite ? 'fill-current' : ''} /> {isFavorite ? '已收藏店家' : '收藏店家'}
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Gallery({ business }) {
  const galleryItems = [
    ['店家主視覺', business.category],
    ['服務環境', business.tags[0]],
    ['價格透明', business.price],
    ['評價機制', `${business.rating} / 5`]
  ];
  return (
    <div className="gallery-grid">
      <div className="gallery-main">
        <ImageWithFallback src={business.image} kind="gallery" title={business.name} subtitle={business.category} meta={business.weeklyDeal || '服務資訊透明'} />
        <div className="gallery-title">{business.verified && <VerifiedBadge />}<h1>{business.name}</h1></div>
      </div>
      {galleryItems.slice(1).map(([title, meta], index) => (
        <div key={title} className="gallery-thumb">
          <ImageWithFallback src={business.gallery[index] || business.image} kind="thumb" title={title} subtitle={business.name} meta={meta} />
        </div>
      ))}
    </div>
  );
}

function GuidePage({ setGuideModal }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <span className="pill mb-3 inline-flex"><PawPrint size={16} /> 新手養寵指南</span>
        <h1 className="text-4xl font-black">寵物資訊資料庫</h1>
        <p className="mt-3 text-lg leading-8 text-cocoa">內容平台整理犬貓資料，並導流到相關商家服務。</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {petGuides.map((guide) => (
          <button key={guide.name} onClick={() => setGuideModal(guide)} className="guide-card">
            <ImageWithFallback src={guide.image} kind="breed" title={guide.name} subtitle={guide.name.includes('貓') ? 'Cat Guide' : 'Dog Guide'} meta={`${guide.activity}活動量 · ${guide.shedding}掉毛`} />
            <div className="guide-summary">
              <h2 className="text-2xl font-black">{guide.name}</h2>
              <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                <GuideMetric label="壽命" value={guide.lifespan.replaceAll(' ', '')} />
                <GuideMetric label="體型" value={`${guide.bodySize}${guide.name.includes('貓') ? '貓' : '犬'}`} />
              </div>
              <div className="mt-3 rounded-2xl bg-cream px-3 py-2 text-sm">
                <span className="block text-xs font-black text-cocoa">性格</span>
                <strong className="line-clamp-1 text-coffee">{guide.personality}</strong>
              </div>
              <div className="mt-4 space-y-2 text-sm text-cocoa">
                <RatingLine label="新手友善" score={guide.beginnerScore} />
                <RatingLine label="掉毛程度" score={guide.sheddingScore} />
                <RatingLine label="活動需求" score={guide.activityScore} />
              </div>
              <span className="mt-4 inline-flex items-center gap-1 font-black text-coffee">看更多 <ChevronRight size={16} /></span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

function GuideMetric({ label, value }) {
  return <div className="rounded-2xl bg-cream px-3 py-2"><span className="block text-xs font-black text-cocoa">{label}</span><strong className="text-coffee">{value}</strong></div>;
}

function RatingLine({ label, score }) {
  return <p className="flex items-center justify-between gap-3"><span>{label}</span><strong className="tracking-normal text-coral">{'★'.repeat(score)}{'☆'.repeat(5 - score)}</strong></p>;
}

function DashboardPage({ favoriteBusinesses, bookings, openDetail, requestBooking, cancelBooking, setEditingBooking }) {
  const groups = ['即將到來', '已完成', '已取消'];
  const notices = ['您收藏的幸福動物醫院本週有健檢優惠', '毛孩時光寵物美容提供首次體驗 9 折', 'PawStay 寵物旅館尚有週末空房', '貓砂訂閱方案本月免運', '寵物日托體驗優惠本週開放'];
  const favoriteCategories = new Set(favoriteBusinesses.map((business) => business.category));
  const suggested = businesses
    .filter((business) => favoriteCategories.has(business.category) && !favoriteBusinesses.some((favorite) => favorite.id === business.id))
    .slice(0, 5);
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-7">
        <span className="pill mb-3 inline-flex"><CalendarCheck size={16} /> 我的 PetPet</span>
        <h1 className="text-4xl font-black">我的收藏 / 預約中心</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          {groups.map((status) => (
            <DashboardPanel key={status} title={status}>
              {bookings.filter((booking) => booking.status === status).map((booking) => (
                <BookingItem key={booking.id} booking={booking} openDetail={openDetail} cancelBooking={cancelBooking} setEditingBooking={setEditingBooking} requestBooking={requestBooking} />
              ))}
            </DashboardPanel>
          ))}
        </div>
        <div className="space-y-6">
          <DashboardPanel title="我的收藏店家">
            {favoriteBusinesses.map((business) => <MiniBusiness key={business.id} business={business} action="查看" onAction={() => openDetail(business.id)} />)}
          </DashboardPanel>
          <DashboardPanel title="推薦服務">
            {businesses.filter((item) => item.popular).slice(0, 5).map((business) => <MiniBusiness key={business.id} business={business} action="預約" onAction={() => requestBooking(business)} />)}
          </DashboardPanel>
          <DashboardPanel title="猜你喜歡">
            {suggested.map((business) => <MiniBusiness key={business.id} business={business} action="查看" onAction={() => openDetail(business.id)} />)}
          </DashboardPanel>
          <DashboardPanel title="優惠通知">
            {notices.map((notice) => <div key={notice} className="flex gap-3 rounded-3xl bg-white p-4"><Bell className="mt-0.5 text-coral" size={19} /><p className="font-semibold text-cocoa">{notice}</p></div>)}
          </DashboardPanel>
        </div>
      </div>
    </section>
  );
}

function BookingItem({ booking, openDetail, cancelBooking, setEditingBooking, requestBooking }) {
  const business = businesses.find((item) => item.id === booking.businessId);
  return (
    <div className="rounded-3xl bg-white p-4">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div>
          <strong>{booking.name}</strong>
          <p className="mt-1 text-sm text-cocoa">{booking.service} · {booking.date} {booking.time} · {booking.petName}</p>
          <p className="mt-2 text-xs font-semibold text-cocoa/75">{booking.note}</p>
        </div>
        <span className={`status-pill ${booking.status === '已取消' ? 'status-cancel' : booking.status === '已完成' ? 'status-done' : ''}`}>{booking.status}</span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button className="secondary-button" onClick={() => setEditingBooking(booking)} disabled={booking.status === '已取消'}>修改時間</button>
        <button className="secondary-button" onClick={() => cancelBooking(booking.id)} disabled={booking.status === '已取消'}>取消預約</button>
        {business && <button className="secondary-button" onClick={() => requestBooking(business)}><RotateCcw size={17} /> 再次預約</button>}
        <button className="primary-button" onClick={() => openDetail(booking.businessId)}>查看商家</button>
      </div>
    </div>
  );
}

function BusinessPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <span className="pill mb-3 inline-flex"><Building2 size={16} /> B2B 合作模式</span>
        <h1 className="text-4xl font-black">讓更多飼主找到你的服務</h1>
        <p className="mt-3 text-lg leading-8 text-cocoa">用曝光、資訊檢核、評價機制與合作推廣，讓商家看見付費升級價值。</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {plans.map(([name, subtitle, price, features], index) => (
          <div key={name} className={`soft-card lift-card p-6 ${index === 1 ? 'ring-2 ring-coral' : ''}`}>
            {index === 1 && <span className="pill mb-4 inline-flex">最適合成長商家</span>}
            <h2 className="text-2xl font-black">{name}</h2>
            <p className="mt-2 min-h-12 text-cocoa">{subtitle}</p>
            <p className="mt-5 text-3xl font-black">{price}</p>
            <div className="mt-6 space-y-3">{features.map((feature) => <p key={feature} className="flex items-center gap-3 font-semibold text-cocoa"><Check className="text-sage" size={18} /> {feature}</p>)}</div>
          </div>
        ))}
      </div>
      <div className="mt-10">
        <span className="pill mb-3 inline-flex"><TrendingUp size={16} /> 合作成效案例</span>
        <h2 className="text-3xl font-black">為什麼商家願意付費合作</h2>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-4">
        {businessCases.map(([name, metrics, result]) => (
          <div key={name} className="case-card">
            <h3>{name}</h3>
            <div className="mt-4 space-y-3">{metrics.map(([label, value]) => <div key={label} className="flex justify-between gap-3"><span>{label}</span><strong>{value}</strong></div>)}</div>
            <p className="mt-4 rounded-2xl bg-cream p-3 text-sm font-bold text-cocoa">{result}</p>
          </div>
        ))}
      </div>
      <button className="primary-button mt-8">申請成為合作商家</button>
    </section>
  );
}

function GuideModal({ guide, onClose, goToCategory, openDetail }) {
  const recommendedBusinesses = guide.recommended.map((categoryName) => businesses.find((business) => business.category === categoryName && business.verified) || businesses.find((business) => business.category === categoryName)).filter(Boolean);
  return (
    <div className="modal-backdrop">
      <div className="modal-card text-left">
        <button className="icon-button absolute right-4 top-4" onClick={onClose} aria-label="關閉"><X size={20} /></button>
        <div className="mb-5 h-56 overflow-hidden rounded-[1.5rem]">
          <ImageWithFallback src={guide.image} kind="breed" title={guide.name} subtitle={guide.name.includes('貓') ? 'Cat Guide' : 'Dog Guide'} meta={`${guide.personality} · ${guide.cost}`} />
        </div>
        <h2 className="text-3xl font-black">{guide.name}</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Certification label="壽命" value={guide.lifespan} />
          <Certification label="體重" value={guide.weight} />
          <Certification label="個性" value={guide.personality} />
          <Certification label="活動量" value={guide.activity} />
          <Certification label="掉毛程度" value={guide.shedding} />
          <Certification label="新手友善" value={guide.beginner} />
          <Certification label="常見疾病" value={guide.disease} />
          <Certification label="每月成本" value={guide.cost} />
          <Certification label="居住環境" value={guide.environment} />
        </div>
        <p className="mt-5 leading-8 text-cocoa">{guide.tip}</p>
        <div className="mt-6 rounded-3xl bg-cream p-4">
          <h3 className="text-xl font-black">推薦服務</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {guide.recommended.map((categoryName) => <button key={categoryName} className="secondary-button" onClick={() => { onClose(); goToCategory(categoryName); }}>推薦{categoryName}</button>)}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {recommendedBusinesses.map((business) => <button key={business.id} className="primary-button" onClick={() => { onClose(); openDetail(business.id); }}>{business.name}</button>)}
          </div>
        </div>
      </div>
    </div>
  );
}

function BookingModal({ business, onClose, onConfirm }) {
  const [form, setForm] = useState({ service: business.services[0], date: getDefaultBookingDate(), time: '14:30', petName: '', note: '' });
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  return (
    <div className="modal-backdrop">
      <div className="modal-card text-left">
        <button className="icon-button absolute right-4 top-4" onClick={onClose} aria-label="關閉"><X size={20} /></button>
        <span className="pill mb-3 inline-flex"><CalendarCheck size={16} /> 預約表單</span>
        <h2 className="text-2xl font-black">{business.name}</h2>
        <div className="mt-5 grid gap-4">
          <label className="form-field"><span>選擇服務項目</span><select value={form.service} onChange={(event) => update('service', event.target.value)}>{business.services.map((service) => <option key={service}>{service}</option>)}</select></label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="form-field"><span>選擇日期</span><input type="date" value={form.date} onChange={(event) => update('date', event.target.value)} /></label>
            <label className="form-field"><span>選擇時間</span><input type="time" value={form.time} onChange={(event) => update('time', event.target.value)} /></label>
          </div>
          <label className="form-field"><span>寵物姓名</span><input value={form.petName} onChange={(event) => update('petName', event.target.value)} placeholder="例如：奶茶" /></label>
          <label className="form-field"><span>備註</span><textarea value={form.note} onChange={(event) => update('note', event.target.value)} placeholder="可以填寫毛孩狀況、特殊需求或希望店家注意的事" /></label>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button className="secondary-button flex-1 justify-center" onClick={onClose}>取消</button>
          <button className="primary-button flex-1 justify-center" onClick={() => onConfirm(business, form)}>確認預約</button>
        </div>
      </div>
    </div>
  );
}

function EditBookingModal({ booking, onClose, onSave }) {
  const [date, setDate] = useState(booking.date);
  const [time, setTime] = useState(booking.time);
  return (
    <div className="modal-backdrop">
      <div className="modal-card text-left">
        <button className="icon-button absolute right-4 top-4" onClick={onClose} aria-label="關閉"><X size={20} /></button>
        <span className="pill mb-3 inline-flex"><Clock size={16} /> 修改預約時間</span>
        <h2 className="text-2xl font-black">{booking.name}</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="form-field"><span>日期</span><input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
          <label className="form-field"><span>時間</span><input type="time" value={time} onChange={(event) => setTime(event.target.value)} /></label>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button className="secondary-button flex-1 justify-center" onClick={onClose}>取消</button>
          <button className="primary-button flex-1 justify-center" onClick={() => onSave(booking.id, date, time)}>儲存修改</button>
        </div>
      </div>
    </div>
  );
}

function SuccessModal({ message, onClose, navigate }) {
  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <button className="icon-button absolute right-4 top-4" onClick={onClose} aria-label="關閉"><X size={20} /></button>
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sage/15 text-sage"><Check size={34} /></div>
        <h2 className="text-2xl font-black">預約成功</h2>
        <p className="mt-3 leading-7 text-cocoa">{message}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button className="secondary-button flex-1 justify-center" onClick={onClose}>繼續瀏覽</button>
          <button className="primary-button flex-1 justify-center" onClick={() => { onClose(); navigate('dashboard'); }}>查看預約中心</button>
        </div>
      </div>
    </div>
  );
}

function Panel({ title, children }) {
  return <div className="soft-card mt-6 p-6"><h2 className="mb-4 text-2xl font-black">{title}</h2><div className="space-y-3">{children}</div></div>;
}

function DashboardPanel({ title, children }) {
  return <div className="soft-card p-6"><h2 className="mb-4 text-2xl font-black">{title}</h2><div className="space-y-3">{children}</div></div>;
}

function MiniBusiness({ business, action, onAction }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-3xl bg-white p-3">
      <div className="flex min-w-0 items-center gap-3">
        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl">
          <ImageWithFallback src={business.image} kind="mini" title={business.name.slice(0, 2)} subtitle="" meta="" />
        </div>
        <div className="min-w-0"><strong className="line-clamp-1">{business.name}</strong><p className="mt-1 text-sm text-cocoa">{business.category} · {business.rating} 分</p></div>
      </div>
      <button className="secondary-button shrink-0" onClick={onAction}>{action}</button>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }) {
  return <div className="soft-card p-5"><Icon className="mb-3 text-coral" /><p className="text-sm font-bold text-cocoa">{label}</p><p className="mt-1 font-black">{value}</p></div>;
}

function Certification({ label, value }) {
  return <div className="flex items-center justify-between gap-4 rounded-2xl bg-cream p-4"><span className="font-semibold text-cocoa">{label}</span><strong className="text-right">{value}</strong></div>;
}

function VerifiedBadge() {
  return <span className="inline-flex items-center gap-1 rounded-full bg-sage/15 px-3 py-1 text-xs font-black text-[#58704d]"><BadgeCheck size={15} /> PetPet 資訊檢核</span>;
}

function ImageWithFallback({ src, kind = 'business', title, subtitle, meta }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return <FallbackIllustration kind={kind} title={title} subtitle={subtitle} meta={meta} />;
  }
  return (
    <div className={`asset-visual asset-visual-${kind}`}>
      <img src={src} alt={`${title} 圖片`} onError={() => setFailed(true)} />
    </div>
  );
}

function FallbackIllustration({ kind = 'business', title, subtitle, meta }) {
  return (
    <div className={`text-visual text-visual-${kind}`}>
      <div className="visual-pattern" />
      <div className="visual-content">
        <span><PawPrint size={16} /> PetPet</span>
        <strong>{title}</strong>
        {subtitle && <p>{subtitle}</p>}
        {meta && <em>{meta}</em>}
      </div>
    </div>
  );
}

function getDefaultBookingDate() {
  const date = new Date();
  date.setDate(date.getDate() + 3);
  return date.toISOString().slice(0, 10);
}

function Footer() {
  return <footer className="mt-12 border-t border-coffee/10 px-4 py-8 text-center text-sm text-cocoa">PetPet 大學電子商務創業企劃展示。無真登入、無金流、無後端、無寵物交易媒合。</footer>;
}

createRoot(document.getElementById('root')).render(<App />);

