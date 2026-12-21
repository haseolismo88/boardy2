import React, { useState, useEffect, useRef } from 'react';
import {
  Upload,
  User,
  Download,
  X,
  Loader2,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Plus,
  AlignLeft,
  LayoutDashboard,
  Clock,
  Users,
  Box,
  Scan,
  Layers,
  Film,
  MessageSquareQuote,
  MessageCircle,
  Copy,
  Megaphone,
  Sliders,
  FileText,
  ChevronDown,
  ChevronUp,
  Video,
  Wand2,
  RefreshCw
} from 'lucide-react';

// Permintaan Gemini dihantar melalui fungsi Vercel.

// Penjejak model imej yang berjaya digunakan
let lastSuccessfulImageModel = "Gemini 3.1 Flash Image (Nano Banana)";
const getLastImageModelUsed = () => lastSuccessfulImageModel;

const CATEGORIES = [
  { id: 'clothing_top', label: 'Baju / Pakaian Atas' },
  { id: 'clothing_bottom', label: 'Seluar / Skirt' },
  { id: 'hijab_telekung', label: 'Tudung / Hijab / Telekung / Busana Muslimah' },
  { id: 'traditional_wear', label: 'Baju Melayu / Kurta / Baju Kurung / Tradisional' },
  { id: 'shoes', label: 'Kasut / Sneakers' },
  { id: 'jewelry', label: 'Emas / Perak / Barang Kemas' },
  { id: 'perfume', label: 'Wangian / Perfume' },
  { id: 'car_perfume', label: 'Wangian Kereta / Car Freshener' },
  { id: 'supplement', label: 'Suplemen / Kesihatan' },
  { id: 'pest_control', label: 'Racun Serangga / Pest Control' },
  { id: 'beauty', label: 'Produk Kecantikan / Skincare' },
  { id: 'food', label: 'Makanan / Minuman (Umum)' },
  { id: 'coffee_beverage', label: 'Kopi / Teh / Minuman Bancuh (Sachet/Serbuk)' },
  { id: 'sambal_paste', label: 'Sambal / Sos / Pes Masakan / Makanan Frozen' },
  { id: 'snacks_cookies', label: 'Kerepek / Kudapan / Biskut / Coklat (Snacks)' },
  { id: 'home_living', label: 'Perabot / Hiasan Dalaman (Home Decor)' },
  { id: 'bedding_carpet', label: 'Cadar / Bantal / Tilam / Karpet (Bedding)' },
  { id: 'kitchenware', label: 'Peralatan Dapur / Pinggan Mangkuk' },
  { id: 'gardening', label: 'Pokok Hiasan / Baja / Peralatan Berkebun' },
  { id: 'electronics', label: 'Elektronik / Gadget' },
  { id: 'digital_product', label: 'Produk Digital / E-Book / Template / Aplikasi' },
  { id: 'accessories', label: 'Aksesori / Beg / Jam' },
  { id: 'automotive', label: 'Automotif / Penjagaan Kenderaan' },
  { id: 'sports', label: 'Sukan / Peralatan Senaman (Fitness)' },
  { id: 'kids_baby', label: 'Barangan Bayi / Mainan Kanak-kanak' },
  { id: 'pet_supplies', label: 'Keperluan Haiwan Peliharaan (Pets)' },
  { id: 'stationery', label: 'Buku / Alat Tulis / Planner' },
  { id: 'service_car_rental', label: 'Servis - Sewa Kereta / Car Rental' },
  { id: 'service_travel_umrah', label: 'Servis - Pakej Pelancongan / Umrah / Homestay' },
  { id: 'service_catering_event', label: 'Servis - Katering / Dewan Kahwin / Event / Surprise' },
  { id: 'service_restaurant_cafe', label: 'Servis - Kedai Makan / Restoran / Kafe / Foodtruck' },
  { id: 'service_clinic_dental', label: 'Servis - Klinik Gigi / Klinik Kesihatan / Optometris' },
  { id: 'service_barber_salon', label: 'Servis - Barber / Salon Rambut / Grooming' },
  { id: 'service_printing', label: 'Servis - Printing / Cetak Baju / Banner / Sticker' },
  { id: 'service_mua', label: 'Servis - MUA / Makeup Artist / Solekan' },
  { id: 'service_tuition', label: 'Servis - Tuisyen / Kelas Akademik / Seminar' },
  { id: 'service_quran', label: 'Servis - Kelas Mengaji / Al-Quran / Fardhu Ain' },
  { id: 'service_insurance', label: 'Servis - Takaful / Hibah / Insurans' },
  { id: 'service_finance_unit_trust', label: 'Servis - Unit Amanah (Unit Trust) / Pelaburan / Kewangan' },
  { id: 'service_realestate', label: 'Servis - Hartanah / Ejen Perumahan / Renovation' },
  { id: 'service_cleaning', label: 'Servis - Pembersihan / Cuci Karpet / Cleaning' },
  { id: 'service_repair', label: 'Servis - Repair / Aircond / Plumbing / Bengkel' },
  { id: 'service_photography', label: 'Servis - Fotografi / Videografi / Kahwin' },
  { id: 'service_legal', label: 'Servis - Guaman / Konsultasi / Lawyer' },
  { id: 'service_spa', label: 'Servis - Spa / Urutan / Rawatan Kecantikan' },
  { id: 'other', label: 'Lain-lain / Umum (Custom)' }
];

const STORYBOARD_GRID_STYLES = [
  { id: 'asmr_10s', label: 'ASMR Storyboard (Fokus Audio & Tekstur)' },
  { id: 'unboxing', label: 'Unboxing Experience (Step-by-step)' },
  { id: 'unboxing_haul', label: 'Unboxing Parcel Menggunung / Haul Borong' },
  { id: 'review_ugc', label: 'Review UGC Viral (Hook -> Action -> CTA)' },
  { id: 'pov_car', label: 'POV Dalam Kereta (Review / Borak Santai Dashboard)' },
  { id: 'tutorial', label: 'Tutorial / Cara Guna (Edukasi)' },
  { id: 'torture_test', label: 'Eksperimen / Ujian Ketahanan (Demo Kalis Air/Lasak)' },
  { id: 'comparison_vs', label: 'Perbandingan (Biasa vs Produk Kita / Split Test)' },
  { id: 'expectation_reality', label: 'Expectation vs Reality (Komedi / Relatable)' },
  { id: 'pov_tangan', label: 'POV Tangan (First-Person View / Tangan Sahaja)' },
  { id: 'stop_motion', label: 'Stop Motion Kreatif (Pergerakan Objek Tanpa Model)' },
  { id: 'broll_macro', label: 'B-Roll Slow Motion Mewah (Macro / Tekstur / Titisan)' },
  { id: 'goyang_asmr', label: 'Handheld Goyang ASMR (Gaya Tangan Bergoyang Viral TikTok)' },
  { id: 'cinematic_aesthetic', label: 'Cinematic Aesthetic (Soft Tone / B-roll Vlog)' },
  { id: 'grwm', label: 'GRWM / Get Ready With Me (Rutin & Persediaan)' },
  { id: 'storytime_multitask', label: 'Storytime Sambil Buat Kerja (Multi-tasking Vlog)' },
  { id: 'before_after', label: 'Transisi Before & After (Glow-up / Perubahan)' },
  { id: 'hyper_zoom', label: 'Hyper-Zoom Transition (Fast Paced / Laju)' },
  { id: 'anime_style', label: 'Anime Jepun (Gaya Studio Ghibli/Shonen)' },
  { id: 'cartoon_style', label: 'Kartun Comel (Flat/Vector 2D)' },
  { id: 'cute_mascot', label: 'Cute Mascot Commercial (Doodle, Bouncing, Floating Ingredients)' },
  { id: 'doodles', label: 'Doodles (Lukisan Tangan / Conteng Artistik)' },
  { id: '3d_cute_skincare', label: '3D Cute Cinematic Fantasy (Skincare/Komedi/Pixar)' },
  { id: '3d_cute_malaysian_comedy', label: '3D Cute Cinematic Malaysian Comedy' },
  { id: 'pov_pc', label: 'POV Review Depan PC (Meja Setup/Bilik)' },
  { id: 'tabletop_kitchen', label: 'Tabletop Kitchen Review (Estetik Dapur/Masak)' },
  { id: 'diml_vlog', label: 'A Day in My Life (Mini Vlog / Rutin Harian)' },
  { id: 'silent_review', label: 'Silent Review (Tunjuk Produk Tanpa Cakap)' },
  { id: 'top3_listicle', label: 'Listicle / Top 3 Reviu (Pantas & Ringkas)' },
  { id: 'street_interview', label: 'Street Interview (Mic Awam / Interaksi Spontan)' },
  { id: 'podcast', label: 'Sesi Podcast (Bual Bicara / Santai)' },
  { id: 'service_bts', label: 'Servis: Montaj Kerja (Behind The Scenes)' },
  { id: 'service_testimonial', label: 'Servis: Testimoni Klien (Temu bual pelanggan)' },
  { id: 'service_problem_solution', label: 'Servis: Drama Masalah & Solusi (Before/After)' }
];

const STORYBOARD_THEMES = [
  { id: 'casual', label: 'Santai & Gaya Hidup (Lifestyle)' },
  { id: 'comedy', label: 'Sketsa Komedi (Lucu/Kelakar)' },
  { id: 'hype', label: 'Bertenaga & Laju (Hype/Viral)' },
  { id: 'premium', label: 'Mewah & Eksklusif (Premium)' },
  { id: 'emotional', label: 'Emosi & Menyentuh Hati (Sentimental)' },
  { id: 'informative', label: 'Informasi & Fakta (Pendidikan)' },
  { id: 'professional', label: 'Profesional & Boleh Dipercayai (Korporat/Servis)' }
];

const BACKGROUND_OPTIONS = [
  { id: 'auto', label: '✨ Auto (Adaptif Mengikut Kategori & Gaya)' },
  { id: 'studio_minimal', label: '📸 Studio Minimalis (Batu Travertine & Nada Neutral)' },
  { id: 'studio_white', label: '📸 Studio Putih Bersih (Clean Commercial Infinity)' },
  { id: 'studio_dark_luxury', label: '📸 Studio Hitam Mewah & Spotlight Emas (Dark Luxury)' },
  { id: 'studio_pastel', label: '📸 Studio Warna Pastel Ceria (Pop Art / Gen-Z)' },
  { id: 'podium_water', label: '📸 Podium Kristal & Permukaan Air Beriak (Skincare/Perfume)' },
  { id: 'podium_botanical', label: '📸 Podium Kayu & Daun Tropika Segar (Organik/Natural)' },
  { id: 'podcast_studio', label: '🎙️ Studio Podcast Moden (Dinding Akustik & Neon)' },
  { id: 'bedroom_ugc', label: '🛏️ Bilik Tidur Moden & Meja Estetik (UGC / Unboxing)' },
  { id: 'bedroom_cozy_night', label: '🛏️ Bilik Tidur Malam & Lampu Tidur Warm (Cozy Night)' },
  { id: 'living_room_scandi', label: '🛋️ Ruang Tamu Scandinavian & Cahaya Pagi (Golden Hour)' },
  { id: 'living_room_malay', label: '🛋️ Ruang Tamu Rumah Malaysia Moden (Keluarga/Santai)' },
  { id: 'vanity_mirror', label: '💄 Meja Solek Cermin & Lampu Studio (Skincare / GRWM)' },
  { id: 'bathroom_spa', label: '🛁 Bilik Air Mewah Marmar & Cermin (Rutin Cuci Muka/Spa)' },
  { id: 'walkin_closet', label: '👗 Bilik Pakaian / Walk-in Closet Mewah (Fesyen/OOTD)' },
  { id: 'nursery_room', label: '🧸 Bilik Bayi / Ruang Mainan Kanak-kanak Pastel' },
  { id: 'marble_kitchen', label: '🍳 Dapur Estetik Marmar / Tabletop (Makanan / Masak)' },
  { id: 'wooden_kitchen', label: '🍳 Dapur Kayu Klasik & Herba Segar (Home Cooking)' },
  { id: 'dining_table', label: '🍽️ Meja Makan Keluarga Hidangan Penuh (Suasana Makan)' },
  { id: 'cozy_cafe', label: '☕ Kafe Hipster & Lifestyle (Cozy Coffee Shop)' },
  { id: 'mamak_stall', label: '☕ Kedai Mamak / Kopitiam Tempatan (Vibe Santai Malaysia)' },
  { id: 'fine_dining', label: '🍷 Restoran Mewah / Fine Dining Candlelight' },
  { id: 'pc_setup', label: '💻 Meja Setup PC & Lampu RGB Neon (Gadget / Gaming)' },
  { id: 'minimal_desk', label: '💻 Meja Kerja Minimalis Apple Style (Produktif / Buku)' },
  { id: 'corporate_office', label: '🏢 Pejabat Korporat Moden / Bilik Mesyuarat (Profesional)' },
  { id: 'classroom_tuition', label: '📚 Kelas Tuisyen / Bilik Seminar & Papan Putih' },
  { id: 'quran_room', label: '🕌 Ruang Mengaji Estetik / Rehal & Al-Quran (Tenang & Sopan)' },
  { id: 'online_class', label: '💻 Kelas Online / Meja Belajar Laptop & Tablet (Home Learning)' },
  { id: 'urban_street', label: '🏙️ Jalanan Bandar Moden / Bukit Bintang (Street Urban Bokeh)' },
  { id: 'klcc_view', label: '🏙️ Balkoni Skybar Berlatarkan Menara KLCC / Bandaraya' },
  { id: 'kampung_vibe', label: '🌴 Halaman Rumah Kampung Tradisional & Pokok Kelapa' },
  { id: 'pasar_malam', label: '🏮 Suasana Pasar Malam / Gerai Street Food Meriah' },
  { id: 'suburban_porch', label: '🏡 Anjung Rumah Teres Malaysia (Car Porch / Outdoor)' },
  { id: 'nature_park', label: '🌳 Taman Tasik / Alam Semula Jadi Hijau (Fresh Nature)' },
  { id: 'tropical_beach', label: '🏖️ Pantai Tropika Pasir Putih & Laut Biru (Pulau/Percutian)' },
  { id: 'waterfall_jungle', label: '🌿 Hutan Hujan Tropika & Air Terjun Segar' },
  { id: 'flower_garden', label: '🌸 Taman Bunga Ros & Lavender Mekar (Wangian/Romantik)' },
  { id: 'camping_site', label: '⛺ Tapak Perkhemahan / Glamping Tepi Sungai' },
  { id: 'car_interior', label: '🚗 Dalam Kereta Moden / Dashboard Seat Kulit (POV Kereta)' },
  { id: 'car_wash_garage', label: '🔧 Bengkel / Detailing Garage Berlampu LED Hexagonal' },
  { id: 'gym_fitness', label: '🏋️ Gym Moden & Peralatan Kecergasan (Sukan/Suplemen)' },
  { id: 'sports_court', label: '👟 Gelanggang Sukan / Trek Larian Outdoor' },
  { id: 'luxury_hotel', label: '🏨 Lobi / Suite Hotel 5 Bintang Eksklusif (Premium & Elegan)' },
  { id: 'fashion_boutique', label: '🛍️ Butik Fesyen / Pusat Membeli-belah Mewah (Shopping Mall)' },
  { id: 'pharmacy_clinic', label: '⚕️ Farmasi / Klinik Estetik Bersih (Kesihatan/Skincare)' },
  { id: 'cute_3d_fantasy', label: '🦄 Dunia Fantasi 3D Pastel (Awan Gebu & Buih Sabun)' },
  { id: 'cyberpunk_neon', label: '🌌 Dunia Masa Depan Cyberpunk & Lampu Neon' },
  { id: 'actual_workspace', label: '🛠️ Ruang Kerja Sebenar (Montaj Servis / Tapak Projek BTS)' }
];

const SHEET_TYPES = [
  { id: 'product', label: 'Produk / Botol / Kotak (Multi-Angle & Label)' },
  { id: 'character', label: 'Karakter / Model (Turnaround & Muka)' }
];

const SHEET_STYLES = [
  { id: 'photorealistic', label: 'Photorealistic / Studio Lighting (Gambar Real)' },
  { id: 'blueprint_sketch', label: 'Technical Sketch / Blueprint (Lakarsah Teknikal)' },
  { id: '3d_render', label: '3D Clay / Clean Render (Gaya Pixar/Game Aset)' }
];

const VIDEO_SCENE_THEMES = [
  { id: 'review_ugc', label: 'Review UGC (Hook -> Demo -> Hasil)' },
  { id: 'goyang_asmr', label: 'Handheld Goyang ASMR (Gaya Tangan Bergoyang Viral TikTok)' },
  { id: 'pov_car', label: 'POV Dalam Kereta (Review / Sembang Santai)' },
  { id: 'drama_komedi', label: 'Sketsa Komedi (Masalah -> Solusi -> CTA)' },
  { id: 'expectation_reality', label: 'Expectation vs Reality (Jangkaan vs Realiti)' },
  { id: 'cinematic_story', label: 'Cinematic Story (Misteri -> Tindakan -> Resolusi)' },
  { id: 'tutorial_step', label: 'Tutorial Step-by-Step (Sedia -> Guna -> Siap)' },
  { id: 'torture_test', label: 'Eksperimen / Ujian Ketahanan (Uji -> Bukti -> Hasil)' },
  { id: 'comparison_vs', label: 'Perbandingan (Masalah Lama vs Kelebihan Produk Kita)' },
  { id: 'broll_macro', label: 'B-Roll Slow Motion Mewah (Fokus Tekstur & Sinematik)' },
  { id: 'stop_motion', label: 'Stop Motion Kreatif (Fokus Pergerakan Produk)' },
  { id: 'storytime_multitask', label: 'Storytime Sambil Buat Kerja (Multi-tasking Vlog)' },
  { id: 'unboxing_haul', label: 'Unboxing Parcel Menggunung / Haul Borong' },
  { id: '3d_cute_skincare', label: '3D Cute Cinematic Fantasy (Pixar Style)' },
  { id: '3d_cute_malaysian_comedy', label: '3D Cute Cinematic Malaysian Comedy' },
  { id: 'podcast', label: 'Sesi Podcast (Bual Bicara / Santai)' },
  { id: 'pov_pc', label: 'POV Review Depan PC (Meja Setup/Bilik)' },
  { id: 'asmr_unboxing', label: 'ASMR Unboxing (Fokus Audio & Estetik)' },
  { id: 'grwm', label: 'GRWM (Get Ready With Me / Rutin)' },
  { id: 'street_interview', label: 'Street Interview (Tanya Awam Spontan)' },
  { id: 'vlog_diml', label: 'A Day in My Life (Mini Vlog / Harian)' },
  { id: 'silent_review', label: 'Silent Review (Reaksi Tanpa Suara)' },
  { id: 'before_after', label: 'Before & After (Glow up / Transformasi)' },
  { id: 'doodles', label: 'Doodles (Lukisan Tangan / Gaya TikTok Viral)' },
  { id: 'top3_listicle', label: 'Listicle / Top 3 Pilihan (Pantas)' },
  { id: 'pov_tangan', label: 'POV Tangan (Tunjuk Tangan Sahaja)' },
  { id: 'service_bts', label: 'Servis: Montaj Kerja (Behind The Scenes)' },
  { id: 'service_testimonial', label: 'Servis: Testimoni Klien (Temu bual pelanggan)' },
  { id: 'service_problem_solution', label: 'Servis: Drama Masalah & Solusi (Before/After)' }
];

// Pilihan Durasi & Panel baharu mengikut spesifikasi pengguna + Formula 5s = 12 patah perkataan
const STORYBOARD_DURATIONS = [
  { id: '10_2', duration: 10, panelSec: 2, panels: 5, defaultPromptInterval: 10, label: '10 Saat — Panel 2 Saat (5 Panel • 24 Perkataan)' },
  { id: '15_3', duration: 15, panelSec: 3, panels: 5, defaultPromptInterval: 15, label: '15 Saat — Panel 3 Saat (5 Panel • 36 Perkataan)' },
  { id: '20_2', duration: 20, panelSec: 2, panels: 10, defaultPromptInterval: 10, label: '20 Saat — Panel 2 Saat (10 Panel • 48 Perkataan)' },
  { id: '30_3', duration: 30, panelSec: 3, panels: 10, defaultPromptInterval: 15, label: '30 Saat — Panel 3 Saat (10 Panel • 72 Perkataan)' },
  { id: '40_2', duration: 40, panelSec: 2, panels: 20, defaultPromptInterval: 10, label: '40 Saat — Panel 2 Saat (20 Panel • 96 Perkataan)' },
  { id: '45_3', duration: 45, panelSec: 3, panels: 15, defaultPromptInterval: 15, label: '45 Saat — Panel 3 Saat (15 Panel • 108 Perkataan)' }
];

// Pilihan Pecahan Prompt Ayat Video (Setiap 10 Saat atau Setiap 15 Saat)
const PROMPT_INTERVAL_OPTIONS = [
  { id: 10, label: 'Setiap 10 Saat', words: 24, desc: '24 patah perkataan / segmen' },
  { id: 15, label: 'Setiap 15 Saat', words: 36, desc: '36 patah perkataan / segmen' }
];

// Pilihan Durasi & Panel Khusus Untuk Menu Drama/Content AI (Setiap Panel = 3 Saat, Prompt Modular = Setiap 15 Saat)
const DRAMA_DURATIONS = [
  { id: '30', duration: 30, panelSec: 3, panels: 10, segments: 2, totalWords: 72, label: '30 Saat — 10 Panel (3s/Panel • 2 Prompt 15s • 72 Perkataan)' },
  { id: '45', duration: 45, panelSec: 3, panels: 15, segments: 3, totalWords: 108, label: '45 Saat — 15 Panel (3s/Panel • 3 Prompt 15s • 108 Perkataan)' },
  { id: '60', duration: 60, panelSec: 3, panels: 20, segments: 4, totalWords: 144, label: '60 Saat — 20 Panel (3s/Panel • 4 Prompt 15s • 144 Perkataan)' },
  { id: '75', duration: 75, panelSec: 3, panels: 25, segments: 5, totalWords: 180, label: '75 Saat — 25 Panel (3s/Panel • 5 Prompt 15s • 180 Perkataan)' },
  { id: '90', duration: 90, panelSec: 3, panels: 30, segments: 6, totalWords: 216, label: '90 Saat — 30 Panel (3s/Panel • 6 Prompt 15s • 216 Perkataan)' }
];

// Pilihan Gaya Visual untuk Drama/Content AI
const DRAMA_VISUAL_STYLES = [
  { id: 'cinematic_malay_drama', label: '🎬 Sinematik Drama TV / Filem Malaysia (Realistik 4K)' },
  { id: 'ugc_realistic_pov', label: '📱 Realistik Santai / Gaya Telefon Pintar (POV Viral)' },
  { id: 'malay_comedy_skit', label: '😂 Sketsa Komedi Santai Malaysia (Ekspresif & Relatable)' },
  { id: 'emotional_short_film', label: '🥹 Filem Pendek Emosi / Menyentuh Hati (Warm Cinematic)' },
  { id: 'thriller_mystery', label: '🕵️ Misteri / Suspen / Plot Twist (Dramatic Lighting)' },
  { id: '3d_pixar_malay', label: '🧸 Animasi 3D Comel Gaya Pixar (Karakter Malaysia)' },
  { id: 'anime_cinematic', label: '✨ Anime Sinematik (Gaya Studio Ghibli / Makoto Shinkai)' }
];

// Pilihan Loghat Melayu Natural untuk Drama/Content AI
const DRAMA_DIALECTS = [
  {
    id: 'melayu_santai_natural',
    label: '🇲🇾 Loghat Melayu Santai Harian (Natural Malaysia)',
    instruction: 'Gunakan bahasa Melayu percakapan harian Malaysia yang sangat natural, hidup, dan tidak skema (contoh: "weh", "lah", "kan", "takkanlah", "serius ke", "awak/kau/aku/korang" mengikut kesesuaian watak).'
  },
  {
    id: 'loghat_utara_natural',
    label: '🌾 Loghat Utara Natural (Kedah / Penang / Perlis)',
    instruction: 'Gunakan loghat Melayu Utara yang natural dan bersahaja (contoh: "hang", "hangpa", "cheq", "awat", "pi mana", "elok sangat", "dok buat apa") tanpa berlebih-lebihan supaya mudah difahami.'
  },
  {
    id: 'loghat_timur_natural',
    label: '🌊 Loghat Pantai Timur Natural (Kelantan / Terengganu)',
    instruction: 'Gunakan loghat Melayu Pantai Timur yang natural dan mesra (contoh: "demo", "kawe", "bakpo", "molek", "gi mano", "toksoh", "bereh") yang mengalir lancar seperti perbualan sebenar.'
  },
  {
    id: 'loghat_nogori_natural',
    label: '🏔️ Loghat Negeri Sembilan Natural (Nogori)',
    instruction: 'Gunakan loghat Negeri Sembilan yang natural dan bersahaja (contoh: "ekau", "den", "apo", "ghaso", "elok bona", "janganlah macam tu") seperti drama kampung/moden Malaysia.'
  },
  {
    id: 'melayu_kampung_klasik',
    label: '🏡 Loghat Melayu Kampung / Keluarga Mesra',
    instruction: 'Gunakan bahasa Melayu perbualan keluarga/kampung yang mesra, lembut, dan menyentuh hati (contoh: "mak", "abang", "dik", "alaa", "yelah", "jangan risau sangat").'
  },
  {
    id: 'melayu_urban_kl',
    label: '🏙️ Loghat Melayu Urban KL / Gen-Z Santai',
    instruction: 'Gunakan bahasa Melayu urban KL yang moden dan natural (contoh: "weyh", "teruknya", "jujur cakap", "relaks lah", "memang padu") sambil mengekalkan majoriti perkataan Bahasa Melayu.'
  }
];

const HOOK_STYLES = [
  { id: 'auto', label: '✨ Auto (Ikut Kesesuaian AI)' },
  { id: 'pain_point', label: '😫 Hook Masalah / Pain Point ("Penat kan bila setiap kali...")' },
  { id: 'reverse_psych', label: '🤫 Hook Reverse Psychology ("Jangan beli selagi tak tahu...")' },
  { id: 'secret_reveal', label: '🤯 Hook Terkejut / Rahsia ("Patutlah ramai sorok rahsia ni...")' },
  { id: 'question_relatable', label: '🤔 Hook Soalan Relatable ("Siapa kat sini selalu kena macam ni?")' },
  { id: 'asmr_visual', label: '🎧 Hook Visual / ASMR (Fokus bunyi & tekstur dekat)' },
  { id: 'promo_hype', label: '🔥 Hook Promosi / Berbaloi ("Biar betul kualiti macam ni?!")' },
  { id: 'regret_late', label: '😭 Hook Menyesal Lambat Tahu ("Menyesal baru jumpa benda ni sekarang...")' },
  { id: 'unpopular_opinion', label: '🗣️ Hook Unpopular Opinion ("Mungkin ramai tak setuju, tapi...")' },
  { id: 'stop_scrolling', label: '🛑 Hook Stop Scrolling ("Eh jap! Jangan scroll kalau korang...")' },
  { id: 'comparison_shock', label: '⚖️ Hook Perbandingan ("Dulu habis ratusan ringgit, sekarang...")' },
  { id: 'honest_review', label: '💯 Hook Jujur / Brutal ("Jujur cakap, awalnya aku ingat hype je...")' },
  { id: 'fomo_viral', label: '🏃‍♂️ Hook FOMO / Takut Habis ("Patutlah selalu sold out kat TikTok!")' },
  { id: 'mistake_warning', label: '⚠️ Hook Kesilapan Biasa ("Ramai masih buat silap ni bila...")' },
  { id: 'time_saver', label: '⏱️ Hook Jimat Masa ("Tak sampai 5 minit pun dah siap!")' },
  { id: 'budget_saver', label: '💸 Hook Jimat Duit / B40 Friendly ("Bajet ciput tapi nak hasil mewah?")' },
  { id: 'husband_wife_praise', label: '💑 Hook Pasangan Puji ("Suami/Isteri tegur kenapa nampak lain...")' },
  { id: 'before_after_shock', label: '✨ Hook Transformasi ("Tengok beza sebelum dan selepas guna ni...")' },
  { id: 'myth_buster', label: '❌ Hook Bongkar Mitos ("Jangan percaya mitos pasal...")' },
  { id: 'pov_situation', label: '👀 Hook Situasi POV ("POV: Bila kau dah jumpa penyelamat hidup...")' },
  { id: 'top_reason', label: '🔢 Hook 3 Sebab Utama ("Ini 3 sebab kenapa korang wajib ada...")' },
  { id: 'gift_idea', label: '🎁 Hook Idea Hadiah ("Pening nak bagi hadiah apa? Nah tengok ni...")' },
  { id: 'daily_essential', label: '👜 Hook Barang Wajib Bawa ("Barang wajib ada dalam beg setiap hari!")' },
  { id: 'skeptical_to_believer', label: '🤨 Hook Dari Ragu ke Yakin ("Ingatkan indah khabar dari rupa, rupanya...")' },
  { id: 'sensory_trigger', label: '🤤 Hook Deria Bau / Rasa ("Bau/Rasa dia memang buat ketagih weh!")' },
  { id: 'lifehack_trick', label: '💡 Hook Life Hack ("Baru tahu ada cara lagi senang nak...")' },
  { id: 'local_pride', label: '🇲🇾 Hook Produk Lokal Padu ("Produk tempatan tapi kualiti antarabangsa!")' },
  { id: 'service_problem_urgent', label: '🛠️ [Servis] Masalah Cemas ("Panik bila tiba-tiba rosak / bermasalah?")' },
  { id: 'service_parent_worry', label: '👨‍👩‍👧 [Servis Pendidikan/Mengaji] Kerisauan Ibu Bapa ("Risau anak masih merangkak membaca/mengaji?")' },
  { id: 'service_trust_proof', label: '🤝 [Servis] Bukti Kepercayaan ("Kenapa beratus pelanggan pilih servis kami?")' },
  { id: 'service_hidden_cost', label: '🧾 [Servis] Tiada Caj Tersembunyi ("Takut kena ketuk harga? Sini kami terangkan...")' },
  { id: 'service_busy_life', label: '🏠 [Servis] Tiada Masa / Sibuk ("Sibuk kerja sampai tak sempat nak uruskan?")' },
  { id: 'service_before_after', label: '🔄 [Servis] Hasil Kerja ("Tengok keadaan sebelum dan selepas team kami...")' },
  { id: 'service_consultation', label: '💬 [Servis] Nasihat Pakar ("Ramai abaikan tanda-tanda awal ni...")' },
  { id: 'service_event_dream', label: '🎉 [Servis Majlis/Travel] Impian Pelanggan ("Nak majlis/percutian tenang tanpa pening kepala?")' },
  { id: 'service_slot_limited', label: '📅 [Servis] Slot Terhad ("Slot bulan ni dah hampir penuh, cepat cop!")' },
  { id: 'service_client_story', label: '🌟 [Servis] Kisah Pelanggan ("Kisah klien kami yang dulunya buntu...")' },
  { id: 'service_finance_saving', label: '📈 [Servis Kewangan/Unit Amanah] Gandakan Simpanan ("Simpan duit tapi tak berkembang? Ini cara bijak...")' }
];

const STORYBOARD_LANGUAGES = [
  { id: 'malay_casual', label: 'BM Santai / Gaya TikTok (Korang/Kita - Natural)' },
  { id: 'malay', label: 'Bahasa Melayu Standard' },
  { id: 'manglish', label: 'Bahasa Rojak / Manglish (BM + English Santai)' },
  { id: 'loghat_utara', label: 'Loghat Utara (Kedah / Penang - Hangpa/Kami)' },
  { id: 'loghat_timur', label: 'Loghat Pantai Timur (Kelantan / Terengganu)' },
  { id: 'malay_formal', label: 'BM Formal / Profesional (Korporat & Servis)' },
  { id: 'english', label: 'English (Casual UGC)' }
];

const GENDERS = [
  { id: 'female', label: 'Perempuan' },
  { id: 'male', label: 'Lelaki' },
  { id: 'unisex', label: 'Unisex' },
  { id: 'couple_mf', label: 'Pasangan (Lelaki & Perempuan)' },
  { id: 'couple_teacher_student', label: 'Guru & Pelajar (Cikgu/Ustazah & Kanak-kanak)' },
  { id: 'no_model', label: 'Tiada Model (Produk Sahaja)' }
];

const ETHNICITIES = [
  { id: 'malay', label: 'Melayu' },
  { id: 'chinese', label: 'Cina' },
  { id: 'indian', label: 'India' },
  { id: 'pan_asian', label: 'Pan-Asian' },
  { id: 'caucasian', label: 'Mat Salleh (Caucasian)' }
];

const AGE_RANGES = [
  { id: 'child', label: 'Kanak-kanak (5-10 Tahun)' },
  { id: 'teen', label: 'Remaja (15-19 Tahun)' },
  { id: 'young_adult', label: 'Dewasa Muda (20-30 Tahun)' },
  { id: 'adult', label: 'Dewasa (31-50 Tahun)' }
];

const ASPECT_RATIOS = [
  { id: '16:9', label: '16:9 Landscape (Sesuai untuk Storyboard)', class: 'aspect-[16/9]', keyword: 'Wide Landscape aspect ratio 16:9, cinematic wide shot', width: 1024, height: 576 },
  { id: '1:1', label: '1:1 Square (Instagram/FB)', class: 'aspect-square', keyword: 'Square aspect ratio 1:1', width: 1024, height: 1024 },
  { id: '9:16', label: '9:16 Portrait (TikTok/Reels)', class: 'aspect-[9/16]', keyword: 'Vertical Portrait aspect ratio 9:16, tall image, full height', width: 576, height: 1024 }
];

const MALAY_HIJAB_STYLES = [
  "Malay-Korean mix woman wearing shawl hijab fully covering the chest with soft pleated side drape, slim youthful face, Gen-Z Korean makeup, straight eyeliner with soft outer curve, medium lashes, coral eyeshadow",
  "Malay woman wearing layered shawl hijab, angular face, prominent cheekbones, bold lifted eyeliner, thick eyelashes, brown smokey eyeshadow, defined lips with mauve lipstick, clear complexion",
  "Malay-Chinese mix woman wearing bawal hijab neatly folded, slim V-shape face, straight nose, thin soft eyeliner, natural curled lashes, soft peach eyeshadow, small lips with rosy matte lipstick, smooth matte skin"
];

const CTA_OPTIONS = [
  { id: '', label: 'Auto (Biar AI jana secara rawak)' },
  { id: 'Klik beg kuning di bawah sekarang!', label: 'Beli di beg kuning' },
  { id: 'Dapatkan sekarang sebelum stok habis!', label: 'Beli Sekarang (Stok Terhad)' },
  { id: 'Klik link WhatsApp di bio sekarang.', label: 'WhatsApp sekarang' },
  { id: 'Tekan pautan di bio untuk info.', label: 'Klik link di bio' },
  { id: 'Rebut harga promosi hari ini sahaja!', label: 'Dapatkan harga promosi' },
  { id: 'Komen NAK sekarang untuk kami DM!', label: 'Komen "NAK" (Interaksi)' },
  { id: 'Tempah slot anda hari ini juga!', label: 'Tempah slot sekarang (Servis)' },
  { id: 'Tebus kod promo penghantaran percuma sekarang!', label: 'Guna Kod Promo (Free Shipping)' }
];

const BATCH_SIZES = [1, 2, 4];

// ============================================================================
// FUNGSI FORMULA PERKATAAN, PEMBAHAGIAN SEGMEN & UTILITI
// ============================================================================

/**
 * Formula tetap: Setiap 5 saat = 12 patah perkataan (2.4 patah perkataan / saat)
 */
const calculateTargetWords = (seconds) => Math.round((seconds / 5) * 12);

/**
 * Kira patah perkataan secara tepat untuk Bahasa Melayu & Inggeris
 * (Perkataan berganda seperti "hari-hari" dikira 1 patah perkataan)
 */
const countWords = (text) => {
  if (!text || typeof text !== 'string') return 0;
  return text
    .trim()
    .split(/\s+/)
    .map((w) => w.replace(/^[^a-zA-Z0-9\u00C0-\u024F]+|[^a-zA-Z0-9\u00C0-\u024F]+$/g, ''))
    .filter(Boolean).length;
};

/**
 * Kira patah perkataan dialog yang dituturkan sahaja (abaikan label nama watak seperti "Aiman:")
 */
const countSpokenWords = (text) => {
  if (!text || typeof text !== 'string') return 0;
  const withoutSpeakerTags = text.replace(/(?:^|\n|\s)[A-Za-zÀ-ÿ0-9_ ]{1,24}:(?=\s)/g, ' ');
  return countWords(withoutSpeakerTags);
};

/**
 * Format saat ke format mm:ss (contoh: 0 -> "0:00", 15 -> "0:15", 75 -> "1:15")
 */
const formatSec = (totalSeconds) => {
  const safeSec = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(safeSec / 60);
  const secs = safeSec % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Bina jadual segmen prompt berdasarkan durasi penuh, durasi panel (2s/3s), dan pilihan chunk (10s/15s)
 */
const buildTimeChunks = (totalDuration, panelSec, chunkSec) => {
  const totalPanels = Math.round(totalDuration / panelSec);
  const chunks = [];
  let startSec = 0;
  let chunkIndex = 1;

  while (startSec < totalDuration) {
    const endSec = Math.min(startSec + chunkSec, totalDuration);
    const duration = endSec - startSec;
    const targetWords = calculateTargetWords(duration);
    const panelStart = Math.floor(startSec / panelSec) + 1;
    const panelEnd = Math.min(totalPanels, Math.ceil(endSec / panelSec));

    chunks.push({
      chunkIndex,
      startSec,
      endSec,
      duration,
      timeRange: `${formatSec(startSec)} - ${formatSec(endSec)}`,
      panelStart,
      panelEnd,
      targetWords
    });

    startSec = endSec;
    chunkIndex += 1;
  }

  return chunks;
};

/**
 * Agihkan sasaran perkataan per panel supaya jumlah keseluruhan tepat mengikut formula 5s = 12 perkataan
 */
const buildPanelWordTargets = (totalDuration, panelSec) => {
  const totalPanels = Math.round(totalDuration / panelSec);
  const totalWords = calculateTargetWords(totalDuration);
  const baseWords = Math.floor(totalWords / totalPanels);
  const remainder = totalWords - baseWords * totalPanels;

  return Array.from({ length: totalPanels }, (_, i) => {
    return i < remainder ? baseWords + 1 : baseWords;
  });
};

/**
 * Pecahkan Skrip Khas pengguna secara verbatim (100% tepat tanpa ubah walau satu perkataan) merentasi semua panel
 */
const splitExactScriptAcrossPanels = (scriptText, panelsCount) => {
  const tokens = (scriptText || '').trim().split(/\s+/).filter(Boolean);
  if (!panelsCount || panelsCount <= 0) return [];
  if (tokens.length === 0) return Array(panelsCount).fill('');

  const base = Math.floor(tokens.length / panelsCount);
  const remainder = tokens.length % panelsCount;
  const result = [];
  let cursor = 0;

  for (let i = 0; i < panelsCount; i++) {
    const take = base + (i < remainder ? 1 : 0);
    result.push(tokens.slice(cursor, cursor + take).join(' '));
    cursor += take;
  }
  return result;
};

/**
 * Pecahkan Skrip Khas pengguna secara verbatim merentasi segmen prompt (10s atau 15s)
 */
const splitExactScriptAcrossChunks = (
  scriptText,
  duration,
  panelSec,
  promptIntervalSec,
  chunksSpec,
  exactPanelDialogues = []
) => {
  if (!Array.isArray(chunksSpec) || chunksSpec.length === 0) return [];
  if (chunksSpec.length === 1) return [(scriptText || '').trim()];

  // Jika segmen sejajar tepat dengan sempadan panel, gabungkan terus daripada pecahan panel
  if (promptIntervalSec % panelSec === 0 && exactPanelDialogues.length > 0) {
    return chunksSpec.map((c) =>
      exactPanelDialogues
        .slice(c.panelStart - 1, c.panelEnd)
        .filter(Boolean)
        .join(' ')
    );
  }

  const tokens = (scriptText || '').trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return chunksSpec.map(() => '');

  const result = [];
  let cursor = 0;
  chunksSpec.forEach((c, idx) => {
    if (idx === chunksSpec.length - 1) {
      result.push(tokens.slice(cursor).join(' '));
    } else {
      const share = Math.round((c.duration / duration) * tokens.length);
      const take = Math.max(0, Math.min(tokens.length - cursor, share));
      result.push(tokens.slice(cursor, cursor + take).join(' '));
      cursor += take;
    }
  });
  return result;
};

const getBase64FromUrl = (dataUrl) => dataUrl.split(',')[1];
const getMimeTypeFromUrl = (dataUrl) => dataUrl.substring(dataUrl.indexOf(':') + 1, dataUrl.indexOf(';'));

/**
 * Mampatkan gambar rujukan (produk/wajah/anchor) ke maks 1024px JPEG supaya tidak melebihi had payload API
 */
const compressImageForApi = (base64, mimeType, maxDimension = 1024, quality = 0.85) => {
  return new Promise((resolve) => {
    try {
      if (!base64) {
        resolve({ base64, mimeType });
        return;
      }
      const img = new Image();
      img.onload = () => {
        const { width, height } = img;
        if (width <= maxDimension && height <= maxDimension && base64.length < 450000) {
          resolve({ base64, mimeType });
          return;
        }
        const scale = Math.min(1, maxDimension / Math.max(width, height));
        const targetW = Math.max(1, Math.round(width * scale));
        const targetH = Math.max(1, Math.round(height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, targetW, targetH);
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve({
          base64: compressedDataUrl.split(',')[1],
          mimeType: 'image/jpeg'
        });
      };
      img.onerror = () => resolve({ base64, mimeType });
      img.src = `data:${mimeType};base64,${base64}`;
    } catch (_) {
      resolve({ base64, mimeType });
    }
  });
};

/**
 * Ekstrak teks respons dengan selamat sambil menapis bahagian "thought" daripada model thinking
 */
const extractTextFromCandidate = (data) => {
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const nonThoughtParts = parts.filter((p) => typeof p.text === 'string' && !p.thought);
  if (nonThoughtParts.length > 0) {
    return nonThoughtParts.map((p) => p.text).join('\n').trim();
  }
  const anyTextPart = parts.find((p) => typeof p.text === 'string');
  return anyTextPart?.text?.trim() || "";
};

/**
 * Huraikan JSON dengan selamat walaupun dibalut markdown code fence
 */
const safeJsonParse = (rawText) => {
  if (!rawText) return null;
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch (_) {
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
    }
    throw new Error("Format JSON daripada AI tidak sah. Sila cuba jana semula.");
  }
};

/**
 * Ekstrak gambar inlineData / inline_data daripada respons Gemini Image
 */
const extractImageFromCandidate = (result) => {
  const candidates = result?.candidates || [];
  for (const cand of candidates) {
    const parts = cand?.content?.parts || [];
    for (const part of parts) {
      const inline = part?.inlineData || part?.inline_data;
      if (inline?.data) {
        const outMime = inline.mimeType || inline.mime_type || 'image/png';
        return `data:${outMime};base64,${inline.data}`;
      }
    }
  }
  return null;
};

// ============================================================================
// FUNGSI PANGGILAN GEMINI API DENGAN EXPONENTIAL BACKOFF
// ============================================================================

const fetchWithRetry = async (url, options, maxRetries = 2) => {
  let lastError = null;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await fetch(url, options);
      if (response.status === 429 || response.status >= 500) {
        if (attempt < maxRetries) {
          const delayMs = 1000 * Math.pow(2, attempt);
          await new Promise((res) => setTimeout(res, delayMs));
          continue;
        }
      }
      return response;
    } catch (err) {
      lastError = err;
      if (attempt < maxRetries) {
        const delayMs = 1000 * Math.pow(2, attempt);
        await new Promise((res) => setTimeout(res, delayMs));
        continue;
      }
      throw lastError;
    }
  }
  throw lastError || new Error("Ralat rangkaian semasa menghubungi API.");
};

/**
 * Panggilan teks/JSON rasmi Gemini Canvas (gemini-3-flash-preview)
 */
const callGeminiWithTextFallback = async (parts, generationConfig = null) => {
  const apiUrl = `/api/gemini?model=gemini-3-flash-preview`;
  const body = { contents: [{ role: 'user', parts }] };
  if (generationConfig) body.generationConfig = generationConfig;

  let lastErrMsg = "Ralat API Google";
  try {
    const response = await fetchWithRetry(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const data = await response.json().catch(() => ({}));

    if (response.ok) {
      const text = extractTextFromCandidate(data);
      if (text) return text;
      lastErrMsg = "Model gemini-3-flash-preview memulangkan respons kosong.";
    } else {
      lastErrMsg = data?.error?.message || `HTTP ${response.status}`;
    }
  } catch (err) {
    lastErrMsg = err.message || lastErrMsg;
  }

  throw new Error(lastErrMsg);
};

const analyzeProductImage = async (base64Image, mimeType) => {
  const compressed = await compressImageForApi(base64Image, mimeType, 1024, 0.85);
  return callGeminiWithTextFallback([
    { text: "Describe product visual details concisely in English. Focus on brand, color, packaging, and key features." },
    { inlineData: { mimeType: compressed.mimeType, data: compressed.base64 } }
  ]);
};

const callGeminiTextGen = async (prompt) => {
  return callGeminiWithTextFallback([{ text: prompt }]);
};

const callGeminiJsonGen = async (prompt, base64Image = null, mimeType = null) => {
  const parts = [{ text: prompt }];
  if (base64Image && mimeType) {
    const compressed = await compressImageForApi(base64Image, mimeType, 1024, 0.85);
    parts.push({ inlineData: { mimeType: compressed.mimeType, data: compressed.base64 } });
  }
  const text = await callGeminiWithTextFallback(parts, { responseMimeType: "application/json" });
  return text ? safeJsonParse(text) : null;
};

/**
 * Penjanaan imej berdaya tahan tinggi untuk Gemini Canvas:
 * 1. Mampatkan gambar rujukan secara automatik (elak ralat saiz payload besar).
 * 2. Guna URL literal rasmi gemini-3.1-flash-image dan fallback gemini-3.1-flash-lite-image dengan ?key=${apiKey}.
 * 3. Sesuaikan payload (dengan/tanpa imageConfig & responseModalities IMAGE vs TEXT+IMAGE) secara automatik.
 */
const callGeminiImageGen = async (productImagesData, prompt, aspectRatio = '9:16', modelBase64 = null, modelMimeType = null) => {
  // Mampatkan semua gambar rujukan sebelum dihantar
  const compressedProductImgs = await Promise.all(
    (productImagesData || []).map((img) => compressImageForApi(img.base64, img.mimeType, 1024, 0.85))
  );
  const compressedModelImg =
    modelBase64 && modelMimeType ? await compressImageForApi(modelBase64, modelMimeType, 1024, 0.85) : null;

  const parts = [{ text: prompt }];
  compressedProductImgs.forEach((img) => {
    if (img?.base64) {
      parts.push({ inlineData: { mimeType: img.mimeType, data: img.base64 } });
    }
  });
  if (compressedModelImg?.base64) {
    parts.push({ inlineData: { mimeType: compressedModelImg.mimeType, data: compressedModelImg.base64 } });
  }

  // Pelan variasi konfigurasi mengikut keserasian setiap model Gemini Image
  const configVariants = [
    { responseModalities: ["IMAGE"], imageConfig: { aspectRatio } },
    { responseModalities: ["TEXT", "IMAGE"], imageConfig: { aspectRatio } },
    { responseModalities: ["IMAGE"] },
    { responseModalities: ["TEXT", "IMAGE"] }
  ];

  const diagnosticErrors = [];
  const imageTargets = [
    {
      id: 'gemini-3.1-flash-image',
      label: 'Gemini 3.1 Flash Image (Nano Banana)',
      url: `/api/gemini?model=gemini-3.1-flash-image`
    },
    {
      id: 'gemini-3.1-flash-lite-image',
      label: 'Gemini 3.1 Flash Lite Image',
      url: `/api/gemini?model=gemini-3.1-flash-lite-image`
    }
  ];

  for (const modelEntry of imageTargets) {
    const url = modelEntry.url;

    for (let vIdx = 0; vIdx < configVariants.length; vIdx++) {
      const genConfig = configVariants[vIdx];
      try {
        const response = await fetchWithRetry(
          url,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ role: 'user', parts }],
              generationConfig: genConfig
            })
          },
          1
        );

        const result = await response.json().catch(() => ({}));

        if (response.ok) {
          const dataUrl = extractImageFromCandidate(result);
          if (dataUrl) {
            lastSuccessfulImageModel = modelEntry.label;
            return dataUrl;
          }

          const finishReason = result?.candidates?.[0]?.finishReason || result?.promptFeedback?.blockReason || "NO_IMAGE";
          const returnedText = extractTextFromCandidate(result);
          diagnosticErrors.push(
            `${modelEntry.id}: Tiada imej (${finishReason}${returnedText ? ` - ${returnedText.slice(0, 80)}` : ''})`
          );

          if (/SAFETY|PROHIBITED|BLOCKLIST/i.test(finishReason)) {
            break;
          }
          continue;
        }

        const errMsg = result?.error?.message || `HTTP ${response.status}`;
        diagnosticErrors.push(`${modelEntry.id} [${response.status}]: ${errMsg}`);

        // Jika model tidak didayakan (403/404) atau kuota/server bermasalah (429/500/503), terus cuba model seterusnya dalam rantaian
        if (response.status === 401 || response.status === 403 || response.status === 404 || response.status === 429 || response.status >= 500) {
          break;
        }

        // Jika 400 sebab medan payload tidak dikenali (cth: imageConfig / aspectRatio / modalities), teruskan cuba configVariant seterusnya
        if (response.status === 400 && /imageConfig|aspectRatio|Unknown name|modalit|Invalid JSON|temperature/i.test(errMsg)) {
          continue;
        }

        // Ralat 400 lain: lompat ke model seterusnya
        break;
      } catch (err) {
        diagnosticErrors.push(`${modelEntry.id}: ${err.message}`);
        break;
      }
    }
  }

  const latestDetail = diagnosticErrors[diagnosticErrors.length - 1] || "Tiada respons imej dari pelayan AI";
  throw new Error(`Gagal menjana gambar storyboard. Punca: ${latestDetail}`);
};

// ============================================================================
// KOMPONEN UI SOKONGAN
// ============================================================================

const Toast = ({ message, onClose }) => {
  if (!message) return null;
  return (
    <div className="fixed bottom-4 right-4 z-[9999] bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-5 fade-in duration-300">
      <span className="text-sm font-medium">{message}</span>
      <button onClick={onClose} className="text-slate-400 hover:text-white ml-2 transition-colors p-1">
        <X size={16} />
      </button>
    </div>
  );
};

const UploadBox = ({ label, image, type, onUpload, onRemove, icon: Icon, isMain = true, compact = false }) => {
  const fileInputRef = useRef(null);
  const handleButtonClick = () => fileInputRef.current?.click();

  if (compact) {
    return (
      <div className="relative w-20 h-20 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 hover:bg-gray-100 transition-all shrink-0">
        {image ? (
          <>
            <img src={image} alt="Thumb" className="w-full h-full object-cover rounded-md" />
            <button onClick={onRemove} className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-md">
              <X size={12} />
            </button>
          </>
        ) : (
          <button onClick={handleButtonClick} className="w-full h-full flex items-center justify-center text-gray-400 hover:text-pink-500">
            <Plus size={20} />
          </button>
        )}
        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => onUpload(e)} />
      </div>
    );
  }

  return (
    <div className="mb-2">
      {label && <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>}
      <div className={`relative border-2 border-dashed rounded-xl h-56 flex flex-col items-center justify-center transition-all overflow-hidden ${image ? 'border-pink-200 bg-pink-50' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'}`}>
        {image ? (
          <>
            <img src={image} alt="Preview" className="h-full w-full object-contain p-2" />
            <div className="absolute top-2 right-2 flex gap-2">
              <button onClick={handleButtonClick} className="bg-white/90 text-gray-700 p-2 rounded-full hover:bg-white shadow-sm backdrop-blur-sm">
                <Upload size={14} />
              </button>
              <button onClick={onRemove} className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 shadow-sm">
                <X size={14} />
              </button>
            </div>
            {type === 'product' && isMain && (
              <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur text-white text-[10px] px-2 py-1 rounded">
                Rujukan Utama
              </div>
            )}
            {type === 'model' && (
              <div className="absolute bottom-2 left-2 bg-pink-600/90 backdrop-blur text-white text-[10px] px-2 py-1 rounded">
                Model Rujukan
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center p-4 text-center w-full">
            <div className="bg-white p-3 rounded-full shadow-sm mb-3">
              <Icon size={24} className="text-pink-500" />
            </div>
            <p className="text-sm text-gray-500 mb-1 font-medium">
              {type === 'product' ? 'Muat naik produk' : 'Muat naik model'}
            </p>
            <button
              onClick={handleButtonClick}
              className="mt-3 bg-pink-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-pink-700 transition-all shadow-md flex items-center gap-2"
            >
              <Upload size={16} /> Pilih Gambar
            </button>
          </div>
        )}
        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => onUpload(e)} />
      </div>
    </div>
  );
};

// ============================================================================
// KOMPONEN UTAMA APLIKASI
// ============================================================================

export default function App() {
  const [activeTab, setActiveTab] = useState('storyboard_grid');
  const [productImages, setProductImages] = useState([]);
  const [modelImage, setModelImage] = useState(null);

  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [aspectRatio, setAspectRatio] = useState('9:16');
  const [backgroundMood, setBackgroundMood] = useState(BACKGROUND_OPTIONS[0].id);
  const [customBackground, setCustomBackground] = useState("");

  const [batchSize, setBatchSize] = useState(1);
  const [storyboardGridStyle, setStoryboardGridStyle] = useState(STORYBOARD_GRID_STYLES[0].id);
  const [storyboardTheme, setStoryboardTheme] = useState(STORYBOARD_THEMES[0].id);
  const [storyboardGridLanguage, setStoryboardGridLanguage] = useState(STORYBOARD_LANGUAGES[0].id);
  const [hookStyle, setHookStyle] = useState(HOOK_STYLES[0].id);

  // Pilihan Durasi & Panel baharu (default: 10 Saat / Panel 2 Saat)
  const [selectedDurationId, setSelectedDurationId] = useState(STORYBOARD_DURATIONS[0].id);
  // Pilihan Pecahan Prompt Ayat (Setiap 10 Saat atau Setiap 15 Saat)
  const [promptIntervalSec, setPromptIntervalSec] = useState(10);

  const [videoSceneTheme, setVideoSceneTheme] = useState(VIDEO_SCENE_THEMES[0].id);
  const [videoStoryboardData, setVideoStoryboardData] = useState(null);

  const [sheetType, setSheetType] = useState(SHEET_TYPES[0].id);
  const [sheetStyle, setSheetStyle] = useState(SHEET_STYLES[0].id);

  const [useModel, setUseModel] = useState(false);
  const [gender, setGender] = useState('no_model');
  const [ethnicity, setEthnicity] = useState('');
  const [ageRange, setAgeRange] = useState(AGE_RANGES[2].id);
  const [isHijab, setIsHijab] = useState(false);
  const [isHijabLabuh, setIsHijabLabuh] = useState(false);

  const [productDetails, setProductDetails] = useState("");
  const [ctaText, setCtaText] = useState(CTA_OPTIONS[0].id);
  const [isAnalyzingDetails, setIsAnalyzingDetails] = useState(false);
  const [videoScript, setVideoScript] = useState("");
  const [isGeneratingScriptIdea, setIsGeneratingScriptIdea] = useState(false);
  const [includeTextInImage, setIncludeTextInImage] = useState(true);

  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImages, setGeneratedImages] = useState([]);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('');
  const [expandedPanelsMap, setExpandedPanelsMap] = useState({});

  const [toastMessage, setToastMessage] = useState("");
  const [showWebviewWarning, setShowWebviewWarning] = useState(false);

  const [activeImageModelLabel, setActiveImageModelLabel] = useState("Gemini 3.1 Flash Image (Nano Banana)");
  const [retryingImageId, setRetryingImageId] = useState(null);

  const [copiedPromptId, setCopiedPromptId] = useState(null);
  const [promptFormat, setPromptFormat] = useState('text'); // 'text' | 'json'
  const [downloadingElementId, setDownloadingElementId] = useState(null);
  const [isDownloadingAll, setIsDownloadingAll] = useState(false);

  const [generatedCaption, setGeneratedCaption] = useState("");
  const [isGeneratingCaption, setIsGeneratingCaption] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);

  // State khusus untuk menu baharu: Drama/Content AI
  const [dramaTitle, setDramaTitle] = useState("");
  const [dramaStoryline, setDramaStoryline] = useState("");
  const [dramaAiCharacterMode, setDramaAiCharacterMode] = useState(false);
  const [dramaAiCharacterDesc, setDramaAiCharacterDesc] = useState("");
  const [dramaCharImage1, setDramaCharImage1] = useState(null);
  const [dramaCharImage2, setDramaCharImage2] = useState(null);
  const [dramaCharName1, setDramaCharName1] = useState("");
  const [dramaCharName2, setDramaCharName2] = useState("");
  const [dramaDurationId, setDramaDurationId] = useState(DRAMA_DURATIONS[0].id);
  const [dramaVisualStyle, setDramaVisualStyle] = useState(DRAMA_VISUAL_STYLES[0].id);
  const [dramaDialect, setDramaDialect] = useState(DRAMA_DIALECTS[0].id);
  const [dramaLayoutMode, setDramaLayoutMode] = useState('by_15s'); // 'by_15s' | 'single_collage'
  const [dramaResult, setDramaResult] = useState(null);
  const [isGeneratingDramaIdea, setIsGeneratingDramaIdea] = useState(false);

  // Dapatkan objek konfigurasi durasi semasa
  const currentDurationConfig = STORYBOARD_DURATIONS.find((d) => d.id === selectedDurationId) || STORYBOARD_DURATIONS[0];
  const currentDramaDurationConfig = DRAMA_DURATIONS.find((d) => d.id === dramaDurationId) || DRAMA_DURATIONS[0];
  const totalTargetWords = calculateTargetWords(currentDurationConfig.duration);
  const previewChunks = buildTimeChunks(currentDurationConfig.duration, currentDurationConfig.panelSec, promptIntervalSec);
  const currentCustomScriptWords = countWords(videoScript);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  // Tukar durasi & panel serta selaraskan cadangan pecahan prompt (10s / 15s) secara automatik
  const handleDurationChange = (newDurationId) => {
    setSelectedDurationId(newDurationId);
    const matched = STORYBOARD_DURATIONS.find((d) => d.id === newDurationId);
    if (matched?.defaultPromptInterval) {
      setPromptIntervalSec(matched.defaultPromptInterval);
    }
  };

  /**
   * Cuba jana semula SATU gambar storyboard yang gagal tanpa perlu jana semula skrip
   */
  const handleRetrySingleImage = async (tabType, itemId) => {
    setRetryingImageId(itemId);
    try {
      if (tabType === 'drama_content_ai' && dramaResult) {
        const target = dramaResult.images.find((im) => im.id === itemId);
        if (!target?.retryPayload) return;
        const { refImgs, prompt: pText, aspectRatio: ar } = target.retryPayload;
        const url = await callGeminiImageGen(refImgs, pText, ar);
        setActiveImageModelLabel(getLastImageModelUsed());
        setDramaResult((prev) => ({
          ...prev,
          images: prev.images.map((im) =>
            im.id === itemId ? { ...im, url, status: 'success', error: null } : im
          )
        }));
        showToast("Gambar storyboard berjaya dijana semula!");
      } else {
        const target = generatedImages.find((im) => im.id === itemId);
        if (!target?.retryPayload) return;
        const { refImgs, prompt: pText, aspectRatio: ar, modelBase64, modelMimeType } = target.retryPayload;
        const url = await callGeminiImageGen(refImgs, pText, ar, modelBase64, modelMimeType);
        setActiveImageModelLabel(getLastImageModelUsed());
        setGeneratedImages((prev) =>
          prev.map((im) => (im.id === itemId ? { ...im, url, status: 'success', error: null } : im))
        );
        showToast("Gambar berjaya dijana semula!");
      }
    } catch (err) {
      showToast(`Masih gagal: ${err.message}`);
      if (tabType === 'drama_content_ai') {
        setDramaResult((prev) =>
          prev
            ? {
                ...prev,
                images: prev.images.map((im) => (im.id === itemId ? { ...im, error: err.message } : im))
              }
            : prev
        );
      } else {
        setGeneratedImages((prev) =>
          prev.map((im) => (im.id === itemId ? { ...im, error: err.message } : im))
        );
      }
    } finally {
      setRetryingImageId(null);
    }
  };

  const handleCopyText = async (text, successMsg, id = null) => {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch (_) {
      copied = false;
    }

    if (!copied) {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.top = "0";
      textArea.style.left = "0";
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        copied = document.execCommand('copy');
      } catch (_) {
        copied = false;
      }
      document.body.removeChild(textArea);
    }

    if (copied) {
      showToast(successMsg);
      if (id) {
        setCopiedPromptId(id);
        setTimeout(() => setCopiedPromptId(null), 2000);
      }
    } else {
      showToast("Gagal menyalin teks. Sila tekan lama teks untuk salin.");
    }
  };

  const downloadImageInternal = async (dataUrl, filename, aspectRatioId) => {
    try {
      const ratioObj = ASPECT_RATIOS.find((r) => r.id === aspectRatioId);
      if (ratioObj && ratioObj.width && ratioObj.height) {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.crossOrigin = "anonymous";
          img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = ratioObj.width;
            canvas.height = ratioObj.height;
            const ctx = canvas.getContext('2d');
            const sw = img.width;
            const sh = img.height;
            const tw = ratioObj.width;
            const th = ratioObj.height;
            const scale = Math.max(tw / sw, th / sh);
            const nw = sw * scale;
            const nh = sh * scale;
            const x = (tw - nw) / 2;
            const y = (th - nh) / 2;

            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, tw, th);
            ctx.drawImage(img, x, y, nw, nh);

            canvas.toBlob(
              (blob) => {
                if (blob) {
                  const url = URL.createObjectURL(blob);
                  const link = document.createElement('a');
                  link.href = url;
                  link.download = filename;
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                  setTimeout(() => URL.revokeObjectURL(url), 100);
                  resolve();
                } else {
                  reject(new Error("Canvas to Blob failed"));
                }
              },
              'image/png',
              0.95
            );
          };
          img.onerror = (e) => reject(e);
          img.src = dataUrl;
        });
      } else {
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (error) {
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = filename;
      link.target = "_blank";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleSingleDownload = async (url, filename, aspectRatioId, id) => {
    setDownloadingElementId(id);
    await downloadImageInternal(url, filename, aspectRatioId);
    setDownloadingElementId(null);
  };

  const handleDownloadAll = async () => {
    setIsDownloadingAll(true);
    if (activeTab === 'drama_content_ai' && dramaResult?.images?.length) {
      for (let i = 0; i < dramaResult.images.length; i++) {
        const img = dramaResult.images[i];
        if (img.status === 'success' && img.url) {
          await downloadImageInternal(img.url, `drama-storyboard-bahagian-${i + 1}-${img.id}.png`, aspectRatio);
          await new Promise((r) => setTimeout(r, 500));
        }
      }
    } else if (activeTab === 'storyboard_grid' || activeTab === 'reference_sheet') {
      for (let i = 0; i < generatedImages.length; i++) {
        const img = generatedImages[i];
        if (img.status === 'success') {
          await downloadImageInternal(img.url, `${activeTab}-${img.id}.png`, aspectRatio);
          await new Promise((r) => setTimeout(r, 500));
        }
      }
    } else if (activeTab === 'video_scene') {
      for (let i = 0; i < generatedImages.length; i++) {
        const scene = generatedImages[i];
        if (scene.status === 'success') {
          await downloadImageInternal(scene.url, `video-scene-${scene.sceneNumber}-${scene.id}.png`, aspectRatio);
          await new Promise((r) => setTimeout(r, 500));
        }
      }
    }
    setIsDownloadingAll(false);
  };

  useEffect(() => {
    const checkWebview = () => {
      const userAgent = navigator.userAgent || navigator.vendor || window.opera || '';
      const isInstagram = userAgent.includes('Instagram');
      const isFacebook = userAgent.includes('FBAN') || userAgent.includes('FBAV');
      const isWhatsApp = userAgent.includes('WhatsApp');
      const isTikTok = userAgent.includes('Bytedance') || userAgent.includes('TikTok') || userAgent.includes('musical_ly');
      const isLine = userAgent.includes('Line');
      const isTelegram = userAgent.includes('Telegram');

      if (isInstagram || isFacebook || isWhatsApp || isTikTok || isLine || isTelegram) {
        setShowWebviewWarning(true);
      }
    };
    checkWebview();

    const script = document.createElement('script');
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handleDownloadFullBoard = () => {
    const boardElement = document.getElementById('storyboard-full-container');
    if (window.html2canvas && boardElement) {
      showToast("Sedang memproses gambar resolusi tinggi...");
      window
        .html2canvas(boardElement, { scale: 2, useCORS: true, backgroundColor: '#ffffff' })
        .then((canvas) => {
          const link = document.createElement('a');
          link.download = `Storyboard-Penuh-${Date.now()}.png`;
          link.href = canvas.toDataURL('image/png');
          link.click();
          showToast("Berjaya disimpan!");
        })
        .catch(() => {
          showToast("Ralat memuat turun gambar.");
        });
    } else {
      showToast("Sistem sedang sedia, sila klik sekali lagi.");
    }
  };

  const handleProductUpload = (e, index = -1) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (index === -1) {
          if (productImages.length < 4) setProductImages((prev) => [...prev, reader.result]);
          else showToast("Maksimum 4 gambar produk sahaja.");
        } else {
          setProductImages((prev) => {
            const newImages = [...prev];
            newImages[index] = reader.result;
            return newImages;
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleModelUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setModelImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const removeProductImage = (index) => setProductImages(productImages.filter((_, i) => i !== index));
  const removeModelImage = () => setModelImage(null);

  const handleDramaCharUpload = (e, slot) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (slot === 1) setDramaCharImage1(reader.result);
        else setDramaCharImage2(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  /**
   * Jana idea pantas tajuk & jalan cerita ringkas untuk menu Drama/Content AI
   */
  const handleGenerateDramaIdea = async () => {
    setIsGeneratingDramaIdea(true);
    try {
      const styleLabel = DRAMA_VISUAL_STYLES.find((s) => s.id === dramaVisualStyle)?.label || 'Drama Sinematik Malaysia';
      const prompt = `Anda ialah penulis skrip drama pendek TikTok/Reels Malaysia yang tular.
Cadangkan SATU idea drama/content pendek berdurasi ${currentDramaDurationConfig.duration} saat bergaya "${styleLabel}".
${dramaTitle.trim() ? `Gunakan atau perkembangkan tajuk ini: "${dramaTitle.trim()}"` : 'Cipta tajuk yang catchy dan memikat.'}

Pulangkan JSON SAHAJA dengan format tepat ini:
{
  "title": "Tajuk Drama/Content Ringkas & Menarik",
  "storyline": "Sinopsis jalan cerita ringkas (3 hingga 4 ayat) yang ada permulaan hook, konflik menarik, dan plot twist/pengajaran di hujung."
}`;
      const res = await callGeminiJsonGen(prompt);
      if (res?.title && res?.storyline) {
        if (!dramaTitle.trim()) setDramaTitle(res.title.trim());
        setDramaStoryline(res.storyline.trim());
        showToast("Idea jalan cerita drama berjaya dijana!");
      }
    } catch (error) {
      showToast(`Gagal menjana idea cerita: ${error.message}`);
    } finally {
      setIsGeneratingDramaIdea(false);
    }
  };

  const handleAutoDetails = async () => {
    if (productImages.length === 0) {
      showToast("Sila muat naik gambar produk dahulu!");
      return;
    }
    setIsAnalyzingDetails(true);
    try {
      const base64 = getBase64FromUrl(productImages[0]);
      const mimeType = getMimeTypeFromUrl(productImages[0]);
      const result = await analyzeProductImage(base64, mimeType);
      if (result) {
        setProductDetails(result.trim());
        showToast("Berjaya analisa maklumat produk!");
      } else {
        showToast("Gagal mengecam produk. Tiada respon dari AI.");
      }
    } catch (error) {
      showToast(`Ralat: ${error.message}`);
    } finally {
      setIsAnalyzingDetails(false);
    }
  };

  /**
   * Menjana idea skrip khas mengikut formula TEPAT: 5 saat = 12 patah perkataan
   */
  const handleGenerateScriptIdea = async () => {
    setIsGeneratingScriptIdea(true);
    try {
      const { duration, panelSec, panels } = currentDurationConfig;
      const exactWords = calculateTargetWords(duration);
      const selectedCategoryLabel = CATEGORIES.find((c) => c.id === category)?.label || category;
      const langLabel = STORYBOARD_LANGUAGES.find((l) => l.id === storyboardGridLanguage)?.label || 'Bahasa Melayu';
      const hookLabel = HOOK_STYLES.find((h) => h.id === hookStyle)?.label || 'Auto';
      const gridStyleLabel = STORYBOARD_GRID_STYLES.find((s) => s.id === storyboardGridStyle)?.label || 'Storyboard';

      const prompt = `Anda ialah penulis skrip iklan TikTok Malaysia yang pakar. Tuliskan SATU skrip voiceover (VO) penuh untuk video berdurasi ${duration} saat (${panels} panel, ${panelSec} saat setiap panel).

MAKLUMAT VIDEO:
- Kategori Produk/Servis: ${selectedCategoryLabel}
- Detail Produk: ${productDetails || 'Berkualiti tinggi, memudahkan urusan harian dan berbaloi'}
- Gaya Video: ${gridStyleLabel}
- Gaya Hook (Permulaan): ${hookLabel}
- Gaya Bahasa / Loghat: ${langLabel}
- Call-To-Action (CTA) di hujung: ${ctaText || 'Klik beg kuning di bawah sekarang!'}

FORMULA WAJIB (5 SAAT = 12 PATAH PERKATAAN):
1. JUMLAH PATAH PERKATAAN MESTI TEPAT ${exactWords} PATAH PERKATAAN SAHAJA (termasuk CTA di penghujung).
   - Kira setiap patah perkataan satu demi satu dengan teliti sebelum memulangkan jawapan!
   - JANGAN kurang daripada ${exactWords} perkataan dan JANGAN lebih daripada ${exactWords} perkataan.
2. GAYA BAHASA: Gunakan gaya bahasa/loghat "${langLabel}" yang natural, santai dan mudah disebut.
3. POLISI ANTI-OVERCLAIM TIKTOK: Dilarang guna janji melampau (jangan guna "100% berkesan", "gerenti putih/sembuh serta-merta").
4. FORMAT OUTPUT: Pulangkan teks dialog/VO sahaja secara terus tanpa tajuk, tanpa label panel, tanpa kiraan perkataan, dan tanpa tanda petikan luar.`;

      let result = await callGeminiTextGen(prompt);
      let cleaned = result.trim().replace(/^["'“]|["'”]$/g, '');

      // Semakan & kalibrasi automatik jika bilangan patah perkataan belum tepat
      const currentCount = countWords(cleaned);
      if (currentCount !== exactWords) {
        const fixPrompt = `Betulkan skrip voiceover berikut supaya mempunyai TEPAT ${exactWords} patah perkataan (sekarang ada ${currentCount} patah perkataan). Kekalkan maksud, gaya bahasa "${langLabel}", dan CTA di hujung. Pulangkan HANYA teks skrip baharu sahaja tanpa sebarang nota:\n\n${cleaned}`;
        const fixed = await callGeminiTextGen(fixPrompt);
        if (fixed) {
          cleaned = fixed.trim().replace(/^["'“]|["'”]$/g, '');
        }
      }

      if (cleaned) {
        setVideoScript(cleaned);
        showToast(`Idea skrip berjaya dijana (${countWords(cleaned)}/${exactWords} perkataan)!`);
      }
    } catch (error) {
      showToast(`Gagal menjana idea skrip: ${error.message}`);
    } finally {
      setIsGeneratingScriptIdea(false);
    }
  };

  const generateAutoCaption = async (dramaOverride = null) => {
    setIsGeneratingCaption(true);
    setGeneratedCaption("");
    try {
      let prompt = "";
      if (dramaOverride) {
        prompt = `Hasilkan SATU kapsyen TikTok / Reels Malaysia yang menarik, santai dan memancing komen untuk video drama/content pendek ini.
Tajuk: ${dramaOverride.title}
Jalan Cerita: ${dramaOverride.storyline}
Durasi: ${dramaOverride.duration} saat

SYARAT:
1. Maksimum 55 patah perkataan termasuk 4-5 hashtag popular (#DramaPendek #ContentAI #FYP #CeritaMalaysia).
2. Ada 1 baris hook suspen/emosi, 1 soalan untuk ajak penonton komen, dan emoji sesuai.
3. Pulangkan kapsyen sahaja tanpa intro atau nota tambahan.`;
      } else {
        const categoryLabel = CATEGORIES.find((c) => c.id === category)?.label || category;
        const ctaLabel = CTA_OPTIONS.find((c) => c.id === ctaText)?.label || "Auto";
        prompt = `Hasilkan SATU kapsyen TikTok yang ringkas, menarik dan santai (gaya TikTok Malaysia) untuk produk ini.
          
SYARAT KETAT:
1. PANJANG TEKS: Maksimum 50 patah perkataan sahaja (termasuk hashtag). Pendek, terus kepada point dan mesra FYP!
2. POLISI ANTI-OVERCLAIM TIKTOK (SANGAT KETAT):
   - DILARANG menggunakan kata-kata overclaim / janji melampau (JANGAN guna: "100% berkesan", "gerenti putih/kurus/hilang dalam 3 hari", "paling no. 1 di Malaysia", "ubat ajaib", "sembuh serta-merta").
   - Gunakan nada perkongsian pengalaman yang selamat dan realistik.
3. FORMAT:
   - 1 baris 'hook' yang memikat perhatian penonton.
   - 1 baris kelebihan ringkas produk (selamat & patuh syarat).
   - 1 baris Call-to-Action (CTA): ${ctaLabel}.
   - 3 hingga 5 hashtag TikTok popular berkaitan (contoh: #TikTokShopMalaysia #RacunTikTok #fyp).
4. Gunakan emoji yang sesuai dan pulangkan kapsyen itu sahaja tanpa teks intro atau nota tambahan.

Maklumat Produk:
- Kategori: ${categoryLabel}
- Detail/Kelebihan: ${productDetails || 'Sesuai untuk kegunaan harian dan berkualiti tinggi'}`;
      }

      const result = await callGeminiTextGen(prompt);
      setGeneratedCaption(result.trim());
    } catch (err) {
      setGeneratedCaption("Gagal menjana caption secara automatik. Sila cuba lagi.");
    } finally {
      setIsGeneratingCaption(false);
    }
  };

  /**
   * Penjana pelan skrip berstruktur (Panel + Segmen Prompt 10s/15s) dengan penguatkuasaan ketat
   * formula 5 saat = 12 patah perkataan.
   */
  const generateStructuredStoryboardPlan = async ({
    duration,
    panelSec,
    panelsCount,
    chunksSpec,
    styleLabel,
    themeLabel,
    selectedCategoryLabel,
    langLabel,
    languageDialectInstruction,
    hookInstruction,
    productImagesData
  }) => {
    const panelWordTargets = buildPanelWordTargets(duration, panelSec);
    const exactTotalWords = calculateTargetWords(duration);
    const isExactPanelChunkAlignment = promptIntervalSec % panelSec === 0;
    const trimmedCustomScript = videoScript.trim();
    const hasCustomScript = Boolean(trimmedCustomScript);
    const isYellowBagCta = /beg kuning/i.test(ctaText || '') || /beg kuning/i.test(trimmedCustomScript);

    const exactPanelDialogues = hasCustomScript
      ? splitExactScriptAcrossPanels(trimmedCustomScript, panelsCount)
      : [];
    const exactChunkDialogues = hasCustomScript
      ? splitExactScriptAcrossChunks(
          trimmedCustomScript,
          duration,
          panelSec,
          promptIntervalSec,
          chunksSpec,
          exactPanelDialogues
        )
      : [];

    const panelSpecText = panelWordTargets
      .map((wTarget, idx) => {
        const start = idx * panelSec;
        const end = (idx + 1) * panelSec;
        if (hasCustomScript) {
          return `Panel ${idx + 1} (${formatSec(start)}-${formatSec(end)}, ${panelSec}s): DIALOG WAJIB TEPAT = "${exactPanelDialogues[idx]}"`;
        }
        return `Panel ${idx + 1} (${formatSec(start)}-${formatSec(end)}, ${panelSec}s): sasaran ${wTarget} patah perkataan`;
      })
      .join('\n');

    const chunkSpecText = chunksSpec
      .map((c, idx) => {
        if (hasCustomScript) {
          return `Segmen ${c.chunkIndex} (${c.timeRange}, ${c.duration} saat, meliputi Panel ${c.panelStart} hingga Panel ${c.panelEnd}): DIALOG WAJIB TEPAT = "${exactChunkDialogues[idx]}"`;
        }
        return `Segmen ${c.chunkIndex} (${c.timeRange}, ${c.duration} saat, meliputi Panel ${c.panelStart} hingga Panel ${c.panelEnd}): TEPAT ${c.targetWords} patah perkataan`;
      })
      .join('\n');

    const ctaRequirement = ctaText
      ? `Panel terakhir dan Segmen terakhir MESTI diakhiri dengan Call-to-Action (CTA): "${ctaText}" (dikira dalam had perkataan).`
      : `Panel terakhir dan Segmen terakhir MESTI diakhiri dengan Call-to-Action (CTA) yang ringkas dan meyakinkan (dikira dalam had perkataan).`;

    const customScriptRule = hasCustomScript
      ? `SKRIP KHAS PENGGUNA (WAJIB DIKUNCI 100% VERBATIM): "${trimmedCustomScript}". JANGAN ubah, tambah, buang, atau parafrasa walau satu patah perkataan pun! Gunakan 100% dialog wajib yang telah ditetapkan bagi setiap panel & segmen di bawah, dan hanya cipta actionTitle serta visualShot yang padan dengan setiap panel.`
      : `Cipta skrip VO baharu yang mengalir secara berterusan dari Panel 1 hingga Panel ${panelsCount}.`;

    const yellowBagShotRule = isYellowBagCta
      ? `\n4. LARANGAN VISUAL BEG KUNING (SANGAT PENTING): Walaupun dialog/CTA menyebut "beg kuning", dalam medan "visualShot" DILARANG SAMA SEKALI meletakkan arahan untuk melukis logo beg kuning, ikon beg kuning, pelekat TikTok Shop, atau beg beli-belah berwarna kuning. Gantikan visual aksi CTA dengan model tersenyum, memegang produk, atau menunjuk secara natural ke arah bawah skrin tanpa sebarang ikon/logo beg kuning.`
      : '';

    const trimmedCustomBg = customBackground.trim();
    const selectedBgPresetLabel = BACKGROUND_OPTIONS.find((b) => b.id === backgroundMood)?.label || 'Auto';
    const bgPlanInstruction = trimmedCustomBg
      ? backgroundMood === 'auto'
        ? `\n- Latar Belakang Wajib (Manual Pengguna): "${trimmedCustomBg}". Pastikan setiap "visualShot" menggunakan latar belakang ini secara konsisten.`
        : `\n- Latar Belakang Wajib: ${selectedBgPresetLabel} dengan detail manual pengguna: "${trimmedCustomBg}". Pastikan setiap "visualShot" menggunakan latar belakang ini secara konsisten.`
      : backgroundMood !== 'auto'
      ? `\n- Latar Belakang: ${selectedBgPresetLabel}`
      : '';

    const planPrompt = `Anda ialah Pengarah Kreatif & Penulis Skrip Video TikTok Malaysia.
Hasilkan pelan Storyboard lengkap berformat JSON untuk video berdurasi ${duration} saat (${panelsCount} panel, ${panelSec} saat setiap panel).

MAKLUMAT PROJEK:
- Kategori Produk/Servis: ${selectedCategoryLabel}
- Detail Produk: ${productDetails || 'Berkualiti tinggi dan sesuai kegunaan harian'}
- Gaya Visual: ${styleLabel}
- Tema / Vibe: ${themeLabel}${bgPlanInstruction}
- Bahasa / Loghat: ${langLabel} (${languageDialectInstruction})
${hookInstruction}
- ${hasCustomScript ? 'Kekalkan 100% CTA/ayat hujung mengikut Skrip Khas pengguna di bawah.' : ctaRequirement}
- ${customScriptRule}

${hasCustomScript ? 'DIALOG WAJIB PENGGUNA (JANGAN UBAH SATU PERKATAAN PUN):' : `FORMULA WAJIB PERKATAAN (5 SAAT = 12 PATAH PERKATAAN):\n- JUMLAH KESELURUHAN DIALOG/VO MESTI TEPAT ${exactTotalWords} PATAH PERKATAAN!`}
- Pecahan Panel (${panelSec} saat setiap panel):
${panelSpecText}

- Pecahan Segmen Prompt Video (Setiap ${promptIntervalSec} Saat):
${chunkSpecText}

PERATURAN KONSISTENSI:
1. ${hasCustomScript ? 'Semua medan "dialogue" bagi setiap panel dan setiap chunk MESTI 100% sama persis (exact match) dengan DIALOG WAJIB TEPAT di atas.' : isExactPanelChunkAlignment ? 'Gabungan dialog panel-panel di dalam setiap segmen MESTI sama persis dengan chunkDialogue segmen tersebut, dan jumlah patah perkataannya MESTI TEPAT mengikut targetWords segmen.' : 'Setiap segmen (chunkDialogue) MESTI mempunyai patah perkataan TEPAT mengikut targetWords segmennya dan mengandungi aliran cerita yang sama persis dengan dialog panel-panel dalam julat masa tersebut.'}
2. POLISI ANTI-OVERCLAIM TIKTOK: Dilarang guna janji melampau ("100% berkesan", "gerenti putih/sembuh serta-merta").
3. Setiap panel mesti ada actionTitle (2-4 patah perkataan), visualShot (arahan visual ringkas dalam English untuk penjana imej), dan dialogue (VO dalam ${langLabel}).${yellowBagShotRule}

Pulangkan JSON SAHAJA dengan struktur TEPAT berikut:
{
  "productName": "Nama ringkas produk",
  "panels": [
    {
      "panelNumber": 1,
      "timeRange": "0:00 - 0:0${panelSec}",
      "actionTitle": "Tajuk Aksi Ringkas",
      "visualShot": "Detailed English visual action shot description",
      "dialogue": "Dialog VO panel ini"
    }
  ],
  "chunks": [
    {
      "chunkIndex": 1,
      "timeRange": "${chunksSpec[0].timeRange}",
      "duration": ${chunksSpec[0].duration},
      "dialogue": "Dialog VO tepat ${chunksSpec[0].targetWords} patah perkataan untuk segmen ini"
    }
  ]
}
Pastikan "panels" mengandungi TEPAT ${panelsCount} objek dan "chunks" mengandungi TEPAT ${chunksSpec.length} objek.`;

    let plan = await callGeminiJsonGen(planPrompt, productImagesData[0]?.base64, productImagesData[0]?.mimeType);

    if (!plan || !Array.isArray(plan.panels) || plan.panels.length !== panelsCount) {
      throw new Error(`Gagal menjana pelan skrip ${panelsCount} panel yang sah. Sila cuba lagi.`);
    }

    // Jika pengguna tidak menggunakan Skrip Khas, lakukan semakan & kalibrasi automatik mengikut formula 5s = 12 perkataan.
    // Jika pengguna menggunakan Skrip Khas, JANGAN ubah skrip mereka — kunci 100% teks asal pengguna!
    if (!hasCustomScript) {
      const normalizedChunks = chunksSpec.map((spec, idx) => {
        let chunkDlg = plan.chunks?.[idx]?.dialogue || '';
        if (isExactPanelChunkAlignment) {
          const joinedFromPanels = plan.panels
            .slice(spec.panelStart - 1, spec.panelEnd)
            .map((p) => (p.dialogue || '').trim())
            .filter(Boolean)
            .join(' ');
          if (countWords(joinedFromPanels) === spec.targetWords || !chunkDlg) {
            chunkDlg = joinedFromPanels;
          }
        }
        return {
          ...spec,
          dialogue: chunkDlg.trim()
        };
      });

      const mismatchedChunks = normalizedChunks.filter((c) => countWords(c.dialogue) !== c.targetWords);
      const totalPanelWords = plan.panels.reduce((sum, p) => sum + countWords(p.dialogue), 0);

      if (mismatchedChunks.length > 0 || totalPanelWords !== exactTotalWords) {
        const calibrationPrompt = `Anda ialah editor skrip ketepatan tinggi. Laraskan semula dialog JSON di bawah supaya MEMATUHI FORMULA TETAP 5 SAAT = 12 PATAH PERKATAAN dengan TEPAT 100%.

SASARAN WAJIB:
- Jumlah patah perkataan semua "panels" = TEPAT ${exactTotalWords} patah perkataan.
- Sasaran setiap panel:
${panelWordTargets.map((wt, i) => `  * Panel ${i + 1}: tepat ${wt} patah perkataan`).join('\n')}
- Sasaran setiap segmen dalam "chunks":
${chunksSpec.map((c) => `  * Segmen ${c.chunkIndex} (${c.duration}s): tepat ${c.targetWords} patah perkataan`).join('\n')}

PENTING:
- Kekalkan Bahasa/Loghat: ${langLabel}.
- Kekalkan jalan cerita dan CTA di hujung.
- Kira setiap patah perkataan dengan tepat sebelum memulangkan JSON!
- Jangan ubah struktur "panelNumber", "timeRange", "actionTitle", "visualShot", "chunkIndex", "duration".

DATA ASAL UNTUK DILARASKAN:
${JSON.stringify({ productName: plan.productName, panels: plan.panels, chunks: normalizedChunks })}

Pulangkan objek JSON lengkap sahaja dengan struktur sama (productName, panels, chunks).`;

        try {
          const calibrated = await callGeminiJsonGen(calibrationPrompt);
          if (calibrated && Array.isArray(calibrated.panels) && calibrated.panels.length === panelsCount) {
            plan = calibrated;
          }
        } catch (_) {
          // Kekalkan pelan asal jika panggilan kalibrasi gagal
        }
      }
    }

    // Susun hasil akhir pelan dengan kiraan patah perkataan sebenar (kunci 100% Skrip Khas jika ada)
    const finalPanels = plan.panels.map((p, idx) => {
      const start = idx * panelSec;
      const end = (idx + 1) * panelSec;
      const dlg = hasCustomScript ? exactPanelDialogues[idx] : (p.dialogue || '').trim();
      return {
        panelNumber: idx + 1,
        timeRange: `${formatSec(start)} - ${formatSec(end)}`,
        actionTitle: p.actionTitle || `Scene ${(idx + 1).toString().padStart(2, '0')}`,
        visualShot: p.visualShot || 'Product showcase close-up',
        dialogue: dlg,
        wordCount: countWords(dlg),
        targetWords: panelWordTargets[idx]
      };
    });

    const finalChunks = chunksSpec.map((spec, idx) => {
      let dlg = hasCustomScript ? exactChunkDialogues[idx] : (plan.chunks?.[idx]?.dialogue || '').trim();
      if (!hasCustomScript && isExactPanelChunkAlignment) {
        const panelJoined = finalPanels
          .slice(spec.panelStart - 1, spec.panelEnd)
          .map((p) => p.dialogue)
          .filter(Boolean)
          .join(' ');
        // Pilih versi yang paling tepat dengan targetWords
        const diffChunk = Math.abs(countWords(dlg) - spec.targetWords);
        const diffPanel = Math.abs(countWords(panelJoined) - spec.targetWords);
        if (diffPanel <= diffChunk && panelJoined) {
          dlg = panelJoined;
        }
      }
      return {
        ...spec,
        dialogue: dlg,
        wordCount: countWords(dlg)
      };
    });

    return {
      productName: plan.productName || selectedCategoryLabel,
      panels: finalPanels,
      chunks: finalChunks,
      totalWords: finalPanels.reduce((acc, p) => acc + p.wordCount, 0),
      targetTotalWords: exactTotalWords
    };
  };

  /**
   * Penjana pelan Drama/Content AI lengkap:
   * - Setiap panel = 3 saat (5 panel bagi setiap segmen 15 saat)
   * - Setiap segmen = 15 saat (Prompt Modular)
   * - Dialog loghat Melayu natural WAJIB tepat 36 patah perkataan bagi setiap 15 saat!
   */
  const generateDramaStoryboardPlan = async ({
    durationConfig,
    visualStyleObj,
    dialectObj,
    uploadedFacesCount,
    charImagesData
  }) => {
    const { duration, panelSec, panels: totalPanels, segments: totalSegments } = durationConfig;
    const segmentsBlueprint = Array.from({ length: totalSegments }, (_, sIdx) => {
      const startSec = sIdx * 15;
      const endSec = (sIdx + 1) * 15;
      const panelStart = sIdx * 5 + 1;
      const panelEnd = (sIdx + 1) * 5;
      return {
        segmentNumber: sIdx + 1,
        startSec,
        endSec,
        timeRange: `${formatSec(startSec)} - ${formatSec(endSec)}`,
        panelStart,
        panelEnd
      };
    });

    const characterSourceInstruction = dramaAiCharacterMode
      ? `MODE AI KARAKTER AKTIF: Cipta sendiri 1 hingga 2 watak utama yang sangat konsisten dan realistik mengikut jalan cerita. ${
          dramaAiCharacterDesc.trim() ? `Keutamaan watak pengguna: "${dramaAiCharacterDesc.trim()}".` : ''
        } Berikan penerangan visual karakter yang terperinci (umur, wajah, rambut/tudung, warna & jenis pakaian) dalam "characterBible" supaya kekal 100% sama dari Panel 01 hingga Panel ${totalPanels}.`
      : `MODE WAJAH KARAKTER DIMUAT NAIK (${uploadedFacesCount} wajah dimuat naik): Gunakan wajah yang dimuat naik sebagai rujukan utama watak! ${
          dramaCharName1.trim() ? `Watak 1 (Gambar Wajah 1): ${dramaCharName1.trim()}. ` : 'Watak 1 merujuk Gambar Wajah 1. '
        }${
          uploadedFacesCount === 2
            ? dramaCharName2.trim()
              ? `Watak 2 (Gambar Wajah 2): ${dramaCharName2.trim()}.`
              : 'Watak 2 merujuk Gambar Wajah 2.'
            : ''
        } Tetapkan pakaian yang konsisten untuk setiap watak dalam "characterBible".`;

    const trimmedCustomBgDrama = customBackground.trim();
    const selectedDramaBgLabel = BACKGROUND_OPTIONS.find((b) => b.id === backgroundMood)?.label || 'Auto';
    const bgSelectionText = trimmedCustomBgDrama
      ? backgroundMood === 'auto'
        ? `Latar belakang utama WAJIB mengikut arahan manual pengguna: "${trimmedCustomBgDrama}".`
        : `Latar belakang utama WAJIB menggabungkan "${selectedDramaBgLabel}" dengan arahan manual pengguna: "${trimmedCustomBgDrama}".`
      : backgroundMood === 'auto'
      ? 'Pilih lokasi dan suasana latar belakang yang paling sesuai dan sinematik mengikut jalan cerita.'
      : `Latar belakang utama MESTI menggunakan: ${selectedDramaBgLabel}.`;

    const dramaPlanPrompt = `Anda ialah Pengarah Drama Pendek & Penulis Skrip AI Profesional di Malaysia.
Rangka pelan Storyboard lengkap dan Prompt Modular untuk drama/content berikut:

- TAJUK DRAMA/CONTENT: ${dramaTitle.trim()}
- JALAN CERITA RINGKAS: ${dramaStoryline.trim()}
- JUMLAH DURASI: ${duration} SAAT (${totalPanels} Panel × ${panelSec} Saat setiap panel)
- BILANGAN SEGMEN MODULAR (SETIAP 15 SAAT): ${totalSegments} Segmen (5 Panel bagi setiap Segmen 15 Saat)
- GAYA VISUAL: ${visualStyleObj.label}
- LATAR BELAKANG: ${bgSelectionText}
- KARAKTER: ${characterSourceInstruction}
- LOGHAT MELAYU NATURAL: ${dialectObj.label} — ${dialectObj.instruction}

SYARAT KETAT DIALOG (WAJIB DIPATUHI 100%):
1. SETIAP SEGMEN 15 SAAT MESTI MEMPUNYAI DIALOG LOGHAT MELAYU NATURAL YANG BERJUMLAH TEPAT 36 PATAH PERKATAAN (spoken words)!
   - Pecahkan 36 patah perkataan itu ke dalam 5 panel segmen tersebut dengan agihan [7, 7, 7, 7, 8] patah perkataan setiap panel (7+7+7+7+8 = 36 patah perkataan!).
   - Gabungan dialog 5 panel dalam segmen tersebut MESTI menjadi dialog segmen 15 saat yang lancar, natural, penuh emosi, dan berjumlah TEPAT 36 patah perkataan!
   - JANGAN letak label nama watak seperti "Aiman:" di dalam teks "dialogue" panel supaya kiraan perkataan kekal tepat 36 patah perkataan dituturkan; sebaliknya letakkan nama penutur dalam medan "speaker".
2. Aliran penceritaan MESTI bersambung dengan lancar dari Segmen 1 (Hook kuat) -> Konflik/Perkembangan -> Klimaks -> Resolusi/Plot Twist di Segmen ${totalSegments}.

Pulangkan JSON SAHAJA dengan struktur TEPAT berikut:
{
  "title": "${dramaTitle.trim()}",
  "characterBible": [
    {
      "name": "Nama Watak",
      "role": "Peranan ringkas",
      "visualLockEn": "Detailed English visual lock description (face, age, ethnicity, hair/hijab, exact outfit colors & style) for 100% image consistency"
    }
  ],
  "segments": [
    {
      "segmentNumber": 1,
      "timeRange": "0:00 - 0:15",
      "settingAndMood": "Penerangan lokasi, pencahayaan & emosi segmen dalam Bahasa Melayu",
      "cameraDirection": "Gaya pergerakan kamera dan transisi sinematik untuk segmen 15 saat ini",
      "audioAndSfx": "Cadangan intonasi suara, kesan bunyi ambien (SFX) dan muzik latar (BGM)",
      "segmentDialogue": "Dialog penuh loghat Melayu natural TEPAT 36 patah perkataan untuk segmen 15 saat ini",
      "panels": [
        {
          "panelNumber": 1,
          "timeRange": "0:00 - 0:03",
          "speaker": "Nama Watak / Narator",
          "actionTitle": "Tajuk Aksi Ringkas (2-4 patah perkataan)",
          "visualShot": "Detailed English cinematic visual shot description referencing exact character appearance and action",
          "dialogue": "7 patah perkataan loghat Melayu natural"
        }
      ]
    }
  ]
}

PASTIKAN:
- "segments" mengandungi TEPAT ${totalSegments} objek (${segmentsBlueprint.map((s) => `Segmen ${s.segmentNumber}: ${s.timeRange}`).join(', ')}).
- Setiap segmen mengandungi TEPAT 5 objek dalam "panels" (3 saat setiap panel).
- Jumlah keseluruhan panel ialah TEPAT ${totalPanels} panel.`;

    let plan = await callGeminiJsonGen(
      dramaPlanPrompt,
      charImagesData[0]?.base64 || null,
      charImagesData[0]?.mimeType || null
    );

    if (!plan || !Array.isArray(plan.segments) || plan.segments.length !== totalSegments) {
      throw new Error(`Gagal menjana pelan drama ${totalSegments} segmen yang sah. Sila cuba lagi.`);
    }

    // Semak & kalibrasi setiap segmen 15 saat supaya TEPAT 36 patah perkataan (agihan 5 panel = 7,7,7,7,8)
    const panelTargetsPer15s = [7, 7, 7, 7, 8];

    const calibratedSegments = await Promise.all(
      plan.segments.map(async (seg, sIdx) => {
        const bp = segmentsBlueprint[sIdx];
        const rawPanels = Array.isArray(seg.panels) && seg.panels.length === 5 ? seg.panels : [];

        // Gabungkan dialog panel jika tersedia untuk kiraan
        const joinedFromPanels = rawPanels.map((p) => (p.dialogue || '').trim()).filter(Boolean).join(' ');
        const segDialogueCandidate =
          countSpokenWords(joinedFromPanels) === 36
            ? joinedFromPanels
            : (seg.segmentDialogue || joinedFromPanels || '').trim();

        const currentWordCount = countSpokenWords(segDialogueCandidate);
        let finalPanels = rawPanels;
        let finalSegmentDialogue = segDialogueCandidate;

        if (currentWordCount !== 36 || rawPanels.length !== 5) {
          const fixPrompt = `Anda ialah editor skrip ketepatan tinggi Bahasa Melayu.
Laraskan dialog bagi Segmen ${bp.segmentNumber} (${bp.timeRange}, 15 saat) di bawah supaya MEMPUNYAI TEPAT 36 PATAH PERKATAAN loghat Melayu natural (${dialectObj.label}) yang dibahagikan kepada 5 panel (3 saat setiap panel) dengan agihan TEPAT:
- Panel 1: 7 patah perkataan
- Panel 2: 7 patah perkataan
- Panel 3: 7 patah perkataan
- Panel 4: 7 patah perkataan
- Panel 5: 8 patah perkataan
(Jumlah: 7 + 7 + 7 + 7 + 8 = TEPAT 36 PATAH PERKATAAN!)

PENTING:
- Kira setiap patah perkataan satu persatu dengan teliti.
- Kekalkan loghat Melayu natural (${dialectObj.instruction}), jalan cerita, dan emosi asal.
- JANGAN letak nama watak seperti "Aiman:" di dalam teks "dialogue".
- Gabungan 5 dialog panel MESTI sama persis dengan "segmentDialogue".

DATA SEGMEN ASAL:
${JSON.stringify({
  segmentNumber: bp.segmentNumber,
  segmentDialogue: segDialogueCandidate,
  panels: rawPanels
})}

Pulangkan JSON SAHAJA dengan format:
{
  "segmentDialogue": "Tepat 36 patah perkataan gabungan 5 panel",
  "panels": [
    { "panelNumber": ${bp.panelStart}, "speaker": "...", "actionTitle": "...", "visualShot": "...", "dialogue": "7 patah perkataan" },
    { "panelNumber": ${bp.panelStart + 1}, "speaker": "...", "actionTitle": "...", "visualShot": "...", "dialogue": "7 patah perkataan" },
    { "panelNumber": ${bp.panelStart + 2}, "speaker": "...", "actionTitle": "...", "visualShot": "...", "dialogue": "7 patah perkataan" },
    { "panelNumber": ${bp.panelStart + 3}, "speaker": "...", "actionTitle": "...", "visualShot": "...", "dialogue": "7 patah perkataan" },
    { "panelNumber": ${bp.panelStart + 4}, "speaker": "...", "actionTitle": "...", "visualShot": "...", "dialogue": "8 patah perkataan" }
  ]
}`;
          try {
            const fixed = await callGeminiJsonGen(fixPrompt);
            if (fixed && Array.isArray(fixed.panels) && fixed.panels.length === 5) {
              const fixedJoined = fixed.panels.map((p) => (p.dialogue || '').trim()).filter(Boolean).join(' ');
              const fixedJoinedCount = countSpokenWords(fixedJoined);
              const fixedSegCount = countSpokenWords(fixed.segmentDialogue || '');
              finalPanels = fixed.panels;
              finalSegmentDialogue =
                Math.abs(fixedJoinedCount - 36) <= Math.abs(fixedSegCount - 36)
                  ? fixedJoined
                  : (fixed.segmentDialogue || fixedJoined).trim();
            }
          } catch (_) {
            // Kekalkan data asal jika kalibrasi gagal
          }
        }

        const normalizedPanels = Array.from({ length: 5 }, (_, pIdx) => {
          const p = finalPanels[pIdx] || {};
          const pNum = bp.panelStart + pIdx;
          const pStart = bp.startSec + pIdx * panelSec;
          const pEnd = pStart + panelSec;
          const pDlg = (p.dialogue || '').trim();
          return {
            panelNumber: pNum,
            timeRange: `${formatSec(pStart)} - ${formatSec(pEnd)}`,
            speaker: p.speaker || plan.characterBible?.[0]?.name || 'Watak Utama',
            actionTitle: p.actionTitle || `Aksi ${pNum.toString().padStart(2, '0')}`,
            visualShot: p.visualShot || 'Cinematic dramatic medium shot',
            dialogue: pDlg,
            wordCount: countSpokenWords(pDlg),
            targetWords: panelTargetsPer15s[pIdx]
          };
        });

        const panelsJoinedFinal = normalizedPanels.map((p) => p.dialogue).filter(Boolean).join(' ');
        const chosenSegDialogue =
          Math.abs(countSpokenWords(panelsJoinedFinal) - 36) <= Math.abs(countSpokenWords(finalSegmentDialogue) - 36) &&
          panelsJoinedFinal
            ? panelsJoinedFinal
            : finalSegmentDialogue;

        return {
          segmentNumber: bp.segmentNumber,
          timeRange: bp.timeRange,
          panelStart: bp.panelStart,
          panelEnd: bp.panelEnd,
          settingAndMood: seg.settingAndMood || 'Suasana sinematik selari dengan jalan cerita drama.',
          cameraDirection: seg.cameraDirection || 'Pergerakan kamera sinematik lancar mengikut urutan 3 saat setiap shot.',
          audioAndSfx: seg.audioAndSfx || 'Audio dialog Melayu jelas dengan bunyi latar ambien dan muzik latar halus.',
          segmentDialogue: chosenSegDialogue,
          wordCount: countSpokenWords(chosenSegDialogue),
          targetWords: 36,
          panels: normalizedPanels
        };
      })
    );

    return {
      title: plan.title || dramaTitle.trim(),
      characterBible: Array.isArray(plan.characterBible) ? plan.characterBible : [],
      segments: calibratedSegments,
      allPanels: calibratedSegments.flatMap((s) => s.panels),
      totalWords: calibratedSegments.reduce((acc, s) => acc + s.wordCount, 0),
      targetTotalWords: durationConfig.totalWords
    };
  };

  // ============================================================================
  // PROSES PENJANAAN UTAMA
  // ============================================================================

  const handleGenerate = async () => {
    // Validasi berasingan untuk menu Drama/Content AI vs menu produk sedia ada
    if (activeTab === 'drama_content_ai') {
      if (!dramaTitle.trim() || !dramaStoryline.trim()) {
        showToast("Sila isi Tajuk Drama/Content dan Jalan Cerita Ringkas terlebih dahulu!");
        return;
      }
      if (!dramaAiCharacterMode && !dramaCharImage1 && !dramaCharImage2) {
        showToast("Sila muat naik sekurang-kurangnya 1 wajah karakter ATAU aktifkan butang Mode AI Karakter!");
        return;
      }
    } else if (productImages.length === 0) {
      showToast("Sila muat naik sekurang-kurangnya satu gambar produk!");
      return;
    }

    setIsGenerating(true);
    if (activeTab === 'drama_content_ai') {
      setDramaResult(null);
    } else {
      setGeneratedImages([]);
      setVideoStoryboardData(null);
    }
    setGeneratedCaption("");
    setExpandedPanelsMap({});
    setProgress(8);

    let progressInterval = null;

    try {
      // ----------------------------------------------------------------------
      // TAB BAHARU: DRAMA / CONTENT AI (30s - 90s • Panel 3s • Prompt Modular 15s • 36 Perkataan)
      // ----------------------------------------------------------------------
      if (activeTab === 'drama_content_ai') {
        const durationConfig = currentDramaDurationConfig;
        const visualStyleObj = DRAMA_VISUAL_STYLES.find((s) => s.id === dramaVisualStyle) || DRAMA_VISUAL_STYLES[0];
        const dialectObj = DRAMA_DIALECTS.find((d) => d.id === dramaDialect) || DRAMA_DIALECTS[0];
        const selectedRatioObj = ASPECT_RATIOS.find((r) => r.id === aspectRatio) || ASPECT_RATIOS[0];
        const ratioInstruction = `STRICT ASPECT RATIO: ${selectedRatioObj.keyword}. Ensure the final output matches this orientation.`;

        const charImagesRaw = [dramaCharImage1, dramaCharImage2].filter(Boolean);
        const charImagesData = dramaAiCharacterMode
          ? []
          : charImagesRaw.map((img) => ({
              base64: getBase64FromUrl(img),
              mimeType: getMimeTypeFromUrl(img)
            }));

        setStatusText(
          `Merangka skrip Drama/Content (${durationConfig.duration}s • ${durationConfig.segments} Segmen × 36 patah perkataan loghat Melayu)...`
        );
        setProgress(15);

        const dramaPlan = await generateDramaStoryboardPlan({
          durationConfig,
          visualStyleObj,
          dialectObj,
          uploadedFacesCount: charImagesData.length,
          charImagesData
        });

        setProgress(35);

        const characterBibleTextEn = dramaPlan.characterBible
          .map((c, i) => `Character ${i + 1} (${c.name} - ${c.role}): ${c.visualLockEn}`)
          .join('\n');

        const characterLockSummaryMs = dramaAiCharacterMode
          ? `Mode AI Karakter (Kunci 100% rupa wajah, gaya rambut/tudung dan pakaian: ${dramaPlan.characterBible
              .map((c) => `${c.name} [${c.role}]`)
              .join(', ')})`
          : `Rujukan Wajah Karakter Dimuat Naik (${charImagesData.length} wajah: ${dramaPlan.characterBible
              .map((c) => c.name)
              .join(' & ')}) — Kunci 100% identiti wajah dan pakaian agar tidak berubah.`;

        const trimmedCustomBgDrama = customBackground.trim();
        const presetDramaBgLabel = BACKGROUND_OPTIONS.find((b) => b.id === backgroundMood)?.label || 'Auto';
        const bgMoodLabel = trimmedCustomBgDrama
          ? backgroundMood === 'auto'
            ? `Manual: ${trimmedCustomBgDrama}`
            : `${presetDramaBgLabel} | Manual: ${trimmedCustomBgDrama}`
          : backgroundMood === 'auto'
          ? 'Adaptif sinematik mengikut jalan cerita drama'
          : presetDramaBgLabel;

        // Bina Prompt Ayat Modular bagi setiap segmen 15 saat (dengan dialog 36 patah perkataan)
        const modularPrompts = dramaPlan.segments.map((seg) => {
          const panelSequenceLines = seg.panels
            .map(
              (p) =>
                `- Panel ${p.panelNumber.toString().padStart(2, '0')} (${p.timeRange}, 3s): [${p.actionTitle}] ${p.visualShot}`
            )
            .join('\n');

          const continuityClause =
            seg.segmentNumber > 1
              ? `Kesinambungan terus (seamless visual & audio continuity) daripada Segmen ${seg.segmentNumber - 1}. `
              : `Babak pembukaan (hook sinematik 3 saat pertama yang terus menarik perhatian penonton). `;

          const modularText = `[MODUL 1: SEGMEN & KONSISTENSI]
Hasilkan video drama/content sinematik berdurasi 15 saat bagi Segmen ${seg.segmentNumber} (${seg.timeRange} | Panel ${seg.panelStart
            .toString()
            .padStart(2, '0')} hingga Panel ${seg.panelEnd
            .toString()
            .padStart(2, '0')}, 3 saat setiap panel) bertajuk "${dramaPlan.title}". ${continuityClause}Gaya visual: ${
            visualStyleObj.label
          } (${aspectRatio}).

[MODUL 2: KUNCI KARAKTER]
${characterLockSummaryMs}
Detail Kunci Visual: ${dramaPlan.characterBible.map((c) => `${c.name}: ${c.visualLockEn}`).join(' | ')}

[MODUL 3: LATAR, SUASANA & KAMERA]
Latar & Emosi: ${seg.settingAndMood}. (Mood latar: ${bgMoodLabel}).
Arah Kamera: ${seg.cameraDirection}.

[MODUL 4: URUTAN AKSI PANEL (3 SAAT / PANEL)]
${panelSequenceLines}

[MODUL 5: DIALOG LOGHAT MELAYU NATURAL (${seg.wordCount} PATAH PERKATAAN / 15 SAAT)]
Gunakan suara latar/dialog ${dialectObj.label} dengan sebutan, jeda nafas, dan emosi yang sangat natural (tidak kaku/robotik):
"${seg.segmentDialogue}"

[MODUL 6: AUDIO, SFX & PERATURAN SKRIN]
${seg.audioAndSfx}. PENTING: NO OVERLAY TEXT ON SCREEN — tiada sebarang subtitle, watermark, atau teks terapung pada video.`;

          const modularJson = {
            task: "modular_drama_content_ai_video",
            title: dramaPlan.title,
            segment_number: seg.segmentNumber,
            total_segments: durationConfig.segments,
            time_range: seg.timeRange,
            duration_seconds: 15,
            panel_duration_seconds: 3,
            panel_range: `Panel ${seg.panelStart.toString().padStart(2, '0')} - Panel ${seg.panelEnd.toString().padStart(2, '0')}`,
            aspect_ratio: aspectRatio,
            visual_style: visualStyleObj.label,
            character_mode: dramaAiCharacterMode ? "AI_GENERATED_CHARACTERS" : "UPLOADED_FACE_REFERENCE",
            character_bible: dramaPlan.characterBible,
            continuity_from_previous: seg.segmentNumber > 1,
            background_mood: bgMoodLabel,
            custom_background: trimmedCustomBgDrama || null,
            setting_and_mood: seg.settingAndMood,
            camera_direction: seg.cameraDirection,
            panel_actions_3s: seg.panels.map((p) => ({
              panel: p.panelNumber,
              time_range: p.timeRange,
              speaker: p.speaker,
              action_title: p.actionTitle,
              visual_shot: p.visualShot,
              dialogue: p.dialogue,
              word_count: p.wordCount
            })),
            dialogue_module: {
              dialect: dialectObj.label,
              formula: "36 words per 15 seconds (12 words per 5 seconds)",
              target_word_count: 36,
              actual_word_count: seg.wordCount,
              spoken_dialogue: seg.segmentDialogue
            },
            audio_and_sfx: seg.audioAndSfx,
            screen_overlay_rule: "STRICTLY NO OVERLAY TEXT OR SUBTITLES ON SCREEN",
            modular_prompt_text: modularText
          };

          return {
            segmentNumber: seg.segmentNumber,
            timeRange: seg.timeRange,
            panelRange: `Panel ${seg.panelStart.toString().padStart(2, '0')} - ${seg.panelEnd.toString().padStart(2, '0')}`,
            dialogue: seg.segmentDialogue,
            wordCount: seg.wordCount,
            targetWords: 36,
            panels: seg.panels,
            modularText,
            modularJson: JSON.stringify(modularJson, null, 2)
          };
        });

        const panelTextRule = includeTextInImage
          ? `4. BOTTOM BAR OF EACH PANEL: Clean white/cream bar showing Action Title and the EXACT Malay dialogue provided below. Make text crisp and legible.`
          : `4. BOTTOM BAR OF EACH PANEL: Clean minimal border frame only. STRICTLY NO DIALOGUE TEXT OR SUBTITLES inside the image.`;

        const faceRefRule = dramaAiCharacterMode
          ? `CHARACTER DESIGN LOCK (AI CREATED): Strictly follow this Character Bible and keep faces, ages, hairstyles/hijabs, and outfits 100% IDENTICAL across every panel:\n${characterBibleTextEn}`
          : `UPLOADED FACE LOCK: The provided reference image(s) show the exact character face(s). Preserve their facial identity 100% accurately across every panel, dressed strictly according to:\n${characterBibleTextEn}`;

        let generatedDramaImages = [];

        if (dramaLayoutMode === 'by_15s') {
          // Mod Segmen 15 Saat: 1 gambar storyboard jelas (5 panel × 3s) bagi setiap segmen 15s
          // Jana Segmen 1 dahulu, kemudian jadikan ia rujukan visual tambahan untuk Segmen 2..N agar konsistensi watak 100% terkunci!
          let anchorSheetBase64 = null;
          let anchorSheetMime = null;

          for (let i = 0; i < dramaPlan.segments.length; i++) {
            const seg = dramaPlan.segments[i];
            setStatusText(
              `Menjana Storyboard Segmen ${seg.segmentNumber}/${dramaPlan.segments.length} (${seg.timeRange} • 5 Panel) dengan Gemini 3.1 Flash Image...`
            );
            setProgress(35 + Math.round(((i + 0.5) / dramaPlan.segments.length) * 58));

            const panelListText = seg.panels
              .map(
                (p) =>
                  `Panel ${p.panelNumber.toString().padStart(2, '0')} [${p.timeRange}]: Action="${p.actionTitle}" | Shot="${p.visualShot}"${
                    includeTextInImage ? ` | EXACT MALAY DIALOGUE="${p.dialogue}"` : ''
                  }`
              )
              .join('\n');

            const gridHint =
              aspectRatio === '16:9'
                ? 'Create a sleek 5-panel storyboard layout (clean 2x3 grid where the 6th tile is a cinematic title/segment summary card, or 1x5 horizontal filmstrip).'
                : 'Create a sleek 2 columns x 3 rows grid containing 5 equal storyboard panels + 1 dark cinematic title card for the 6th slot.';

            const continuityAnchorPrompt =
              i > 0 && anchorSheetBase64
                ? `\nCONTINUITY REFERENCE IMAGE ATTACHED: Keep the EXACT same character faces, clothing, hair/hijab, color grading, and cinematic visual style as the previous storyboard sheet provided.`
                : '';

            const sheetPrompt = `Generate a high-resolution, ultra-crisp cinematic drama storyboard collage in a SINGLE image for "${dramaPlan.title}" — Segment ${seg.segmentNumber} (${seg.timeRange}).
CRITICAL LAYOUT: EXACTLY 5 sequential storyboard panels (each panel = 3 seconds). ${gridHint}
${ratioInstruction}
VISUAL STYLE: ${visualStyleObj.label}
SETTING & MOOD: ${seg.settingAndMood} (${bgMoodLabel})
${faceRefRule}${continuityAnchorPrompt}

PANEL FORMAT:
1. TOP LEFT CORNER: Solid dark gold/rose badge with panel number ("${seg.panelStart.toString().padStart(2, '0')}" to "${seg.panelEnd.toString().padStart(2, '0')}").
2. TOP RIGHT CORNER: Clean timestamp badge (3-second increments).
3. CINEMATIC FRAME: High-detail movie still matching the exact shot description below.
${panelTextRule}

EXACT 5-PANEL SEQUENCE:
${panelListText}

FOOTER BAR: Dark cinematic footer reading: "${dramaPlan.title.toUpperCase()} | SEGMEN ${seg.segmentNumber}/${dramaPlan.segments.length} (${seg.timeRange}) | 3s/PANEL".`;

            // Sediakan imej rujukan (wajah karakter dimuat naik + anchor sheet segmen 1 jika segmen >= 2)
            const refImgsForCall = [...charImagesData];
            if (i > 0 && anchorSheetBase64 && anchorSheetMime) {
              refImgsForCall.push({ base64: anchorSheetBase64, mimeType: anchorSheetMime });
            }

            let url = null;
            let errorMsg = null;
            try {
              url = await callGeminiImageGen(refImgsForCall, sheetPrompt, aspectRatio);
              if (url) {
                setActiveImageModelLabel(getLastImageModelUsed());
                if (i === 0) {
                  anchorSheetBase64 = getBase64FromUrl(url);
                  anchorSheetMime = getMimeTypeFromUrl(url);
                }
              }
            } catch (err) {
              errorMsg = err.message;
            }

            generatedDramaImages.push({
              id: `drama-seg-${seg.segmentNumber}-${Date.now()}`,
              label: `Storyboard Segmen ${seg.segmentNumber} (${seg.timeRange} • 5 Panel)`,
              segmentNumber: seg.segmentNumber,
              url,
              status: url ? 'success' : 'failed',
              error: errorMsg,
              retryPayload: { refImgs: refImgsForCall, prompt: sheetPrompt, aspectRatio }
            });
          }
        } else {
          // Mod 1 Gambar Penuh (Semua Panel dalam 1 Kolaj)
          setStatusText(
            `Menjana 1 Gambar Storyboard Penuh (${durationConfig.panels} Panel × 3s) dengan Gemini 3.1 Flash Image...`
          );
          progressInterval = setInterval(() => {
            setProgress((prev) => (prev >= 88 ? 88 : prev + 4));
          }, 900);

          let fullGridHint = 'Create an evenly aligned multi-panel storyboard grid.';
          if (durationConfig.panels === 10) {
            fullGridHint = aspectRatio === '16:9' ? 'Create a crisp 5x2 grid (10 panels).' : 'Create a crisp 2x5 grid (10 panels).';
          } else if (durationConfig.panels === 15) {
            fullGridHint = aspectRatio === '16:9' ? 'Create a crisp 5x3 grid (15 panels).' : 'Create a crisp 3x5 grid (15 panels).';
          } else if (durationConfig.panels === 20) {
            fullGridHint = aspectRatio === '16:9' ? 'Create a crisp 5x4 grid (20 panels).' : 'Create a crisp 4x5 grid (20 panels).';
          } else if (durationConfig.panels === 25) {
            fullGridHint = 'Create a crisp 5x5 grid (25 equal panels).';
          } else if (durationConfig.panels === 30) {
            fullGridHint = aspectRatio === '16:9' ? 'Create a crisp 6x5 grid (30 panels).' : 'Create a crisp 5x6 grid (30 panels).';
          }

          const allPanelsListText = dramaPlan.allPanels
            .map(
              (p) =>
                `Panel ${p.panelNumber.toString().padStart(2, '0')} [${p.timeRange}]: Action="${p.actionTitle}" | Shot="${p.visualShot}"${
                  includeTextInImage ? ` | VO="${p.dialogue}"` : ''
                }`
            )
            .join('\n');

          const fullSheetPrompt = `Generate a structured cinematic drama storyboard collage in a SINGLE image for "${dramaPlan.title}".
CRITICAL LAYOUT: EXACTLY ${durationConfig.panels} equally sized panels (each panel = 3 seconds, total ${durationConfig.duration} seconds). ${fullGridHint}
${ratioInstruction}
VISUAL STYLE: ${visualStyleObj.label}
BACKGROUND MOOD: ${bgMoodLabel}
${faceRefRule}

PANEL FORMAT:
1. TOP LEFT CORNER: Panel number ("01" to "${durationConfig.panels.toString().padStart(2, '0')}").
2. TOP RIGHT CORNER: 3-second timestamp.
${panelTextRule}

PANEL SEQUENCE:
${allPanelsListText}

FOOTER BAR: Dark cinematic footer reading: "${dramaPlan.title.toUpperCase()} | ${durationConfig.duration} SAAT | ${durationConfig.panels} PANEL (3s/PANEL)".`;

          let url = null;
          let errorMsg = null;
          try {
            url = await callGeminiImageGen(charImagesData, fullSheetPrompt, aspectRatio);
            if (url) setActiveImageModelLabel(getLastImageModelUsed());
          } catch (err) {
            errorMsg = err.message;
          }

          clearInterval(progressInterval);
          generatedDramaImages.push({
            id: `drama-full-${Date.now()}`,
            label: `Storyboard Penuh (${durationConfig.duration} Saat • ${durationConfig.panels} Panel)`,
            segmentNumber: null,
            url,
            status: url ? 'success' : 'failed',
            error: errorMsg,
            retryPayload: { refImgs: charImagesData, prompt: fullSheetPrompt, aspectRatio }
          });
        }

        setProgress(100);
        setStatusText("Selesai!");
        setDramaResult({
          title: dramaPlan.title,
          duration: durationConfig.duration,
          panelsCount: durationConfig.panels,
          segmentsCount: durationConfig.segments,
          totalWords: dramaPlan.totalWords,
          targetTotalWords: dramaPlan.targetTotalWords,
          visualStyleLabel: visualStyleObj.label,
          dialectLabel: dialectObj.label,
          layoutMode: dramaLayoutMode,
          characterMode: dramaAiCharacterMode ? 'AI Karakter Automatik' : `Wajah Karakter Dimuat Naik (${charImagesData.length})`,
          characterBible: dramaPlan.characterBible,
          images: generatedDramaImages,
          modularPrompts,
          allPanels: dramaPlan.allPanels
        });

        generateAutoCaption({
          title: dramaPlan.title,
          storyline: dramaStoryline.trim(),
          duration: durationConfig.duration
        });
        return;
      }

      const productImagesData = productImages.map((img) => ({
        base64: getBase64FromUrl(img),
        mimeType: getMimeTypeFromUrl(img)
      }));

      let modelBase64 = null;
      let modelMimeType = null;
      if (useModel && modelImage) {
        modelBase64 = getBase64FromUrl(modelImage);
        modelMimeType = getMimeTypeFromUrl(modelImage);
      }

      const selectedRatioObj = ASPECT_RATIOS.find((r) => r.id === aspectRatio) || ASPECT_RATIOS[0];
      const ratioInstruction = `STRICT ASPECT RATIO: ${selectedRatioObj.keyword}. Ensure the final output matches this orientation.`;
      const selectedCategoryLabel = CATEGORIES.find((c) => c.id === category)?.label || category;
      const langLabel = STORYBOARD_LANGUAGES.find((l) => l.id === storyboardGridLanguage)?.label || 'Bahasa Melayu';
      const hookLabel = HOOK_STYLES.find((h) => h.id === hookStyle)?.label || 'Auto';

      let languageDialectInstruction = `Write the dialogue/VO in ${langLabel}.`;
      let videoVoInstruction = `dalam Bahasa Malaysia dengan nada santai dan bersahaja`;
      if (storyboardGridLanguage === 'malay_casual') {
        languageDialectInstruction = `Write the dialogue/VO in natural, casual Malaysian TikTok Malay (BM Santai/Pasar - use friendly conversational words like 'korang', 'best sangat', 'memang berbaloi', not stiff textbook Malay).`;
        videoVoInstruction = `dalam Bahasa Melayu santai (gaya TikTok Malaysia) dengan intonasi mesra dan bersahaja`;
      } else if (storyboardGridLanguage === 'malay') {
        videoVoInstruction = `dalam Bahasa Malaysia standard yang jelas, lancar dan natural`;
      } else if (storyboardGridLanguage === 'manglish') {
        languageDialectInstruction = `Write the dialogue/VO in casual Malaysian Manglish (natural urban mix of Bahasa Melayu and English phrases like 'so far memang best', 'korang kena try', 'serious talk').`;
        videoVoInstruction = `dalam gaya Bahasa Rojak / Manglish (campuran BM dan English) dengan sebutan dan lenggok urban Malaysia yang santai`;
      } else if (storyboardGridLanguage === 'loghat_utara') {
        languageDialectInstruction = `Write the dialogue/VO in authentic Northern Malaysian dialect (Loghat Utara Kedah/Penang - naturally using words like 'hangpa', 'kami', 'elok sungguh', 'padu baq hang').`;
        videoVoInstruction = `dengan sebutan dan intonasi Loghat Utara (Kedah/Penang) yang pekat, santai dan natural`;
      } else if (storyboardGridLanguage === 'loghat_timur') {
        languageDialectInstruction = `Write the dialogue/VO in authentic East Coast Malaysian dialect (Loghat Pantai Timur Kelantan/Terengganu - naturally using words like 'sek kito', 'molek doh', 'kemah keming', 'bereh').`;
        videoVoInstruction = `dengan sebutan dan intonasi Loghat Pantai Timur (Kelantan/Terengganu) yang pekat, mesra dan natural`;
      } else if (storyboardGridLanguage === 'malay_formal') {
        languageDialectInstruction = `Write the dialogue/VO in polite, professional, and trustworthy Bahasa Melayu (BM Formal/Sopan - suitable for corporate, education, or professional services).`;
        videoVoInstruction = `dalam Bahasa Malaysia formal yang sopan, profesional dan meyakinkan`;
      } else if (storyboardGridLanguage === 'english') {
        videoVoInstruction = `dalam Bahasa Inggeris (Casual English UGC) dengan sebutan yang jelas dan natural`;
      }

      let hookInstruction = "";
      if (hookStyle !== 'auto') {
        hookInstruction = `- CRITICAL OPENING HOOK (FIRST PANEL / SCENE 1): Must strictly use this hook style: ${hookLabel}. Make the first 2-3 seconds immediately grab viewer attention visually and verbally.`;
      }

      let modelPromptSection = "";
      if (useModel && modelImage) {
        modelPromptSection = `IMPORTANT: Use the separate model image provided as reference. Preserve facial features/body type. Model interacting with product.`;
      } else if (gender !== 'no_model') {
        const selectedGender = GENDERS.find((g) => g.id === gender)?.label || "Model";
        const selectedAgeRange = AGE_RANGES.find((a) => a.id === ageRange)?.label || "Young Adult";
        const selectedEthnicity = ETHNICITIES.find((e) => e.id === ethnicity)?.label || "Diverse";
        const usePremiumHijab =
          gender === 'female' && isHijab && (ethnicity === 'malay' || ethnicity === 'pan_asian' || ethnicity === '');

        if (usePremiumHijab) {
          let premiumStyle = MALAY_HIJAB_STYLES[Math.floor(Math.random() * MALAY_HIJAB_STYLES.length)];
          if (isHijabLabuh) {
            premiumStyle = premiumStyle.replace(/minimal shawl hijab wrap/g, "long flowing hijab covering chest");
            premiumStyle = premiumStyle.replace(/bawal hijab neatly folded/g, "wide bawal hijab covering chest (tudung labuh)");
            premiumStyle += ", modest chest coverage (tudung labuh), wearing matching handsocks covering wrists";
          }
          modelPromptSection = `SUBJECT: ${premiumStyle}, Age: ${selectedAgeRange}. Model interacting naturally with the product.`;
        } else {
          let hijabString = "";
          if (isHijab) {
            if (gender === 'female') {
              hijabString = isHijabLabuh
                ? " The model must wear a long modest hijab (Tudung Labuh) covering the chest and handsocks covering arms."
                : " The model must wear a modern stylish hijab.";
            } else if (gender === 'couple_mf') {
              hijabString = isHijabLabuh
                ? " The female model must wear a long modest hijab (Tudung Labuh) and handsocks."
                : " The female model must wear a stylish hijab.";
            } else if (gender === 'couple_teacher_student') {
              hijabString = isHijabLabuh
                ? " The adult teacher/ustazah must wear a long modest hijab (Tudung Labuh) covering the chest and handsocks, and the female student wears a neat modest tudung."
                : " The teacher/tutor must wear a neat stylish hijab.";
            }
          }
          let baseSubject = `generated ${selectedGender} model`;
          if (gender === 'couple_teacher_student') {
            baseSubject = `an adult tutor/teacher/ustazah patiently teaching a young child student (7-10 years old), both dressed modestly and politely`;
          } else if (gender.includes('couple')) {
            baseSubject = `generated pair of models (${selectedGender})`;
          }
          modelPromptSection = `Include ${baseSubject}${hijabString} (Age context: ${selectedAgeRange}) interacting naturally with the product. Ethnicity: ${selectedEthnicity}.`;
        }
      } else {
        modelPromptSection = 'Focus solely on the product, no humans.';
      }

      const trimmedCustomBg = customBackground.trim();
      const selectedBgLabel = BACKGROUND_OPTIONS.find((b) => b.id === backgroundMood)?.label || 'Auto';
      const resolvedBackgroundSetting = trimmedCustomBg
        ? backgroundMood === 'auto'
          ? trimmedCustomBg
          : `${selectedBgLabel} — ${trimmedCustomBg}`
        : selectedBgLabel;
      const backgroundPromptClause = trimmedCustomBg
        ? backgroundMood === 'auto'
          ? `Latar belakang video WAJIB mengekalkan suasana: ${trimmedCustomBg}. `
          : `Latar belakang video WAJIB mengekalkan suasana ${selectedBgLabel} (${trimmedCustomBg}). `
        : backgroundMood !== 'auto'
        ? `Latar belakang video mengekalkan suasana: ${selectedBgLabel}. `
        : '';

      let backgroundInstruction = "";
      if (trimmedCustomBg) {
        if (backgroundMood === 'auto') {
          backgroundInstruction = `CRITICAL MANUAL BACKGROUND RULE (MANDATORY): The setting and background environment MUST strictly be: "${trimmedCustomBg}". Ensure lighting, props, shadows, and reflections naturally match this exact user-specified background across every panel/scene.`;
        } else {
          backgroundInstruction = `CRITICAL BACKGROUND RULE: The base setting MUST be ${selectedBgLabel}, COMBINED WITH MANDATORY USER MANUAL BACKGROUND DETAILS: "${trimmedCustomBg}". Ensure lighting, props, shadows, and reflections naturally match this exact combined environment across every panel/scene.`;
        }
      } else if (backgroundMood === 'auto') {
        backgroundInstruction =
          "BACKGROUND: Auto-adapt the environment to perfectly match the product category and visual style. For example, use a clean kitchen for food, an aesthetic vanity for beauty products, or a minimalist studio for gadgets.";
      } else {
        backgroundInstruction = `CRITICAL BACKGROUND RULE: The setting and background environment MUST strictly be: ${selectedBgLabel}. Ensure the lighting, shadows, and reflections naturally match this specific environment.`;
      }
      modelPromptSection += `\n${backgroundInstruction}`;

      // ----------------------------------------------------------------------
      // TAB 1: STORYBOARD GRID (1 GAMBAR PENUH + PROMPT IKUT 10s / 15s)
      // ----------------------------------------------------------------------
      if (activeTab === 'storyboard_grid') {
        const { duration: durationInt, panelSec, panels: panelCount } = currentDurationConfig;
        const gridStyleLabel = STORYBOARD_GRID_STYLES.find((s) => s.id === storyboardGridStyle)?.label || 'Storyboard';
        const themeLabel = STORYBOARD_THEMES.find((t) => t.id === storyboardTheme)?.label || 'Santai';
        const chunksSpec = buildTimeChunks(durationInt, panelSec, promptIntervalSec);
        const isYellowBagCta = /beg kuning/i.test(ctaText || '') || /beg kuning/i.test(videoScript || '');

        setStatusText(`Merangka skrip tepat ${calculateTargetWords(durationInt)} patah perkataan (${panelCount} Panel, ${panelSec}s/panel)...`);
        setProgress(18);

        // Langkah 1: Jana pelan panel & segmen dialog yang menepati formula 5s = 12 perkataan
        const storyboardPlan = await generateStructuredStoryboardPlan({
          duration: durationInt,
          panelSec,
          panelsCount: panelCount,
          chunksSpec,
          styleLabel: gridStyleLabel,
          themeLabel,
          selectedCategoryLabel,
          langLabel,
          languageDialectInstruction,
          hookInstruction,
          productImagesData
        });

        setProgress(42);
        setStatusText(`Menjana imej Storyboard Grid (${panelCount} Panel • ${durationInt}s) dengan Gemini 3.1 Flash Image...`);

        // Petunjuk susunan grid mengikut bilangan panel (5, 10, 15, 20)
        let gridLayoutHint = "";
        if (panelCount === 5) {
          gridLayoutHint =
            aspectRatio === '16:9'
              ? "Create a clean 1x5 horizontal strip or a tidy 2x3 grid (with the 6th tile as a sleek title summary card)."
              : "Create a tidy 2x3 grid (5 storyboard panels + 1 sleek title/summary card in the 6th slot) or a clean 5-panel collage.";
        } else if (panelCount === 10) {
          gridLayoutHint =
            aspectRatio === '16:9'
              ? "Create a crisp, evenly aligned 5 columns x 2 rows (5x2) grid of 10 equal panels."
              : "Create a crisp, evenly aligned 2 columns x 5 rows (2x5) grid of 10 equal panels.";
        } else if (panelCount === 15) {
          gridLayoutHint =
            aspectRatio === '16:9'
              ? "Create a crisp, evenly aligned 5 columns x 3 rows (5x3) grid of 15 equal panels."
              : "Create a crisp, evenly aligned 3 columns x 5 rows (3x5) grid of 15 equal panels.";
        } else if (panelCount === 20) {
          gridLayoutHint =
            aspectRatio === '16:9'
              ? "Create a crisp, evenly aligned 5 columns x 4 rows (5x4) grid of 20 equal panels."
              : "Create a crisp, evenly aligned 4 columns x 5 rows (4x5) grid of 20 equal panels.";
        }

        const panelTextFormat = includeTextInImage
          ? `4. INSIDE THE BOTTOM BAR: Two lines of crisp, legible text. Top line: Action Title. Bottom line: EXACT spoken Voiceover Script (VO) provided for that panel below. DO NOT shorten, omit, or change the words.`
          : `4. INSIDE THE BOTTOM BAR: Keep this area minimal. STRICTLY NO READABLE DIALOGUE TEXT. Leave clean minimal visual framing only.`;

        let specificStyleInstructions = "";
        if (storyboardGridStyle === 'cute_mascot') {
          specificStyleInstructions = `CRITICAL: DO NOT alter main product. Add cute 3D mascot popping out, product gently floating/bouncing, cute doodle text emojis.`;
        } else if (storyboardGridStyle === 'doodles') {
          specificStyleInstructions = `CRITICAL: Product/hand/bg MUST be photorealistic. Overlay bright glowing pastel doodle lines and text, hand-drawn floating elements.`;
        } else if (storyboardGridStyle === '3d_cute_skincare') {
          specificStyleInstructions = `CRITICAL: 3D Cute Cinematic Fantasy, anthropomorphic characters, glossy pink textures, soft clouds, Pixar style. NO real humans.`;
        } else if (storyboardGridStyle === '3d_cute_malaysian_comedy') {
          specificStyleInstructions = `CRITICAL: 3D Cute Malaysian Comedy, expressive faces, relatable local humor, cinematic 3D. NO real humans.`;
        } else if (storyboardGridStyle === 'podcast') {
          specificStyleInstructions = `CRITICAL: Professional podcast studio, dark cozy lighting, broadcast microphones, desk view.`;
        } else if (storyboardGridStyle === 'goyang_asmr') {
          specificStyleInstructions = `CRITICAL: Viral TikTok Affiliate smooth handheld style. Natural First-Person POV (or close-up) of hands holding the product comfortably close to the camera lens, gentle finger movements, soft ASMR nail tapping on packaging, smoothly tilting and subtly swaying the product.`;
        }

        const exactPanelInstructionsList = storyboardPlan.panels
          .map(
            (p) =>
              `Panel ${p.panelNumber.toString().padStart(2, '0')} [${p.timeRange}]: Action Title="${p.actionTitle}" | Visual="${p.visualShot}"${
                includeTextInImage ? ` | EXACT VO TEXT="${p.dialogue}"` : ''
              }`
          )
          .join('\n');

        const yellowBagVisualExclusionRule = isYellowBagCta
          ? `\n- STRICT VISUAL EXCLUSION (NO YELLOW BAG LOGO/ICON): Even though the spoken VO/CTA text mentions "beg kuning", STRICTLY DO NOT draw, illustrate, overlay, or include ANY yellow shopping bag logo, yellow basket icon, TikTok Shop cart icon/sticker, or yellow shopping bag graphic anywhere inside the storyboard panels or artwork. Keep the panel visuals 100% free of any yellow bag logo/icon (only keep the exact VO text in the bottom text bar if enabled).`
          : '';

        const basePrompt = `
Generate a highly structured, ultra-crisp professional video storyboard collage in a SINGLE image.
CRITICAL LAYOUT REQUIREMENT: The image MUST contain EXACTLY ${panelCount} equally sized panels (grids). No more, no less. ${gridLayoutHint}
Each panel represents ${panelSec} seconds of a ${durationInt}-second video.
${ratioInstruction}

VISUAL STYLE: ${gridStyleLabel}
NARRATIVE THEME / VIBE: ${themeLabel}
${specificStyleInstructions}

PRODUCT: ${selectedCategoryLabel}. DETAILS: ${productDetails}.

EACH PANEL MUST STRICTLY FOLLOW THIS FORMAT:
1. TOP LEFT CORNER: A solid colored square badge containing the sequential scene number ("01" up to "${panelCount.toString().padStart(2, '0')}").
2. TOP RIGHT CORNER: A clean timestamp badge showing the exact ${panelSec}-second increment (e.g., 0:00-0:0${panelSec}).
3. BOTTOM AREA OF PANEL: A solid white or light-colored bar spanning the width of the panel.
${panelTextFormat}

EXACT PANEL-BY-PANEL BREAKDOWN (FOLLOW STRICTLY):
${exactPanelInstructionsList}

CONSISTENCY & QUALITY RULES:
- ABSOLUTE VISUAL LOCK: The human model, the product packaging/logo, and lighting MUST remain 100% IDENTICAL across all ${panelCount} panels.
- TYPOGRAPHY CONSISTENCY: Keep font style, size, and color 100% uniform across every panel.
- Add a sleek dark footer bar at the bottom summarizing: "${durationInt} SAAT | ${panelCount} PANEL (${panelSec}s/Panel) | ${themeLabel.toUpperCase()}".
- LANGUAGE: All visible labels/VO text MUST strictly use the exact ${langLabel} text provided above.${yellowBagVisualExclusionRule}

${modelPromptSection}
`;

        progressInterval = setInterval(() => {
          setProgress((prev) => (prev >= 88 ? 88 : prev + 4));
        }, 900);

        const stylesWithOverlayText = ['doodles', 'street_interview', 'drama_komedi'];
        const needsOverlay = stylesWithOverlayText.includes(storyboardGridStyle);
        const overlayInstruction = needsOverlay
          ? "PENTING: Benarkan contengan doodles lukisan tangan yang dinamik pada skrin. NO OTHER OVERLAY TEXT."
          : "PENTING: NO OVERLAY TEXT ON SCREEN. Pastikan tiada sebarang teks terapung, subtitle, atau tulisan pada skrin video.";

        // Bina senarai Prompt Video mengikut pecahan pilihan pengguna (Setiap 10 Saat atau Setiap 15 Saat)
        const finalScripts = storyboardPlan.chunks.map((chunk) => {
          const sceneStartStr = chunk.panelStart.toString().padStart(2, '0');
          const sceneEndStr = chunk.panelEnd.toString().padStart(2, '0');
          const promptLabel =
            storyboardPlan.chunks.length > 1
              ? `PROMPT AI VIDEO ${chunk.chunkIndex} (${chunk.timeRange} • ${chunk.duration} SAAT)`
              : `PROMPT AI VIDEO (${chunk.timeRange} • ${chunk.duration} SAAT)`;

          const promptText = `Gunakan storyboard ini untuk hasilkan video ${chunk.duration} saat (${chunk.timeRange}). Animate Scene ${sceneStartStr} hingga Scene ${sceneEndStr} (${panelSec} saat setiap panel) secara berturutan${
            chunk.chunkIndex > 1 ? ' sebagai kesinambungan (continuity) daripada segmen video sebelumnya' : ''
          }. ${backgroundPromptClause}${
            storyboardGridStyle === 'goyang_asmr'
              ? 'Gayakan pergerakan tangan secara smooth, lembut dan natural (fluid handheld POV), pusing dan goyangkan produk secara perlahan dan teratur di depan lensa kamera berserta ketukan lembut jari (soft ASMR tapping) pada produk. '
              : ''
          }PENTING: Kunci (LOCK) sepenuhnya rupa watak (muka, baju), reka bentuk produk, dan tulisan/logo pada packaging supaya 100% konsisten. ${overlayInstruction} Gunakan dialog VO ${videoVoInstruction} tepat mengikut skrip (${chunk.wordCount} patah perkataan): "${chunk.dialogue}"`;

          const jsonPromptObj = {
            task: "image_to_video_storyboard",
            segment_number: chunk.chunkIndex,
            prompt_interval_mode: `${promptIntervalSec}_seconds`,
            time_range: chunk.timeRange,
            duration_seconds: chunk.duration,
            panel_duration_seconds: panelSec,
            aspect_ratio: aspectRatio,
            scene_sequence: `Scene ${sceneStartStr} to Scene ${sceneEndStr}`,
            visual_style: gridStyleLabel,
            theme: themeLabel,
            background_setting: resolvedBackgroundSetting,
            custom_background: trimmedCustomBg || null,
            camera_and_motion:
              storyboardGridStyle === 'goyang_asmr'
                ? "Smooth fluid handheld POV, gentle product tilting and swaying in front of camera lens, soft ASMR finger tapping on packaging"
                : `Sequential ${panelSec}s-per-panel animation with smooth transitions and natural subject movement`,
            consistency_lock: {
              character_lock: true,
              product_packaging_and_logo_lock: true,
              lighting_consistency: "100% identical across all scenes"
            },
            screen_overlay_rule: needsOverlay
              ? "Allow dynamic hand-drawn doodle overlays only. No other text."
              : "STRICTLY NO OVERLAY TEXT OR SUBTITLES ON SCREEN",
            audio_voiceover: {
              language_style: langLabel,
              delivery_instruction: `Deliver spoken VO ${videoVoInstruction}`,
              word_count_formula: "12 words per 5 seconds",
              target_word_count: chunk.targetWords,
              actual_word_count: chunk.wordCount,
              dialogue_script: chunk.dialogue
            },
            prompt_summary_ms: promptText
          };

          return {
            label: promptLabel,
            timeRange: chunk.timeRange,
            duration: chunk.duration,
            dialogue: chunk.dialogue,
            wordCount: chunk.wordCount,
            targetWords: chunk.targetWords,
            text: promptText,
            jsonText: JSON.stringify(jsonPromptObj, null, 2)
          };
        });

        const results = [];
        for (let index = 0; index < batchSize; index++) {
          setStatusText(`Menjana Storyboard Grid ${index + 1}/${batchSize} dengan Gemini 3.1 Flash Image...`);
          setProgress(45 + Math.round(((index + 0.5) / batchSize) * 45));
          const variedPrompt = `${basePrompt} Variation ${index + 1}: Try a slightly different camera framing sequence while maintaining the exact grid structure and exact VO script above.`;
          let resultUrl = null;
          let errorMsg = null;
          try {
            resultUrl = await callGeminiImageGen(productImagesData, variedPrompt, aspectRatio, modelBase64, modelMimeType);
            if (resultUrl) setActiveImageModelLabel(getLastImageModelUsed());
          } catch (err) {
            errorMsg = err.message;
          }

          results.push({
            id: `grid-${index}-${Date.now()}`,
            url: resultUrl,
            prompt: `[Storyboard Grid: ${gridStyleLabel} - ${durationInt}s (${panelSec}s/panel)] Variation ${index + 1}`,
            script: finalScripts,
            panelsData: storyboardPlan.panels,
            totalWords: storyboardPlan.totalWords,
            targetTotalWords: storyboardPlan.targetTotalWords,
            status: resultUrl ? 'success' : 'failed',
            error: errorMsg,
            retryPayload: { refImgs: productImagesData, prompt: variedPrompt, aspectRatio, modelBase64, modelMimeType }
          });
        }
        clearInterval(progressInterval);
        setProgress(100);
        setStatusText("Selesai!");
        setGeneratedImages(results);
        generateAutoCaption();

      // ----------------------------------------------------------------------
      // TAB 2: REFERENCE SHEET (PRODUCT / CHARACTER SHEET)
      // ----------------------------------------------------------------------
      } else if (activeTab === 'reference_sheet') {
        setStatusText(`Menjana Design Sheet beresolusi tinggi dengan Gemini 3.1 Flash Image...`);
        const typeLabel = SHEET_TYPES.find((t) => t.id === sheetType)?.label;
        const styleLabel = SHEET_STYLES.find((s) => s.id === sheetStyle)?.label;

        let layoutInstructions = "";
        if (sheetType === 'character') {
          layoutInstructions = `CRITICAL LAYOUT REQUIREMENTS: Professional character design sheet layout. Main Area: 4 full-body views (Front, Left Side, Back, Right Side). Top Right: Headshots (Front, 3/4). Bottom Area: Macro Details. Bottom Row: Color Reference swatches.`;
        } else {
          layoutInstructions = `CRITICAL LAYOUT REQUIREMENTS: Professional product specification sheet. 8-panel grid. Top Row: Full views (Front, Back, Left Side, Right Side). Bottom Row: Macro details (Cap Close-up, Front Label, Back Label, Angled/Perspective). Dark header bar and dark label bars under each image.`;
        }

        const basePrompt = `Generate a SINGLE image containing a complex, highly detailed Reference Sheet. ${ratioInstruction}
STYLE: ${styleLabel}
SUBJECT FOCUS: ${typeLabel}
PRODUCT CONTEXT: ${selectedCategoryLabel}. DETAILS: ${productDetails}.
${layoutInstructions}
CONSISTENCY LOCK:
${modelPromptSection}
The subject/product must remain 100% structurally identical across all angles. No morphing.`;

        progressInterval = setInterval(() => {
          setProgress((prev) => (prev >= 85 ? 85 : prev + 5));
        }, 800);

        const results = [];
        for (let index = 0; index < batchSize; index++) {
          setStatusText(`Menjana Reference Sheet ${index + 1}/${batchSize} dengan Gemini 3.1 Flash Image...`);
          setProgress(25 + Math.round(((index + 0.5) / batchSize) * 65));
          const variedPrompt = `${basePrompt} Variation ${index + 1}: Slight variation in layout while maintaining strict asset consistency.`;
          const sheetPromptText = `PENTING: Gunakan gambar 'Reference Sheet' ini sebagai Rujukan Mutlak (Absolute Reference) untuk struktur. Kunci (LOCK) 100% rupa watak, reka bentuk produk, dan palet warna supaya sama persis. NO OVERLAY TEXT ON SCREEN. Cinematic lighting, smooth slow-motion pan.`;
          const sheetJsonObj = {
            task: "reference_sheet_to_video",
            subject_type: typeLabel,
            render_style: styleLabel,
            aspect_ratio: aspectRatio,
            camera_motion: "Cinematic lighting, smooth slow-motion pan across reference angles",
            consistency_lock: {
              absolute_structure_reference: true,
              character_and_product_lock: "100% identical",
              color_palette_lock: true
            },
            screen_overlay_rule: "NO OVERLAY TEXT ON SCREEN",
            prompt_summary_ms: sheetPromptText
          };
          const finalScripts = [
            {
              label: `PROMPT AI VIDEO (ASSET LOCK)`,
              text: sheetPromptText,
              jsonText: JSON.stringify(sheetJsonObj, null, 2)
            }
          ];
          let resultUrl = null;
          let errorMsg = null;
          try {
            resultUrl = await callGeminiImageGen(productImagesData, variedPrompt, aspectRatio, modelBase64, modelMimeType);
            if (resultUrl) setActiveImageModelLabel(getLastImageModelUsed());
          } catch (err) {
            errorMsg = err.message;
          }

          results.push({
            id: `sheet-${index}-${Date.now()}`,
            url: resultUrl,
            prompt: `[Reference Sheet: ${typeLabel}]`,
            script: finalScripts,
            status: resultUrl ? 'success' : 'failed',
            error: errorMsg,
            retryPayload: { refImgs: productImagesData, prompt: variedPrompt, aspectRatio, modelBase64, modelMimeType }
          });
        }
        clearInterval(progressInterval);
        setProgress(100);
        setStatusText("Selesai!");
        setGeneratedImages(results);
        generateAutoCaption();

      // ----------------------------------------------------------------------
      // TAB 3: AI SCENE (SCENE BERSAMBUNG IKUT PILIHAN 10s / 15s & FORMULA 5s=12w)
      // ----------------------------------------------------------------------
      } else if (activeTab === 'video_scene') {
        const { duration: durationInt, panelSec } = currentDurationConfig;
        const chunksSpec = buildTimeChunks(durationInt, panelSec, promptIntervalSec);
        const sceneCount = chunksSpec.length;
        const themeLabel = VIDEO_SCENE_THEMES.find((t) => t.id === videoSceneTheme)?.label || 'Review UGC';
        const isYellowBagCta = /beg kuning/i.test(ctaText || '') || /beg kuning/i.test(videoScript || '');

        setStatusText(`Merangka plot & dialog tepat ${calculateTargetWords(durationInt)} patah perkataan untuk ${sceneCount} scene (${promptIntervalSec}s/segmen)...`);
        setProgress(20);

        const scenesSpecPromptText = chunksSpec
          .map(
            (c) =>
              `Scene ${c.chunkIndex} (${c.timeRange}, ${c.duration} SAAT): TEPAT ${c.targetWords} patah perkataan`
          )
          .join('\n');

        const jsonCtaInstruction = ctaText
          ? `The dialogue in the final scene MUST end with this Call-to-Action (CTA): "${ctaText}" (counted within the exact word target for that scene).`
          : `The dialogue in the final scene MUST end with a short, persuasive Call-to-Action (CTA) naturally (counted within the exact word target for that scene).`;

        const yellowBagSceneShotRule = isYellowBagCta
          ? `\n- STRICT VISUAL EXCLUSION FOR visualShot: Even though the dialogue mentions "beg kuning", NEVER include any yellow shopping bag icon, yellow basket logo, TikTok Shop sticker, or yellow shopping bag object in visualShot. Show natural gestures (e.g. smiling, holding product, or pointing gently downward) without any yellow bag icon.`
          : '';

        const scriptPrompt = `Act as an expert Malaysian Video Director. Write a continuous ${durationInt}-second video script divided into EXACTLY ${sceneCount} connected scenes.

[ABSOLUTE MANDATORY FORMULA - 5 SECONDS = 12 WORDS]:
- TOTAL SPOKEN VO across all ${sceneCount} scenes MUST be STRICTLY ${calculateTargetWords(durationInt)} words.
- EXACT WORD COUNT PER SCENE:
${scenesSpecPromptText}
- Count every single word carefully! Do NOT exceed or fall short of each scene's exact word target.

[STRICT TIKTOK COMPLIANCE - ZERO OVERCLAIM]:
- STRICTLY FORBIDDEN to make medical claims or false absolute guarantees (NEVER use words like: "100% berkesan", "gerenti putih/kurus dalam masa singkat", "paling nombor 1 di dunia", "penawar penyakit").
- Dialogue MUST sound realistic, natural, casual, and UGC-friendly.
- DIALECT / LANGUAGE STYLE: ${languageDialectInstruction}
${hookInstruction}
${videoSceneTheme === 'goyang_asmr' ? '- CONVERSATIONAL TONE: Write the dialogue in a very relaxed, natural, everyday Malaysian TikTok voiceover style.' : ''}
Theme/Format: ${themeLabel}
Product Category: ${selectedCategoryLabel}
Product Details: ${productDetails}
Background Setting: ${resolvedBackgroundSetting}
Language: ${langLabel}
${jsonCtaInstruction}${yellowBagSceneShotRule}

Output strictly as a JSON object with this exact structure:
{
  "productName": "[NAME]",
  "totalDuration": "${durationInt} SAAT",
  "theme": "${themeLabel.toUpperCase()}",
  "style": "CINEMATIC",
  "scenes": [
    {
      "sceneNumber": 1,
      "timeRange": "${chunksSpec[0].timeRange}",
      "durationSeconds": ${chunksSpec[0].duration},
      "durationText": "${chunksSpec[0].duration} SAAT",
      "dialogue": "...",
      "visualShot": "Detailed English visual shot description"
    }
  ]
}
Ensure strictly ${sceneCount} objects inside "scenes".`;

        let scriptData = await callGeminiJsonGen(scriptPrompt, productImagesData[0]?.base64, productImagesData[0]?.mimeType);

        if (!scriptData || !Array.isArray(scriptData.scenes) || scriptData.scenes.length !== sceneCount) {
          throw new Error(`Gagal menjana skrip JSON yang sah untuk ${sceneCount} scene.`);
        }

        // Semakan & kalibrasi formula 5 saat = 12 perkataan untuk setiap scene
        const hasSceneMismatch = scriptData.scenes.some(
          (sc, i) => countWords(sc.dialogue) !== chunksSpec[i].targetWords
        );
        if (hasSceneMismatch) {
          const fixScenePrompt = `Laraskan dialog setiap scene dalam JSON berikut supaya patah perkataannya TEPAT mengikut formula 5 saat = 12 patah perkataan:
${chunksSpec.map((c) => `- Scene ${c.chunkIndex} (${c.duration}s): TEPAT ${c.targetWords} patah perkataan`).join('\n')}
Kekalkan Bahasa (${langLabel}), jalan cerita, visualShot, dan CTA di hujung. Pulangkan JSON lengkap sahaja:
${JSON.stringify(scriptData)}`;
          try {
            const fixedScriptData = await callGeminiJsonGen(fixScenePrompt);
            if (fixedScriptData && Array.isArray(fixedScriptData.scenes) && fixedScriptData.scenes.length === sceneCount) {
              scriptData = fixedScriptData;
            }
          } catch (_) {
            // Kekalkan scriptData asal jika kalibrasi gagal
          }
        }

        setVideoStoryboardData({
          productName: scriptData.productName || selectedCategoryLabel,
          totalDuration: `${durationInt} SAAT`,
          theme: scriptData.theme || themeLabel,
          style: scriptData.style || 'CINEMATIC',
          promptIntervalSec
        });

        setProgress(42);
        setStatusText(`Menjana visual ${sceneCount} scene dengan Gemini 3.1 Flash Image...`);
        const scenesResult = [];
        for (let idx = 0; idx < scriptData.scenes.length; idx++) {
          const scene = scriptData.scenes[idx];
          const spec = chunksSpec[idx];
          const actualWords = countWords(scene.dialogue);

          setStatusText(`Menjana visual Scene ${spec.chunkIndex}/${sceneCount} (${spec.timeRange})...`);
          setProgress(42 + Math.round(((idx + 0.5) / sceneCount) * 48));

          let sceneSpecificStyle = "";
          if (videoSceneTheme === '3d_cute_skincare') {
            sceneSpecificStyle = `CRITICAL STYLE: Premium 3D animated style, cute Pixar anthropomorphic characters, vibrant pastel. NO photorealistic humans.`;
          } else if (videoSceneTheme === '3d_cute_malaysian_comedy') {
            sceneSpecificStyle = `CRITICAL STYLE: 3D Cute Cinematic Malaysian Comedy. Expressive faces, relatable local humor, polished 3D. NO photorealistic humans.`;
          } else if (videoSceneTheme === 'doodles') {
            sceneSpecificStyle = `CRITICAL STYLE: Main product/subjects MUST remain photorealistic. Overlay bright glowing pastel doodle lines.`;
          } else if (videoSceneTheme === 'goyang_asmr') {
            sceneSpecificStyle = `CRITICAL STYLE: Viral TikTok Affiliate smooth handheld style. Close-up POV of hands holding the product comfortably close to the camera lens, gentle soft ASMR nail tapping on the product, smoothly tilting and subtly swaying the item.`;
          }

          const videoThemesWithOverlayText = ['doodles', 'street_interview', 'drama_komedi'];
          const needsSceneOverlay = videoThemesWithOverlayText.includes(videoSceneTheme);
          const sceneOverlayImageInstruction = needsSceneOverlay
            ? "You MAY include necessary glowing pastel hand-drawn doodle overlays."
            : "CRITICAL: NO OVERLAY TEXT ON SCREEN. STRICTLY NO TYPOGRAPHY, WORDS, OR SUBTITLES on this image.";

          const yellowBagSceneImageRule = isYellowBagCta
            ? "\nSTRICT VISUAL EXCLUSION (NO YELLOW BAG LOGO/ICON): DO NOT draw, render, or overlay ANY yellow shopping bag logo, yellow basket icon, TikTok Shop cart sticker, or yellow shopping bag graphic anywhere in this image."
            : "";

          const scenePrompt = `Generate SCENE ${spec.chunkIndex} of a continuous ${durationInt}-second video storyboard.
CURRENT SCENE ACTION: ${scene.visualShot}
CRITICAL CONSISTENCY RULES:
1. CHARACTER LOCK: ${modelPromptSection}. 100% IDENTICAL to previous scenes.
2. PRODUCT LOCK: ${selectedCategoryLabel}. Details: ${productDetails}. Match reference perfectly.
3. VISUAL LOCK: Maintain absolute visual continuity, identical lighting.
${sceneSpecificStyle}
${ratioInstruction}
${sceneOverlayImageInstruction}${yellowBagSceneImageRule}`;

          let url = null;
          let errorMsg = null;
          try {
            url = await callGeminiImageGen(productImagesData, scenePrompt, aspectRatio, modelBase64, modelMimeType);
            if (url) setActiveImageModelLabel(getLastImageModelUsed());
          } catch (err) {
            errorMsg = err.message;
          }

          const sceneOverlayInstruction = needsSceneOverlay
            ? "PENTING: Benarkan contengan doodles lukisan tangan yang dinamik pada skrin. NO OTHER OVERLAY TEXT."
            : "PENTING: NO OVERLAY TEXT ON SCREEN. Pastikan tiada sebarang teks terapung, subtitle, atau tulisan pada skrin video.";

          const scenePromptText = `Gunakan gambar ini untuk hasilkan video ${spec.duration} saat (${spec.timeRange})${
            spec.chunkIndex > 1 ? ' sebagai kesinambungan (continuity) scene sebelum ini' : ''
          }. Animate sepenuhnya mengikut shot dan aksi kamera. ${backgroundPromptClause}${
            videoSceneTheme === 'goyang_asmr'
              ? 'Gayakan pergerakan tangan secara smooth, lembut dan natural (fluid handheld POV), pusing dan goyangkan produk secara perlahan dan teratur di depan kamera berserta ketukan lembut jari (soft ASMR tapping) pada produk. '
              : ''
          }PENTING: Kunci (LOCK) sepenuhnya rupa watak (muka, baju), reka bentuk produk, dan tulisan/logo supaya 100% konsisten. ${sceneOverlayInstruction} Gunakan VO ${videoVoInstruction} berdasarkan skrip (${actualWords} patah perkataan): "${scene.dialogue}"`;

          const sceneJsonObj = {
            task: "image_to_video_scene",
            scene_number: spec.chunkIndex,
            time_range: spec.timeRange,
            duration_seconds: spec.duration,
            prompt_interval_mode: `${promptIntervalSec}_seconds`,
            aspect_ratio: aspectRatio,
            continuity_from_previous_scene: spec.chunkIndex > 1,
            background_setting: resolvedBackgroundSetting,
            custom_background: trimmedCustomBg || null,
            visual_action_shot: scene.visualShot,
            camera_and_motion:
              videoSceneTheme === 'goyang_asmr'
                ? "Smooth fluid handheld POV, gentle product tilting and swaying in front of camera, soft ASMR finger tapping"
                : "Full cinematic animation following visual shot and camera movement",
            consistency_lock: {
              character_lock: true,
              product_and_logo_lock: true,
              visual_continuity: "100% consistent"
            },
            screen_overlay_rule: needsSceneOverlay
              ? "Allow dynamic hand-drawn doodle overlays only."
              : "STRICTLY NO OVERLAY TEXT OR SUBTITLES ON SCREEN",
            audio_voiceover: {
              language_style: langLabel,
              delivery_instruction: videoVoInstruction,
              word_count_formula: "12 words per 5 seconds",
              target_word_count: spec.targetWords,
              actual_word_count: actualWords,
              dialogue_script: scene.dialogue
            },
            prompt_summary_ms: scenePromptText
          };

          scenesResult.push({
            ...scene,
            sceneNumber: spec.chunkIndex,
            timeRange: spec.timeRange,
            durationText: `${spec.duration} SAAT`,
            wordCount: actualWords,
            targetWords: spec.targetWords,
            id: `scene-${spec.chunkIndex}-${Date.now()}`,
            url,
            aiPrompt: scenePromptText,
            aiPromptJson: JSON.stringify(sceneJsonObj, null, 2),
            status: url ? 'success' : 'failed',
            error: errorMsg,
            retryPayload: { refImgs: productImagesData, prompt: scenePrompt, aspectRatio, modelBase64, modelMimeType }
          });
        }
        clearInterval(progressInterval);
        setProgress(100);
        setStatusText("Selesai!");
        setGeneratedImages(scenesResult);
        generateAutoCaption();
      }
    } catch (error) {
      if (progressInterval) clearInterval(progressInterval);
      setStatusText(`Ralat: ${error.message}`);
      showToast(`Ralat sistem: ${error.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const currentRatioClass = ASPECT_RATIOS.find((r) => r.id === aspectRatio)?.class || 'aspect-square';
  const genderMode = gender === 'no_model' ? 'none' : gender.startsWith('couple') ? 'couple' : 'single';

  return (
    <div className="min-h-screen bg-slate-50/60 font-sans text-slate-900">
      <Toast message={toastMessage} onClose={() => setToastMessage("")} />

      {/* Header */}
      <header className="bg-white border-b border-pink-100 sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-center relative">
          <div className="absolute left-4 sm:left-6 lg:left-8 hidden sm:flex items-center gap-2">
            <div className="bg-gradient-to-tr from-pink-500 to-rose-500 p-2.5 rounded-xl shadow-lg shadow-pink-200 transform hover:scale-105 transition-transform">
              <LayoutDashboard className="text-white w-6 h-6" />
            </div>
          </div>
          <div className="flex flex-col items-center justify-center text-center w-full px-2 z-10">
            <h1 className="text-[18px] sm:text-2xl md:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-600 leading-tight tracking-tight drop-shadow-sm truncate max-w-full">
              Boardy Storyboard by Ai Academy
            </h1>
            <p className="text-[10px] sm:text-xs font-semibold text-slate-500 mt-0.5 truncate max-w-full">
              Formula Tepat: 5 Saat = 12 Patah Perkataan • {activeImageModelLabel}
            </p>
          </div>
        </div>

        {/* Bar Navigasi Tab */}
        <div className="border-t border-pink-100 bg-pink-500">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex space-x-2 sm:space-x-5 overflow-x-auto no-scrollbar justify-start sm:justify-center">
              <button
                onClick={() => setActiveTab('storyboard_grid')}
                className={`py-3 px-3 border-b-2 font-bold text-xs sm:text-sm transition-colors whitespace-nowrap flex items-center gap-2 ${
                  activeTab === 'storyboard_grid'
                    ? 'border-white text-white bg-pink-600/60'
                    : 'border-transparent text-pink-100 hover:text-white hover:border-pink-200'
                }`}
              >
                <LayoutDashboard size={16} />
                <span className="sm:hidden">Storyboard</span>
                <span className="hidden sm:inline">Storyboard Grid (1 Gambar)</span>
              </button>
              <button
                onClick={() => setActiveTab('drama_content_ai')}
                className={`py-3 px-3 border-b-2 font-bold text-xs sm:text-sm transition-colors whitespace-nowrap flex items-center gap-2 ${
                  activeTab === 'drama_content_ai'
                    ? 'border-white text-white bg-rose-700/70'
                    : 'border-transparent text-pink-100 hover:text-white hover:border-pink-200'
                }`}
              >
                <Video size={16} />
                <span>Drama/Content AI</span>
              </button>
              <button
                onClick={() => setActiveTab('video_scene')}
                className={`py-3 px-3 border-b-2 font-bold text-xs sm:text-sm transition-colors whitespace-nowrap flex items-center gap-2 ${
                  activeTab === 'video_scene'
                    ? 'border-white text-white bg-pink-600/60'
                    : 'border-transparent text-pink-100 hover:text-white hover:border-pink-200'
                }`}
              >
                <Film size={16} />
                <span>AI Scene</span>
              </button>
              <button
                onClick={() => setActiveTab('reference_sheet')}
                className={`py-3 px-3 border-b-2 font-bold text-xs sm:text-sm transition-colors whitespace-nowrap flex items-center gap-2 ${
                  activeTab === 'reference_sheet'
                    ? 'border-white text-white bg-pink-600/60'
                    : 'border-transparent text-pink-100 hover:text-white hover:border-pink-200'
                }`}
              >
                <Layers size={16} />
                <span className="sm:hidden">AI Sheet</span>
                <span className="hidden sm:inline">Product / Character Sheet</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Webview Warning */}
      {showWebviewWarning && (
        <div className="bg-red-500 text-white px-4 py-3 text-sm flex items-start justify-between shadow-md z-30 relative">
          <div className="flex gap-3 items-center max-w-7xl mx-auto w-full">
            <AlertCircle size={24} className="shrink-0" />
            <p className="leading-tight">
              <strong>Amaran Pelayar:</strong> Buka di <strong>&quot;Chrome / Safari&quot;</strong> untuk fungsi muat turun penuh (Tekan 3 titik di atas).
            </p>
            <button
              onClick={() => setShowWebviewWarning(false)}
              className="shrink-0 bg-red-600 p-2 rounded-full hover:bg-red-700 transition ml-auto"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Left Column (Inputs) */}
          <div className="lg:col-span-4 space-y-6">
            {activeTab === 'drama_content_ai' ? (
              <>
                {/* Card 1: Karakter Drama / Content AI */}
                <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold flex items-center gap-2 text-slate-800">
                      <Users size={20} className="text-rose-600" /> Wajah Karakter Drama
                    </h2>
                    <span className="text-[10px] font-bold bg-rose-50 text-rose-700 px-2 py-0.5 rounded-full border border-rose-200">
                      Maks 2 Wajah
                    </span>
                  </div>

                  {/* Butang Togol Mode AI Karakter */}
                  <div className="p-3.5 rounded-xl bg-gradient-to-r from-indigo-50 to-rose-50 border border-indigo-200 mb-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Wand2 size={18} className="text-indigo-600 shrink-0" />
                        <div>
                          <div className="text-sm font-extrabold text-slate-800">Mode AI Karakter</div>
                          <div className="text-[11px] text-slate-600 leading-snug">
                            ON untuk biar AI cipta &amp; kunci wajah watak sendiri secara automatik.
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDramaAiCharacterMode(!dramaAiCharacterMode)}
                        className={`w-12 h-6 rounded-full transition-colors flex items-center px-0.5 shrink-0 ${
                          dramaAiCharacterMode ? 'bg-indigo-600' : 'bg-slate-300'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
                            dramaAiCharacterMode ? 'translate-x-6' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {dramaAiCharacterMode ? (
                    <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-100 space-y-2 animate-in fade-in">
                      <div className="flex items-center gap-2 text-xs font-bold text-indigo-800">
                        <Sparkles size={14} className="text-indigo-600" /> AI Akan Cipta Watak Konsisten Secara Automatik
                      </div>
                      <textarea
                        rows={2}
                        value={dramaAiCharacterDesc}
                        onChange={(e) => setDramaAiCharacterDesc(e.target.value)}
                        placeholder="(Pilihan) Ciri watak diingini: cth. Suami Melayu umur 30-an berbaju kemeja biru & isteri bertudung bawal pastel..."
                        className="w-full border-indigo-200 rounded-lg p-2.5 bg-white border text-xs resize-none focus:ring-2 focus:ring-indigo-300 outline-none"
                      />
                    </div>
                  ) : (
                    <div className="space-y-4 animate-in fade-in">
                      {/* Wajah Karakter 1 */}
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-slate-700">Wajah Karakter 1 (Utama)</span>
                          {dramaCharImage1 && (
                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                              Dimuat Naik
                            </span>
                          )}
                        </div>
                        <UploadBox
                          image={dramaCharImage1}
                          type="model"
                          onUpload={(e) => handleDramaCharUpload(e, 1)}
                          onRemove={() => setDramaCharImage1(null)}
                          icon={User}
                        />
                        <input
                          type="text"
                          value={dramaCharName1}
                          onChange={(e) => setDramaCharName1(e.target.value)}
                          placeholder="Nama / Peranan Karakter 1 (cth: Aiman - Suami)"
                          className="w-full mt-2 border-slate-300 rounded-lg p-2 bg-white border text-xs"
                        />
                      </div>

                      {/* Wajah Karakter 2 */}
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-slate-700">Wajah Karakter 2 (Pilihan)</span>
                          {dramaCharImage2 && (
                            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                              Dimuat Naik
                            </span>
                          )}
                        </div>
                        <UploadBox
                          image={dramaCharImage2}
                          type="model"
                          onUpload={(e) => handleDramaCharUpload(e, 2)}
                          onRemove={() => setDramaCharImage2(null)}
                          icon={User}
                        />
                        <input
                          type="text"
                          value={dramaCharName2}
                          onChange={(e) => setDramaCharName2(e.target.value)}
                          placeholder="Nama / Peranan Karakter 2 (cth: Aisyah - Isteri)"
                          className="w-full mt-2 border-slate-300 rounded-lg p-2 bg-white border text-xs"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Card 2: Tetapan Drama / Content AI */}
                <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200">
                  <h2 className="text-lg font-bold mb-5 flex items-center gap-2 text-slate-800">
                    <Video size={20} className="text-rose-600" /> Tetapan Drama/Content AI
                  </h2>

                  {/* Tajuk Drama/Content */}
                  <div className="mb-4">
                    <label className="text-sm font-bold text-slate-800 block mb-1.5">
                      Tajuk Drama / Content <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={dramaTitle}
                      onChange={(e) => setDramaTitle(e.target.value)}
                      placeholder="Contoh: Rahsia Bekal Suami Setiap Pagi"
                      className="w-full border-slate-300 rounded-lg shadow-sm p-2.5 bg-slate-50 border text-sm font-medium focus:bg-white focus:ring-2 focus:ring-rose-300 outline-none"
                    />
                  </div>

                  {/* Jalan Cerita Ringkas */}
                  <div className="mb-5">
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="text-sm font-bold text-slate-800">
                        Jalan Cerita Ringkas <span className="text-rose-500">*</span>
                      </label>
                      <button
                        type="button"
                        onClick={handleGenerateDramaIdea}
                        disabled={isGeneratingDramaIdea}
                        className="text-[11px] bg-rose-100 text-rose-700 px-2.5 py-1 rounded-full font-bold flex items-center gap-1 hover:bg-rose-200 transition-colors disabled:opacity-50"
                      >
                        {isGeneratingDramaIdea ? <Loader2 size={11} className="animate-spin" /> : <Sparkles size={11} />} Jana Idea Cerita
                      </button>
                    </div>
                    <textarea
                      rows={4}
                      value={dramaStoryline}
                      onChange={(e) => setDramaStoryline(e.target.value)}
                      placeholder="Tulis jalan cerita ringkas drama/content anda (permulaan, konflik, dan pengakhiran/plot twist)..."
                      className="w-full border-slate-300 rounded-lg shadow-sm p-2.5 bg-slate-50 border text-sm resize-none focus:bg-white focus:ring-2 focus:ring-rose-300 outline-none"
                    />
                  </div>

                  {/* Pilihan Durasi & Panel (30s, 45s, 60s, 75s, 90s — Panel 3s) */}
                  <div className="mb-5 p-4 rounded-xl bg-gradient-to-br from-rose-50 via-pink-50/70 to-white border border-rose-200 space-y-3">
                    <div>
                      <label className="text-sm font-bold text-slate-800 flex items-center gap-2 mb-2">
                        <Clock size={16} className="text-rose-600" /> Durasi &amp; Panel (Setiap Panel = 3 Saat)
                      </label>
                      <select
                        value={dramaDurationId}
                        onChange={(e) => {
                          setDramaDurationId(e.target.value);
                          if (parseInt(e.target.value, 10) >= 60) setDramaLayoutMode('by_15s');
                        }}
                        className="w-full border-rose-300 rounded-lg shadow-sm p-2.5 bg-white border text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-rose-400 outline-none"
                      >
                        {DRAMA_DURATIONS.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="bg-white/95 rounded-lg p-3 border border-rose-100 text-xs space-y-1.5">
                      <div className="flex items-center justify-between text-slate-700">
                        <span className="font-semibold">Tempoh Panel:</span>
                        <span className="font-bold text-rose-700">
                          {currentDramaDurationConfig.panels} Panel × 3 Saat = {currentDramaDurationConfig.duration}s
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-slate-700">
                        <span className="font-semibold">Prompt Ayat Modular:</span>
                        <span className="font-bold text-indigo-700">
                          {currentDramaDurationConfig.segments} Segmen (Setiap 15 Saat)
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-slate-700">
                        <span className="font-semibold">Dialog Loghat Melayu:</span>
                        <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          36 Perkataan / 15s (Total {currentDramaDurationConfig.totalWords}w)
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Mod Susunan Gambar Storyboard */}
                  <div className="mb-5">
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Susunan Gambar Storyboard</label>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setDramaLayoutMode('by_15s')}
                        className={`p-2.5 rounded-xl border text-left transition-all ${
                          dramaLayoutMode === 'by_15s'
                            ? 'bg-rose-600 text-white border-rose-600 shadow-md'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-rose-300'
                        }`}
                      >
                        <div className="text-xs font-extrabold">Ikut Segmen 15s</div>
                        <div className={`text-[10px] mt-0.5 ${dramaLayoutMode === 'by_15s' ? 'text-rose-100' : 'text-slate-500'}`}>
                          5 Panel / Gambar (Paling Jelas)
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDramaLayoutMode('single_collage')}
                        className={`p-2.5 rounded-xl border text-left transition-all ${
                          dramaLayoutMode === 'single_collage'
                            ? 'bg-rose-600 text-white border-rose-600 shadow-md'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-rose-300'
                        }`}
                      >
                        <div className="text-xs font-extrabold">1 Gambar Penuh</div>
                        <div className={`text-[10px] mt-0.5 ${dramaLayoutMode === 'single_collage' ? 'text-rose-100' : 'text-slate-500'}`}>
                          Semua {currentDramaDurationConfig.panels} Panel 1 Kolaj
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Gaya Visual Drama */}
                  <div className="mb-4">
                    <label className="text-sm font-semibold text-slate-700 block mb-1.5">Gaya Visual Drama / Content</label>
                    <select
                      value={dramaVisualStyle}
                      onChange={(e) => setDramaVisualStyle(e.target.value)}
                      className="w-full border-slate-300 rounded-lg shadow-sm p-2.5 bg-slate-50 border text-sm"
                    >
                      {DRAMA_VISUAL_STYLES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Loghat Melayu Natural */}
                  <div className="mb-4">
                    <label className="text-sm font-semibold text-slate-700 block mb-1.5">Loghat Melayu Natural (Dialog)</label>
                    <select
                      value={dramaDialect}
                      onChange={(e) => setDramaDialect(e.target.value)}
                      className="w-full border-slate-300 rounded-lg shadow-sm p-2.5 bg-slate-50 border text-sm"
                    >
                      {DRAMA_DIALECTS.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Saiz Skrin & Latar Belakang */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1.5">Saiz Skrin</label>
                      <select
                        value={aspectRatio}
                        onChange={(e) => setAspectRatio(e.target.value)}
                        className="w-full border-slate-300 rounded-lg shadow-sm p-2 bg-slate-50 border text-xs"
                      >
                        {ASPECT_RATIOS.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.id}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1.5">Latar Belakang</label>
                      <select
                        value={backgroundMood}
                        onChange={(e) => setBackgroundMood(e.target.value)}
                        className="w-full border-slate-300 rounded-lg shadow-sm p-2 bg-slate-50 border text-xs"
                      >
                        {BACKGROUND_OPTIONS.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Latar Belakang Manual (Pilihan) */}
                  <div className="mb-5">
                    <label className="text-xs font-semibold text-slate-700 block mb-1.5">
                      Latar Belakang Manual (Pilihan)
                    </label>
                    <textarea
                      rows={2}
                      value={customBackground}
                      onChange={(e) => setCustomBackground(e.target.value)}
                      placeholder="Masukkan info latar belakang manual untuk gambar storyboard & prompt (cth: Kafe kayu klasik tepi tingkap waktu petang hujan renyai...)"
                      className="w-full border-slate-300 rounded-lg shadow-sm p-2.5 bg-slate-50 border text-xs resize-none focus:bg-white focus:ring-2 focus:ring-rose-300 outline-none"
                    />
                  </div>

                  {/* Togol Teks Dialog Dalam Gambar */}
                  <div className="flex justify-between items-center mb-6">
                    <label className="text-sm font-semibold text-slate-700">Teks Dialog Dalam Gambar</label>
                    <button
                      type="button"
                      onClick={() => setIncludeTextInImage(!includeTextInImage)}
                      className={`w-11 h-6 rounded-full transition-colors flex items-center px-0.5 ${
                        includeTextInImage ? 'bg-rose-600' : 'bg-gray-300'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
                          includeTextInImage ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Butang Jana Drama/Content AI */}
                  <button
                    onClick={handleGenerate}
                    disabled={
                      isGenerating ||
                      !dramaTitle.trim() ||
                      !dramaStoryline.trim() ||
                      (!dramaAiCharacterMode && !dramaCharImage1 && !dramaCharImage2)
                    }
                    className={`w-full py-4 rounded-xl font-bold text-base sm:text-lg flex items-center justify-center gap-2 shadow-xl transform transition-all active:scale-[0.98] ${
                      isGenerating ||
                      !dramaTitle.trim() ||
                      !dramaStoryline.trim() ||
                      (!dramaAiCharacterMode && !dramaCharImage1 && !dramaCharImage2)
                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                        : 'bg-gradient-to-r from-rose-600 via-pink-600 to-indigo-600 text-white hover:brightness-110'
                    }`}
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="animate-spin" /> Sedang Menjana...
                      </>
                    ) : (
                      <>
                        <Sparkles className="fill-white" /> Jana Drama/Content ({currentDramaDurationConfig.duration}s)
                      </>
                    )}
                  </button>
                </div>
              </>
            ) : (
              <>
            {/* Image Uploads Card */}
            <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold flex items-center gap-2 text-slate-800">
                  <Upload size={20} className="text-pink-500" /> Input Imej
                </h2>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">1. Gambar Produk (Wajib)</label>
                {productImages.length > 0 ? (
                  <UploadBox
                    image={productImages[0]}
                    type="product"
                    onUpload={(e) => handleProductUpload(e, 0)}
                    onRemove={() => removeProductImage(0)}
                    icon={Upload}
                    isMain={true}
                  />
                ) : (
                  <UploadBox
                    image={null}
                    type="product"
                    onUpload={(e) => handleProductUpload(e)}
                    onRemove={() => {}}
                    icon={Upload}
                  />
                )}
                <div className="mt-2">
                  <p className="text-xs text-slate-500 mb-2">Gambar Tambahan (Pilihan - Max 4)</p>
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {productImages.slice(1).map((img, idx) => (
                      <UploadBox
                        key={idx + 1}
                        image={img}
                        type="product"
                        compact={true}
                        onUpload={(e) => handleProductUpload(e, idx + 1)}
                        onRemove={() => removeProductImage(idx + 1)}
                        icon={Upload}
                      />
                    ))}
                    {productImages.length > 0 && productImages.length < 4 && (
                      <UploadBox
                        image={null}
                        type="product"
                        compact={true}
                        onUpload={(e) => handleProductUpload(e)}
                        onRemove={() => {}}
                        icon={Plus}
                      />
                    )}
                  </div>
                </div>
              </div>

              {!(activeTab === 'reference_sheet' && sheetType === 'product') && (
                <>
                  <div className="border-t border-slate-100 my-4"></div>
                  <div className="mb-2">
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-sm font-medium text-gray-700">2. Gambar Model (Pilihan)</label>
                      <button
                        onClick={() => setUseModel(!useModel)}
                        className={`w-11 h-6 rounded-full transition-colors flex items-center px-0.5 ${
                          useModel ? 'bg-pink-600' : 'bg-gray-300'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
                            useModel ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                    {useModel && (
                      <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                        <UploadBox
                          image={modelImage}
                          type="model"
                          onUpload={handleModelUpload}
                          onRemove={removeModelImage}
                          icon={User}
                        />
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Settings Card */}
            <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-lg font-bold mb-5 flex items-center gap-2 text-slate-800">
                {activeTab === 'storyboard_grid' && (
                  <>
                    <LayoutDashboard size={20} className="text-pink-500" /> Tetapan Storyboard
                  </>
                )}
                {activeTab === 'video_scene' && (
                  <>
                    <Film size={20} className="text-purple-600" /> Tetapan AI Scene
                  </>
                )}
                {activeTab === 'reference_sheet' && (
                  <>
                    <Layers size={20} className="text-amber-500" /> Tetapan Reference Sheet
                  </>
                )}
              </h2>

              {/* Durasi Video, Panel & Pecahan Prompt 10s/15s (Untuk Storyboard Grid & AI Scene) */}
              {activeTab !== 'reference_sheet' && (
                <div className="mb-6 p-4 rounded-xl bg-gradient-to-br from-pink-50 via-rose-50/70 to-white border border-pink-200 space-y-4">
                  <div>
                    <label className="text-sm font-bold text-slate-800 flex items-center gap-2 mb-2">
                      <Clock size={16} className="text-pink-600" /> Durasi Video &amp; Panel
                    </label>
                    <select
                      value={selectedDurationId}
                      onChange={(e) => handleDurationChange(e.target.value)}
                      className="w-full border-pink-300 rounded-lg shadow-sm p-2.5 bg-white border text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-pink-400 outline-none"
                    >
                      {STORYBOARD_DURATIONS.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-bold text-slate-800 flex items-center gap-2 mb-2">
                      <Sliders size={16} className="text-pink-600" /> Pecahan Prompt Ayat Video
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {PROMPT_INTERVAL_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPromptIntervalSec(opt.id)}
                          className={`p-3 rounded-xl border text-left transition-all ${
                            promptIntervalSec === opt.id
                              ? 'bg-pink-600 text-white border-pink-600 shadow-md'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-pink-300 hover:bg-pink-50/50'
                          }`}
                        >
                          <div className="text-xs font-extrabold">{opt.label}</div>
                          <div
                            className={`text-[11px] mt-0.5 ${
                              promptIntervalSec === opt.id ? 'text-pink-100' : 'text-slate-500'
                            }`}
                          >
                            {opt.desc}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Ringkasan Formula & Jadual Prompt */}
                  <div className="bg-white/90 rounded-lg p-3 border border-pink-100 text-xs space-y-1.5">
                    <div className="flex items-center justify-between text-slate-700">
                      <span className="font-semibold">Formula Dialog Tetap:</span>
                      <span className="font-bold text-pink-700 bg-pink-50 px-2 py-0.5 rounded-full border border-pink-200">
                        5 Saat = 12 Perkataan
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600">
                      <span>Jumlah Panel &amp; Masa:</span>
                      <span className="font-bold text-slate-800">
                        {currentDurationConfig.panels} Panel × {currentDurationConfig.panelSec}s = {currentDurationConfig.duration}s
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600">
                      <span>Sasaran Dialog Penuh:</span>
                      <span className="font-bold text-emerald-700">{totalTargetWords} Patah Perkataan</span>
                    </div>
                    <div className="pt-1 border-t border-slate-100 text-[11px] text-slate-500">
                      <span className="font-semibold text-slate-700">
                        {previewChunks.length} Prompt Terhasil (Setiap {promptIntervalSec}s):
                      </span>{' '}
                      {previewChunks.map((c) => `${c.timeRange} (${c.targetWords}w)`).join(' • ')}
                    </div>
                  </div>
                </div>
              )}

              {/* Aspect Ratio */}
              <div className="mb-5">
                <label className="text-sm font-semibold text-slate-700 block mb-2">Saiz Skrin (Aspect Ratio)</label>
                <select
                  value={aspectRatio}
                  onChange={(e) => setAspectRatio(e.target.value)}
                  className="w-full border-slate-300 rounded-lg shadow-sm p-2.5 bg-slate-50 border hover:border-pink-300 transition-colors text-sm"
                >
                  {ASPECT_RATIOS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category */}
              <div className="mb-5">
                <label className="text-sm font-semibold text-slate-700 block mb-2">Kategori Produk</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full border-slate-300 rounded-lg shadow-sm p-2.5 bg-slate-50 border hover:border-pink-300 transition-colors text-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Model Presence */}
              {!(activeTab === 'reference_sheet' && sheetType === 'product') && (
                <div className="mb-5">
                  <label className="text-sm font-semibold text-slate-700 block mb-2">Kehadiran Model AI</label>
                  {useModel && modelImage ? (
                    <div className="p-3 bg-pink-50 border border-pink-100 rounded-lg flex items-start gap-3">
                      <div className="bg-pink-100 p-1.5 rounded-full">
                        <CheckCircle2 size={16} className="text-pink-600" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-pink-900">Model Custom Aktif</p>
                        <p className="text-xs text-pink-700">Rupa model rujukan akan dikunci sepanjang panel.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex bg-slate-100 p-1 rounded-lg mb-2">
                        <button
                          onClick={() => setGender('female')}
                          className={`flex-1 py-2 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-1 ${
                            genderMode === 'single'
                              ? 'bg-white text-pink-600 shadow-sm border border-slate-200'
                              : 'text-slate-500 hover:text-slate-700'
                          }`}
                        >
                          <User size={12} /> Individu
                        </button>
                        <button
                          onClick={() => setGender('couple_mf')}
                          className={`flex-1 py-2 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-1 ${
                            genderMode === 'couple'
                              ? 'bg-white text-pink-600 shadow-sm border border-slate-200'
                              : 'text-slate-500 hover:text-slate-700'
                          }`}
                        >
                          <Users size={12} /> Pasangan
                        </button>
                        <button
                          onClick={() => setGender('no_model')}
                          className={`flex-1 py-2 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-1 ${
                            genderMode === 'none'
                              ? 'bg-white text-pink-600 shadow-sm border border-slate-200'
                              : 'text-slate-500 hover:text-slate-700'
                          }`}
                        >
                          <Box size={12} /> Tiada
                        </button>
                      </div>

                      {genderMode === 'single' && (
                        <div className="grid grid-cols-3 gap-2">
                          {GENDERS.filter((g) => !g.id.startsWith('couple') && g.id !== 'no_model').map((g) => (
                            <button
                              key={g.id}
                              onClick={() => setGender(g.id)}
                              className={`text-xs py-2 px-1 rounded-md border font-medium transition-all ${
                                gender === g.id
                                  ? 'bg-pink-600 text-white border-pink-600 shadow-md'
                                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              {g.label}
                            </button>
                          ))}
                        </div>
                      )}

                      {genderMode === 'couple' && (
                        <div className="grid grid-cols-1 gap-2">
                          {GENDERS.filter((g) => g.id.startsWith('couple')).map((g) => (
                            <button
                              key={g.id}
                              onClick={() => setGender(g.id)}
                              className={`text-xs py-2 px-2 rounded-md border font-medium transition-all ${
                                gender === g.id
                                  ? 'bg-pink-600 text-white border-pink-600 shadow-md'
                                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              {g.label}
                            </button>
                          ))}
                        </div>
                      )}

                      {(gender === 'female' || gender === 'couple_mf' || gender === 'couple_teacher_student') && (
                        <div className="mt-2 p-2.5 bg-pink-50 rounded-lg border border-pink-100">
                          <div className="flex items-center gap-2 mb-2">
                            <input
                              type="checkbox"
                              id="hijab-toggle"
                              checked={isHijab}
                              onChange={(e) => {
                                setIsHijab(e.target.checked);
                                if (!e.target.checked) setIsHijabLabuh(false);
                              }}
                              className="w-4 h-4 text-pink-600 rounded"
                            />
                            <label htmlFor="hijab-toggle" className="text-xs font-bold text-pink-800 cursor-pointer">
                              Model Bertudung
                            </label>
                          </div>
                          {isHijab && (
                            <div className="flex items-center gap-2 ml-6">
                              <input
                                type="checkbox"
                                id="hijab-labuh-toggle"
                                checked={isHijabLabuh}
                                onChange={(e) => setIsHijabLabuh(e.target.checked)}
                                className="w-4 h-4 text-pink-600 rounded"
                              />
                              <label htmlFor="hijab-labuh-toggle" className="text-[11px] font-medium text-pink-700 cursor-pointer">
                                Tudung Labuh
                              </label>
                            </div>
                          )}
                        </div>
                      )}

                      {gender !== 'no_model' && (
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[11px] font-medium text-slate-500 mb-1 block">Etnik</label>
                            <select
                              value={ethnicity}
                              onChange={(e) => setEthnicity(e.target.value)}
                              className="w-full border-slate-300 rounded shadow-sm p-1.5 bg-slate-50 text-xs border"
                            >
                              <option value="">Auto</option>
                              {ETHNICITIES.map((e) => (
                                <option key={e.id} value={e.id}>
                                  {e.label}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="text-[11px] font-medium text-slate-500 mb-1 block">Umur</label>
                            <select
                              value={ageRange}
                              onChange={(e) => setAgeRange(e.target.value)}
                              className="w-full border-slate-300 rounded shadow-sm p-1.5 bg-slate-50 text-xs border"
                            >
                              {AGE_RANGES.map((a) => (
                                <option key={a.id} value={a.id}>
                                  {a.label}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Tab-Specific Settings */}
              {activeTab === 'storyboard_grid' && (
                <>
                  <div className="mb-5">
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Gaya Video</label>
                    <select
                      value={storyboardGridStyle}
                      onChange={(e) => setStoryboardGridStyle(e.target.value)}
                      className="w-full border-slate-300 rounded-lg shadow-sm p-2.5 bg-slate-50 border hover:border-pink-300 transition-colors text-sm"
                    >
                      {STORYBOARD_GRID_STYLES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-5">
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Latar Belakang (Background Mood)</label>
                    <select
                      value={backgroundMood}
                      onChange={(e) => setBackgroundMood(e.target.value)}
                      className="w-full border-slate-300 rounded-lg shadow-sm p-2.5 bg-slate-50 border hover:border-pink-300 transition-colors text-sm"
                    >
                      {BACKGROUND_OPTIONS.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-5">
                    <label className="text-sm font-semibold text-slate-700 block mb-2">
                      Latar Belakang Manual (Pilihan)
                    </label>
                    <textarea
                      rows={2}
                      value={customBackground}
                      onChange={(e) => setCustomBackground(e.target.value)}
                      placeholder="Masukkan info latar belakang manual untuk gambar storyboard & prompt (cth: Atas meja kayu klasik di beranda kampung, cahaya pagi hangat...)"
                      className="w-full border-slate-300 rounded-lg shadow-sm p-2.5 bg-slate-50 border hover:border-pink-300 focus:bg-white focus:ring-2 focus:ring-pink-300 outline-none transition-colors text-sm resize-none"
                    />
                  </div>
                  <div className="mb-5">
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Tema Video</label>
                    <select
                      value={storyboardTheme}
                      onChange={(e) => setStoryboardTheme(e.target.value)}
                      className="w-full border-slate-300 rounded-lg shadow-sm p-2.5 bg-slate-50 border hover:border-pink-300 transition-colors text-sm"
                    >
                      {STORYBOARD_THEMES.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              {activeTab === 'video_scene' && (
                <>
                  <div className="mb-5">
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Tema Jalan Cerita</label>
                    <select
                      value={videoSceneTheme}
                      onChange={(e) => setVideoSceneTheme(e.target.value)}
                      className="w-full border-purple-200 rounded-lg shadow-sm p-2.5 bg-purple-50 text-purple-900 border font-medium transition-colors text-sm"
                    >
                      {VIDEO_SCENE_THEMES.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-5">
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Latar Belakang (Background Mood)</label>
                    <select
                      value={backgroundMood}
                      onChange={(e) => setBackgroundMood(e.target.value)}
                      className="w-full border-purple-200 rounded-lg shadow-sm p-2.5 bg-purple-50 text-purple-900 border font-medium transition-colors text-sm"
                    >
                      {BACKGROUND_OPTIONS.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-5">
                    <label className="text-sm font-semibold text-slate-700 block mb-2">
                      Latar Belakang Manual (Pilihan)
                    </label>
                    <textarea
                      rows={2}
                      value={customBackground}
                      onChange={(e) => setCustomBackground(e.target.value)}
                      placeholder="Masukkan info latar belakang manual untuk gambar scene & prompt (cth: Dalam kafe minimalis berlampu neon lembut waktu malam...)"
                      className="w-full border-purple-200 rounded-lg shadow-sm p-2.5 bg-purple-50/50 border focus:bg-white focus:ring-2 focus:ring-purple-300 outline-none transition-colors text-sm resize-none"
                    />
                  </div>
                </>
              )}

              {activeTab === 'reference_sheet' && (
                <>
                  <div className="mb-5">
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Jenis Sheet</label>
                    <select
                      value={sheetType}
                      onChange={(e) => setSheetType(e.target.value)}
                      className="w-full border-amber-200 rounded-lg shadow-sm p-2.5 bg-amber-50 text-amber-900 border font-medium transition-colors text-sm"
                    >
                      {SHEET_TYPES.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-5">
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Gaya Lukisan</label>
                    <select
                      value={sheetStyle}
                      onChange={(e) => setSheetStyle(e.target.value)}
                      className="w-full border-amber-200 rounded-lg shadow-sm p-2.5 bg-amber-50 text-amber-900 border font-medium transition-colors text-sm"
                    >
                      {SHEET_STYLES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              {/* Hook & Language */}
              {activeTab !== 'reference_sheet' && (
                <>
                  <div className="mb-5">
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Gaya Hook (3 Saat Pertama)</label>
                    <select
                      value={hookStyle}
                      onChange={(e) => setHookStyle(e.target.value)}
                      className="w-full border-slate-300 rounded-lg shadow-sm p-2.5 bg-slate-50 border hover:border-pink-300 transition-colors text-sm"
                    >
                      {HOOK_STYLES.map((h) => (
                        <option key={h.id} value={h.id}>
                          {h.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-5">
                    <label className="text-sm font-semibold text-slate-700 block mb-2">Gaya Bahasa / Loghat Dialog</label>
                    <select
                      value={storyboardGridLanguage}
                      onChange={(e) => setStoryboardGridLanguage(e.target.value)}
                      className="w-full border-slate-300 rounded-lg shadow-sm p-2.5 bg-slate-50 border hover:border-pink-300 transition-colors text-sm"
                    >
                      {STORYBOARD_LANGUAGES.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              {/* Additional Product Details */}
              <div className="mb-5">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                    <AlignLeft size={14} /> Detail Produk Tambahan
                  </label>
                  <button
                    onClick={handleAutoDetails}
                    disabled={isAnalyzingDetails || productImages.length === 0}
                    className="text-[11px] bg-pink-100 text-pink-700 px-2.5 py-1 rounded-full font-bold flex items-center gap-1 hover:bg-pink-200 transition-colors disabled:opacity-50"
                  >
                    {isAnalyzingDetails ? <Loader2 size={11} className="animate-spin" /> : <Sparkles size={11} />} Auto Fill
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={productDetails}
                  onChange={(e) => setProductDetails(e.target.value)}
                  placeholder="Contoh: Fokus pada logo, tekstur lembut, wangi tahan lama..."
                  className="w-full border-slate-300 rounded-lg shadow-sm p-2.5 bg-slate-50 border text-sm resize-none"
                />
              </div>

              {/* CTA */}
              {activeTab !== 'reference_sheet' && (
                <div className="mb-5">
                  <label className="text-sm font-semibold text-slate-700 flex items-center gap-2 mb-2">
                    <Megaphone size={14} /> Call-To-Action (CTA)
                  </label>
                  <select
                    value={ctaText}
                    onChange={(e) => setCtaText(e.target.value)}
                    className="w-full border-slate-300 rounded-lg shadow-sm p-2.5 bg-slate-50 border text-sm"
                  >
                    {CTA_OPTIONS.map((c) => (
                      <option key={c.label} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Text In Image & Custom Script */}
              {activeTab === 'storyboard_grid' && (
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                      Teks Dialog Dalam Gambar
                    </label>
                    <button
                      onClick={() => setIncludeTextInImage(!includeTextInImage)}
                      className={`w-11 h-6 rounded-full transition-colors flex items-center px-0.5 ${
                        includeTextInImage ? 'bg-pink-600' : 'bg-gray-300'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
                          includeTextInImage ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="mt-4">
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                        <MessageCircle size={14} /> Skrip Khas (Pilihan)
                      </label>
                      <button
                        onClick={handleGenerateScriptIdea}
                        disabled={isGeneratingScriptIdea}
                        className="text-[11px] bg-pink-100 text-pink-700 px-2.5 py-1 rounded-full font-bold flex items-center gap-1 hover:bg-pink-200 transition-colors disabled:opacity-50"
                      >
                        {isGeneratingScriptIdea ? <Loader2 size={11} className="animate-spin" /> : <Sparkles size={11} />} Jana Idea Skrip ({totalTargetWords}w)
                      </button>
                    </div>
                    <textarea
                      rows={3}
                      value={videoScript}
                      onChange={(e) => setVideoScript(e.target.value)}
                      placeholder={`Tulis dialog/VO anda (${totalTargetWords} patah perkataan) atau biarkan kosong untuk AI jana automatik mengikut formula 5s = 12 perkataan...`}
                      className="w-full border-slate-300 rounded-lg shadow-sm p-2.5 bg-slate-50 border text-sm resize-none"
                    />
                    <div className="flex justify-between items-center mt-1.5 text-[11px]">
                      <span className="text-slate-500">Formula: 5 saat = 12 patah perkataan</span>
                      <span
                        className={`font-bold px-2 py-0.5 rounded-full ${
                          currentCustomScriptWords === 0
                            ? 'bg-slate-100 text-slate-500'
                            : currentCustomScriptWords === totalTargetWords
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {currentCustomScriptWords} / {totalTargetWords} perkataan
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Batch Size */}
              {activeTab !== 'video_scene' && (
                <div className="mb-5">
                  <label className="text-sm font-semibold text-slate-700 block mb-2">Output Gambar (Kuantiti)</label>
                  <div className="grid grid-cols-3 gap-3">
                    {BATCH_SIZES.map((b) => (
                      <button
                        key={b}
                        onClick={() => setBatchSize(b)}
                        className={`py-2.5 rounded-lg font-bold text-[15px] transition-all border ${
                          batchSize === b
                            ? 'border-pink-600 text-pink-700 bg-pink-50 shadow-sm'
                            : 'border-slate-200 text-slate-600 bg-white hover:bg-slate-50 hover:border-slate-300'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={isGenerating || productImages.length === 0}
                className={`w-full py-4 rounded-xl font-bold text-base sm:text-lg flex items-center justify-center gap-2 shadow-xl transform transition-all active:scale-[0.98] ${
                  isGenerating || productImages.length === 0
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                    : activeTab === 'video_scene'
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:brightness-110'
                    : activeTab === 'reference_sheet'
                    ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:brightness-110'
                    : 'bg-gradient-to-r from-pink-500 to-rose-600 text-white hover:brightness-110'
                }`}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="animate-spin" /> Sedang Menjana...
                  </>
                ) : (
                  <>
                    <Sparkles className="fill-white" /> Jana{' '}
                    {activeTab === 'storyboard_grid'
                      ? `Storyboard (${currentDurationConfig.duration}s)`
                      : activeTab === 'reference_sheet'
                      ? 'Reference Sheet'
                      : `AI Scene (${previewChunks.length} Scene)`}
                  </>
                )}
              </button>
            </div>
              </>
            )}
          </div>

          {/* Right Column (Outputs) */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 min-h-[82vh] p-5 sm:p-8 flex flex-col relative overflow-hidden">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-6 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                    {activeTab === 'storyboard_grid'
                      ? 'Hasil Storyboard Grid'
                      : activeTab === 'drama_content_ai'
                      ? 'Hasil Drama/Content AI'
                      : activeTab === 'reference_sheet'
                      ? 'Hasil Reference Sheet'
                      : 'Hasil AI Scene'}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 mt-1.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-0.5 rounded-full">
                      <Sparkles size={12} className="text-amber-600" /> {activeImageModelLabel}
                    </span>
                    {activeTab === 'drama_content_ai' ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 px-2.5 py-0.5 rounded-full">
                        Panel 3s • Prompt Modular Setiap 15s • 36 Perkataan Melayu Natural
                      </span>
                    ) : (
                      activeTab !== 'reference_sheet' && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold bg-pink-50 text-pink-700 border border-pink-200 px-2.5 py-0.5 rounded-full">
                          Prompt: Setiap {promptIntervalSec}s • Formula 5s = 12 Perkataan
                        </span>
                      )
                    )}
                  </div>
                </div>

                {activeTab === 'drama_content_ai' && dramaResult && !isGenerating && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => {
                        const allCombined = dramaResult.modularPrompts
                          .map((mp) => `=== SEGMEN ${mp.segmentNumber} (${mp.timeRange}) ===\n${promptFormat === 'json' ? mp.modularJson : mp.modularText}`)
                          .join('\n\n');
                        handleCopyText(allCombined, 'Semua Prompt Modular (15s) berjaya disalin!', 'drama-copy-all');
                      }}
                      className="flex items-center gap-2 bg-indigo-600 text-white text-xs sm:text-sm font-bold hover:bg-indigo-700 px-4 py-2 rounded-lg transition-colors shadow-md"
                    >
                      {copiedPromptId === 'drama-copy-all' ? (
                        <>
                          <CheckCircle2 size={16} /> Semua Disalin!
                        </>
                      ) : (
                        <>
                          <Copy size={16} /> Salin Semua Prompt ({dramaResult.segmentsCount})
                        </>
                      )}
                    </button>
                    {dramaResult.images.some((img) => img.status === 'success') && (
                      <button
                        onClick={handleDownloadAll}
                        disabled={isDownloadingAll}
                        className="flex items-center gap-2 text-rose-600 text-xs sm:text-sm font-bold hover:bg-rose-50 px-4 py-2 rounded-lg transition-colors border border-rose-200 disabled:opacity-50"
                      >
                        {isDownloadingAll ? (
                          <>
                            <Loader2 size={16} className="animate-spin" /> Memuat turun...
                          </>
                        ) : (
                          <>
                            <Download size={16} /> Muat Turun Semua Gambar
                          </>
                        )}
                      </button>
                    )}
                  </div>
                )}

                {activeTab !== 'drama_content_ai' && generatedImages.some((img) => img.status === 'success') && !isGenerating && (
                  <div className="flex flex-wrap gap-2">
                    {activeTab === 'video_scene' && (
                      <button
                        onClick={handleDownloadFullBoard}
                        className="flex items-center gap-2 bg-[#d4af37] text-white text-xs sm:text-sm font-bold hover:bg-[#b5952f] px-4 py-2 rounded-lg transition-colors shadow-md"
                      >
                        <Download size={16} /> Muat Turun 1 Gambar Penuh
                      </button>
                    )}
                    <button
                      onClick={handleDownloadAll}
                      disabled={isDownloadingAll}
                      className="flex items-center gap-2 text-pink-600 text-xs sm:text-sm font-bold hover:bg-pink-50 px-4 py-2 rounded-lg transition-colors border border-pink-200 disabled:opacity-50"
                    >
                      {isDownloadingAll ? (
                        <>
                          <Loader2 size={16} className="animate-spin" /> Memuat turun...
                        </>
                      ) : (
                        <>
                          <Download size={16} /> Muat Turun {activeTab === 'video_scene' ? 'Asing' : 'Semua'}
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              {/* Loading Overlay */}
              {isGenerating && (
                <div className="absolute inset-0 z-10 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center">
                  <div className="w-full max-w-md space-y-6 text-center p-8">
                    <div className="relative w-32 h-32 mx-auto mb-6">
                      <div className="absolute inset-0 bg-pink-500 rounded-2xl animate-ping opacity-20"></div>
                      <div className="relative bg-white p-2 rounded-2xl shadow-xl border-2 border-pink-100 h-full w-full flex items-center justify-center">
                        {activeTab === 'drama_content_ai' ? (
                          dramaCharImage1 ? (
                            <img src={dramaCharImage1} className="w-full h-full object-cover rounded-xl" alt="Processing Character" />
                          ) : (
                            <Video size={44} className="text-rose-500" />
                          )
                        ) : productImages[0] ? (
                          <img src={productImages[0]} className="w-full h-full object-contain" alt="Processing" />
                        ) : (
                          <LayoutDashboard size={44} className="text-pink-500" />
                        )}
                      </div>
                      <div className="absolute -bottom-3 -right-3 bg-white p-2 rounded-full shadow-lg border border-slate-100">
                        <Loader2 className="animate-spin text-pink-600" size={20} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-2 animate-pulse">{statusText}</h3>
                      <p className="text-slate-500 text-sm">
                        {activeTab === 'drama_content_ai'
                          ? 'Menyelaraskan dialog loghat Melayu natural (36 perkataan / 15s) dan menjana storyboard sinematik...'
                          : 'Memastikan skrip menepati 12 patah perkataan / 5 saat dan menjana kolaj visual konsisten...'}
                      </p>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-pink-500 to-rose-500 h-full rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Results Area: DRAMA / CONTENT AI */}
              {!isGenerating && activeTab === 'drama_content_ai' ? (
                dramaResult ? (
                  <div className="w-full flex-1 flex flex-col gap-6">
                    {/* Ringkasan Projek & Kunci Karakter */}
                    <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white rounded-2xl p-5 shadow-lg">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                        <div>
                          <span className="text-[10px] uppercase tracking-widest font-bold text-rose-300">
                            DRAMA / CONTENT AI STORYBOARD
                          </span>
                          <h3 className="text-xl sm:text-2xl font-extrabold mt-0.5">{dramaResult.title}</h3>
                          <p className="text-xs text-slate-300 mt-1">
                            {dramaResult.duration} Saat • {dramaResult.panelsCount} Panel (3s/Panel) • {dramaResult.segmentsCount} Prompt Modular (15s) • {dramaResult.dialectLabel}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-3 py-1 rounded-full">
                            Jumlah Dialog: {dramaResult.totalWords} / {dramaResult.targetTotalWords} Perkataan
                          </span>
                          <span className="text-[11px] text-slate-300">{dramaResult.characterMode}</span>
                        </div>
                      </div>

                      {dramaResult.characterBible.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-white/10">
                          {dramaResult.characterBible.map((char, idx) => (
                            <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="text-xs font-extrabold text-rose-200">{char.name}</span>
                                <span className="text-[10px] bg-white/15 px-2 py-0.5 rounded-full text-slate-200">{char.role}</span>
                              </div>
                              <p className="text-[11px] text-slate-200 leading-relaxed">{char.visualLockEn}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Paparan Gambar Storyboard + Prompt Ayat Modular (Setiap 15 Saat) */}
                    {dramaResult.layoutMode === 'by_15s' ? (
                      <div className="space-y-6">
                        {dramaResult.modularPrompts.map((mp, idx) => {
                          const segImg = dramaResult.images[idx];
                          const isPanelsOpen = !!expandedPanelsMap[`drama-seg-${mp.segmentNumber}`];
                          const activeText = promptFormat === 'json' ? mp.modularJson : mp.modularText;

                          return (
                            <div
                              key={mp.segmentNumber}
                              className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-200"
                            >
                              {/* Segment Header */}
                              <div className="bg-gradient-to-r from-rose-600 to-indigo-600 p-4 flex flex-wrap justify-between items-center gap-2 text-white">
                                <div>
                                  <h4 className="font-extrabold text-base sm:text-lg">
                                    Segmen {mp.segmentNumber} — {mp.timeRange} (15 Saat)
                                  </h4>
                                  <p className="text-[11px] text-rose-100 font-medium">
                                    {mp.panelRange} (3s/Panel) • Dialog: {mp.wordCount} / 36 patah perkataan
                                  </p>
                                </div>
                                {segImg?.status === 'success' && (
                                  <button
                                    onClick={() =>
                                      handleSingleDownload(
                                        segImg.url,
                                        `drama-segmen-${mp.segmentNumber}-${segImg.id}.png`,
                                        aspectRatio,
                                        segImg.id
                                      )
                                    }
                                    disabled={downloadingElementId === segImg.id}
                                    className="bg-white/20 text-white hover:bg-white/30 border border-white/30 px-3 py-1.5 rounded-lg font-semibold text-xs flex items-center gap-2 transition-colors disabled:opacity-50"
                                  >
                                    {downloadingElementId === segImg.id ? (
                                      <>
                                        <Loader2 size={14} className="animate-spin" /> Loading
                                      </>
                                    ) : (
                                      <>
                                        <Download size={14} /> Muat Turun Gambar
                                      </>
                                    )}
                                  </button>
                                )}
                              </div>

                              {/* Storyboard Image for this 15s Segment */}
                              <div className={`relative ${currentRatioClass} max-h-[540px] mx-auto bg-slate-100 w-full`}>
                                {segImg?.status === 'success' ? (
                                  <img
                                    src={segImg.url}
                                    alt={`Storyboard Segmen ${mp.segmentNumber}`}
                                    className="w-full h-full object-contain bg-slate-900"
                                  />
                                ) : (
                                  <div className="flex flex-col items-center justify-center h-full p-6 text-center gap-3 bg-rose-50/40">
                                    <AlertCircle size={28} className="text-rose-500" />
                                    <p className="text-red-600 text-xs sm:text-sm font-medium max-w-md">
                                      {segImg?.error || 'Gagal menjana imej segmen ini.'}
                                    </p>
                                    <div className="flex flex-wrap justify-center gap-2">
                                      {segImg?.retryPayload && (
                                        <button
                                          type="button"
                                          onClick={() => handleRetrySingleImage('drama_content_ai', segImg.id)}
                                          disabled={retryingImageId === segImg.id}
                                          className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm disabled:opacity-50"
                                        >
                                          {retryingImageId === segImg.id ? (
                                            <><Loader2 size={14} className="animate-spin" /> Menjana Semula...</>
                                          ) : (
                                            <><RefreshCw size={14} /> Cuba Jana Semula</>
                                          )}
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                )}
                              </div>

                              {/* Pecahan 5 Panel (3 Saat Setiap Panel) */}
                              <div className="border-t border-slate-200 bg-white">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedPanelsMap((prev) => ({
                                      ...prev,
                                      [`drama-seg-${mp.segmentNumber}`]: !prev[`drama-seg-${mp.segmentNumber}`]
                                    }))
                                  }
                                  className="w-full px-4 py-3 flex items-center justify-between text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                                >
                                  <span className="flex items-center gap-2">
                                    <FileText size={15} className="text-rose-600" />
                                    Lihat 5 Panel Segmen {mp.segmentNumber} (3 Saat/Panel • {mp.wordCount} Perkataan)
                                  </span>
                                  {isPanelsOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                </button>
                                {isPanelsOpen && (
                                  <div className="px-4 pb-4 space-y-2 bg-slate-50/70 pt-2 border-t border-slate-100">
                                    {mp.panels.map((panel) => (
                                      <div
                                        key={panel.panelNumber}
                                        className="bg-white p-3 rounded-lg border border-slate-200 text-xs space-y-1"
                                      >
                                        <div className="flex flex-wrap justify-between items-center gap-1">
                                          <span className="font-bold text-rose-700">
                                            Panel {panel.panelNumber.toString().padStart(2, '0')} ({panel.timeRange}) — {panel.actionTitle}
                                          </span>
                                          <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">
                                            {panel.speaker} • {panel.wordCount} perkataan
                                          </span>
                                        </div>
                                        <p className="text-slate-800 font-medium">"{panel.dialogue}"</p>
                                        <p className="text-[11px] text-slate-500">{panel.visualShot}</p>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>

                              {/* Prompt Ayat Modular (15 Saat) */}
                              <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-200 space-y-3">
                                <div className="flex flex-wrap justify-between items-center gap-2">
                                  <div>
                                    <h5 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
                                      <MessageSquareQuote size={16} className="text-indigo-600" />
                                      PROMPT AYAT MODULAR SEGMEN {mp.segmentNumber} ({mp.timeRange})
                                    </h5>
                                    <span
                                      className={`inline-block mt-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                                        mp.wordCount === 36
                                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                          : 'bg-amber-50 text-amber-800 border-amber-200'
                                      }`}
                                    >
                                      Dialog Loghat Melayu: {mp.wordCount} / 36 patah perkataan
                                    </span>
                                  </div>

                                  <div className="flex items-center gap-2">
                                    <div className="flex bg-white p-0.5 rounded-lg border border-slate-200">
                                      <button
                                        onClick={() => setPromptFormat('text')}
                                        className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${
                                          promptFormat === 'text'
                                            ? 'bg-rose-600 text-white shadow-sm'
                                            : 'text-slate-500 hover:text-slate-700'
                                        }`}
                                      >
                                        Ayat Modular
                                      </button>
                                      <button
                                        onClick={() => setPromptFormat('json')}
                                        className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${
                                          promptFormat === 'json'
                                            ? 'bg-indigo-600 text-white shadow-sm'
                                            : 'text-slate-500 hover:text-slate-700'
                                        }`}
                                      >
                                        JSON
                                      </button>
                                    </div>
                                    <button
                                      onClick={() =>
                                        handleCopyText(
                                          activeText,
                                          `Prompt Modular Segmen ${mp.segmentNumber} (${mp.timeRange}) disalin!`,
                                          `drama-mp-${mp.segmentNumber}`
                                        )
                                      }
                                      className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm transition-all active:scale-95"
                                    >
                                      {copiedPromptId === `drama-mp-${mp.segmentNumber}` ? (
                                        <span className="flex items-center gap-1">
                                          <CheckCircle2 size={14} className="text-green-600" /> Disalin!
                                        </span>
                                      ) : (
                                        <span className="flex items-center gap-1">
                                          <Copy size={14} /> Salin Prompt
                                        </span>
                                      )}
                                    </button>
                                  </div>
                                </div>

                                <div className="bg-rose-50/80 border border-rose-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 leading-relaxed">
                                  <span className="font-extrabold text-rose-700">
                                    Dialog Natural ({mp.wordCount} perkataan):{' '}
                                  </span>
                                  "{mp.dialogue}"
                                </div>

                                <pre className="bg-white p-3.5 rounded-xl text-[12px] text-slate-700 select-all border border-slate-200 font-mono whitespace-pre-wrap overflow-x-auto max-h-72">
                                  {activeText}
                                </pre>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      /* Mod 1 Gambar Penuh + Senarai Semua Prompt Modular 15s */
                      <div className="space-y-6">
                        {dramaResult.images[0] && (
                          <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                            <div className="bg-gradient-to-r from-rose-600 to-indigo-600 p-4 flex justify-between items-center text-white">
                              <h4 className="font-bold text-base sm:text-lg">{dramaResult.images[0].label}</h4>
                              {dramaResult.images[0].status === 'success' && (
                                <button
                                  onClick={() =>
                                    handleSingleDownload(
                                      dramaResult.images[0].url,
                                      `drama-storyboard-penuh-${dramaResult.images[0].id}.png`,
                                      aspectRatio,
                                      dramaResult.images[0].id
                                    )
                                  }
                                  disabled={downloadingElementId === dramaResult.images[0].id}
                                  className="bg-white/20 text-white hover:bg-white/30 border border-white/30 px-3 py-1.5 rounded-lg font-semibold text-xs flex items-center gap-2"
                                >
                                  {downloadingElementId === dramaResult.images[0].id ? (
                                    <>
                                      <Loader2 size={14} className="animate-spin" /> Loading
                                    </>
                                  ) : (
                                    <>
                                      <Download size={14} /> Muat Turun
                                    </>
                                  )}
                                </button>
                              )}
                            </div>
                            <div className={`relative ${currentRatioClass} bg-slate-900 w-full`}>
                              {dramaResult.images[0].status === 'success' ? (
                                <img
                                  src={dramaResult.images[0].url}
                                  alt="Storyboard Penuh Drama"
                                  className="w-full h-full object-contain"
                                />
                              ) : (
                                <div className="flex flex-col items-center justify-center h-full p-6 text-center gap-3 bg-slate-900">
                                  <AlertCircle size={28} className="text-rose-400" />
                                  <p className="text-red-300 text-xs sm:text-sm max-w-md">{dramaResult.images[0].error}</p>
                                  <div className="flex flex-wrap justify-center gap-2">
                                    {dramaResult.images[0].retryPayload && (
                                      <button
                                        type="button"
                                        onClick={() => handleRetrySingleImage('drama_content_ai', dramaResult.images[0].id)}
                                        disabled={retryingImageId === dramaResult.images[0].id}
                                        className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 disabled:opacity-50"
                                      >
                                        {retryingImageId === dramaResult.images[0].id ? (
                                          <><Loader2 size={14} className="animate-spin" /> Menjana Semula...</>
                                        ) : (
                                          <><RefreshCw size={14} /> Cuba Jana Semula</>
                                        )}
                                      </button>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Collapsible All Panels List */}
                            <div className="border-t border-slate-200 bg-white">
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedPanelsMap((prev) => ({
                                    ...prev,
                                    'drama-all-panels': !prev['drama-all-panels']
                                  }))
                                }
                                className="w-full px-4 py-3 flex items-center justify-between text-xs font-bold text-slate-700 hover:bg-slate-50"
                              >
                                <span className="flex items-center gap-2">
                                  <FileText size={15} className="text-rose-600" />
                                  Semak Kesemua {dramaResult.panelsCount} Panel (3 Saat/Panel • {dramaResult.totalWords} Perkataan)
                                </span>
                                {expandedPanelsMap['drama-all-panels'] ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                              </button>
                              {expandedPanelsMap['drama-all-panels'] && (
                                <div className="px-4 pb-4 space-y-2 max-h-80 overflow-y-auto bg-slate-50 pt-2 border-t border-slate-100">
                                  {dramaResult.allPanels.map((panel) => (
                                    <div key={panel.panelNumber} className="bg-white p-2.5 rounded-lg border border-slate-200 text-xs">
                                      <div className="flex justify-between items-center mb-1">
                                        <span className="font-bold text-rose-700">
                                          Panel {panel.panelNumber.toString().padStart(2, '0')} ({panel.timeRange}) — {panel.actionTitle}
                                        </span>
                                        <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">
                                          {panel.speaker} • {panel.wordCount}w
                                        </span>
                                      </div>
                                      <p className="text-slate-700 font-medium">"{panel.dialogue}"</p>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Semua Prompt Modular Setiap 15 Saat */}
                        <div className="space-y-4">
                          {dramaResult.modularPrompts.map((mp) => {
                            const activeText = promptFormat === 'json' ? mp.modularJson : mp.modularText;
                            return (
                              <div
                                key={mp.segmentNumber}
                                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3"
                              >
                                <div className="flex flex-wrap justify-between items-center gap-2">
                                  <div>
                                    <h5 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
                                      <MessageSquareQuote size={16} className="text-indigo-600" />
                                      PROMPT AYAT MODULAR SEGMEN {mp.segmentNumber} ({mp.timeRange} • {mp.panelRange})
                                    </h5>
                                    <span
                                      className={`inline-block mt-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                                        mp.wordCount === 36
                                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                          : 'bg-amber-50 text-amber-800 border-amber-200'
                                      }`}
                                    >
                                      Dialog Loghat Melayu: {mp.wordCount} / 36 patah perkataan
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                                      <button
                                        onClick={() => setPromptFormat('text')}
                                        className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${
                                          promptFormat === 'text'
                                            ? 'bg-white text-rose-700 shadow-sm'
                                            : 'text-slate-500 hover:text-slate-700'
                                        }`}
                                      >
                                        Ayat Modular
                                      </button>
                                      <button
                                        onClick={() => setPromptFormat('json')}
                                        className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${
                                          promptFormat === 'json'
                                            ? 'bg-indigo-600 text-white shadow-sm'
                                            : 'text-slate-500 hover:text-slate-700'
                                        }`}
                                      >
                                        JSON
                                      </button>
                                    </div>
                                    <button
                                      onClick={() =>
                                        handleCopyText(
                                          activeText,
                                          `Prompt Modular Segmen ${mp.segmentNumber} disalin!`,
                                          `drama-full-mp-${mp.segmentNumber}`
                                        )
                                      }
                                      className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 px-3 py-1.5 rounded-lg text-xs font-bold"
                                    >
                                      {copiedPromptId === `drama-full-mp-${mp.segmentNumber}` ? (
                                        <span className="flex items-center gap-1">
                                          <CheckCircle2 size={14} className="text-green-600" /> Disalin!
                                        </span>
                                      ) : (
                                        <span className="flex items-center gap-1">
                                          <Copy size={14} /> Salin Prompt
                                        </span>
                                      )}
                                    </button>
                                  </div>
                                </div>

                                <div className="bg-rose-50/80 border border-rose-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 leading-relaxed">
                                  <span className="font-extrabold text-rose-700">
                                    Dialog Natural ({mp.wordCount} perkataan):{' '}
                                  </span>
                                  "{mp.dialogue}"
                                </div>

                                <pre className="bg-slate-50 p-3.5 rounded-xl text-[12px] text-slate-700 select-all border border-slate-200 font-mono whitespace-pre-wrap overflow-x-auto max-h-72">
                                  {activeText}
                                </pre>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Auto Caption Block untuk Drama/Content AI */}
                    <div className="bg-rose-50 border border-rose-100 rounded-xl p-6 mt-2 relative overflow-hidden shadow-sm">
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-rose-500"></div>
                      <div className="flex justify-between items-start md:items-center mb-4 flex-col md:flex-row gap-4">
                        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                          <MessageSquareQuote size={20} className="text-rose-600" /> Cadangan Caption &amp; Hashtag Drama
                        </h3>
                        <button
                          onClick={() => {
                            handleCopyText(generatedCaption, "Caption drama disalin!");
                            setCopiedCaption(true);
                            setTimeout(() => setCopiedCaption(false), 2000);
                          }}
                          disabled={!generatedCaption || isGeneratingCaption}
                          className="bg-white hover:bg-rose-100 text-rose-700 border border-rose-200 px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-bold active:scale-95 disabled:opacity-50 transition-all"
                        >
                          {copiedCaption ? (
                            <>
                              <CheckCircle2 size={18} className="text-green-600" /> Teks Disalin!
                            </>
                          ) : (
                            <>
                              <Copy size={18} /> Salin Caption
                            </>
                          )}
                        </button>
                      </div>
                      {isGeneratingCaption ? (
                        <div className="space-y-3 animate-pulse bg-white p-5 rounded-lg border border-rose-100 shadow-sm">
                          <div className="h-4 bg-rose-100/50 rounded w-3/4"></div>
                          <div className="h-4 bg-rose-100/50 rounded w-1/2"></div>
                        </div>
                      ) : (
                        <div className="bg-white p-5 rounded-lg border border-rose-200 text-slate-800 whitespace-pre-wrap font-medium text-[15px] leading-relaxed shadow-sm">
                          {generatedCaption}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-10 text-center">
                    <div className="bg-rose-50 p-4 rounded-2xl mb-4">
                      <Video size={38} className="text-rose-500" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-700">Sedia untuk Jana Drama/Content AI Anda</h3>
                    <p className="text-sm text-slate-500 mt-1 max-w-md">
                      Isi tajuk &amp; jalan cerita ringkas, muat naik sehingga 2 wajah karakter (atau aktifkan Mode AI Karakter), pilih durasi 30s–90s (panel 3s), dan jana storyboard berserta prompt ayat modular setiap 15 saat dengan dialog Melayu natural 36 patah perkataan.
                    </p>
                  </div>
                )
              ) : !isGenerating && generatedImages.length > 0 ? (
                <div className="w-full flex-1 flex flex-col gap-8">
                  {activeTab === 'storyboard_grid' || activeTab === 'reference_sheet' ? (
                    <div className={`grid grid-cols-1 ${generatedImages.length > 1 ? 'xl:grid-cols-2' : ''} gap-6`}>
                      {generatedImages.map((img, index) => {
                        const isPanelsOpen = !!expandedPanelsMap[img.id];
                        return (
                          <div
                            key={img.id}
                            className="flex flex-col bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-200"
                          >
                            <div
                              className={`p-4 flex justify-between items-center z-10 ${
                                activeTab === 'reference_sheet' ? 'bg-amber-500' : 'bg-pink-600'
                              }`}
                            >
                              <div>
                                <h3 className="font-bold text-white text-base sm:text-lg">
                                  {activeTab === 'reference_sheet' ? 'Sheet' : 'Storyboard'} {index + 1}
                                </h3>
                                {img.targetTotalWords && (
                                  <p className="text-[11px] text-pink-100 font-medium">
                                    Jumlah Dialog: {img.totalWords} / {img.targetTotalWords} patah perkataan
                                  </p>
                                )}
                              </div>
                              {img.status === 'success' && (
                                <button
                                  onClick={() =>
                                    handleSingleDownload(img.url, `grid-${index + 1}-${img.id}.png`, aspectRatio, img.id)
                                  }
                                  disabled={downloadingElementId === img.id}
                                  className="bg-white/20 text-white hover:bg-white/30 border border-white/30 px-3 py-1.5 rounded-lg font-semibold text-xs flex items-center gap-2 transition-colors disabled:opacity-50"
                                >
                                  {downloadingElementId === img.id ? (
                                    <>
                                      <Loader2 size={14} className="animate-spin" /> Loading
                                    </>
                                  ) : (
                                    <>
                                      <Download size={14} /> Muat Turun
                                    </>
                                  )}
                                </button>
                              )}
                            </div>

                            <div className={`relative ${currentRatioClass} bg-slate-100 w-full`}>
                              {img.status === 'success' ? (
                                <img src={img.url} alt="Result" className="w-full h-full object-cover" />
                              ) : (
                                <div className="flex flex-col items-center justify-center h-full p-6 text-center gap-3 bg-pink-50/40">
                                  <AlertCircle size={28} className="text-rose-500" />
                                  <p className="text-red-600 text-xs sm:text-sm font-medium max-w-sm">
                                    {img.error || 'Gagal menjana gambar.'}
                                  </p>
                                  <div className="flex flex-wrap justify-center gap-2">
                                    {img.retryPayload && (
                                      <button
                                        type="button"
                                        onClick={() => handleRetrySingleImage(activeTab, img.id)}
                                        disabled={retryingImageId === img.id}
                                        className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm disabled:opacity-50"
                                      >
                                        {retryingImageId === img.id ? (
                                          <><Loader2 size={14} className="animate-spin" /> Menjana Semula...</>
                                        ) : (
                                          <><RefreshCw size={14} /> Cuba Jana Semula</>
                                        )}
                                      </button>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Jadual Panel-by-Panel (Collapsible) */}
                            {img.panelsData && img.panelsData.length > 0 && (
                              <div className="border-t border-slate-200 bg-white">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedPanelsMap((prev) => ({ ...prev, [img.id]: !prev[img.id] }))
                                  }
                                  className="w-full px-4 py-3 flex items-center justify-between text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                                >
                                  <span className="flex items-center gap-2">
                                    <FileText size={15} className="text-pink-600" />
                                    Semak Dialog Setiap Panel ({img.panelsData.length} Panel • {img.totalWords} Perkataan)
                                  </span>
                                  {isPanelsOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                </button>
                                {isPanelsOpen && (
                                  <div className="px-4 pb-4 space-y-2 max-h-72 overflow-y-auto bg-slate-50/70 pt-2 border-t border-slate-100">
                                    {img.panelsData.map((panel) => (
                                      <div
                                        key={panel.panelNumber}
                                        className="bg-white p-2.5 rounded-lg border border-slate-200 text-xs flex flex-col gap-1"
                                      >
                                        <div className="flex justify-between items-center">
                                          <span className="font-bold text-pink-700">
                                            Panel {panel.panelNumber.toString().padStart(2, '0')} ({panel.timeRange}) — {panel.actionTitle}
                                          </span>
                                          <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">
                                            {panel.wordCount} perkataan
                                          </span>
                                        </div>
                                        <p className="text-slate-700 font-medium">"{panel.dialogue}"</p>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            )}

                            {/* Prompt Cards mengikut pecahan 10s atau 15s */}
                            {img.status === 'success' && img.script && (
                              <div className="p-4 bg-slate-50 flex-1 overflow-y-auto max-h-[30rem] space-y-3 border-t border-slate-200">
                                {img.script.map((p, pIdx) => {
                                  const activeText = promptFormat === 'json' && p.jsonText ? p.jsonText : p.text;
                                  return (
                                    <div
                                      key={pIdx}
                                      className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-2.5"
                                    >
                                      <div className="flex flex-wrap justify-between items-center gap-2">
                                        <div>
                                          <h4 className="font-bold text-slate-800 text-xs sm:text-sm flex items-center gap-1.5">
                                            <MessageSquareQuote size={15} className="text-pink-600 shrink-0" />
                                            <span>{p.label}</span>
                                          </h4>
                                          {p.targetWords && (
                                            <span
                                              className={`inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                                                p.wordCount === p.targetWords
                                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                                  : 'bg-amber-50 text-amber-800 border-amber-200'
                                              }`}
                                            >
                                              Dialog: {p.wordCount} / {p.targetWords} patah perkataan
                                            </span>
                                          )}
                                        </div>

                                        <div className="flex items-center gap-2">
                                          {p.jsonText && (
                                            <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                                              <button
                                                onClick={() => setPromptFormat('text')}
                                                className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${
                                                  promptFormat === 'text'
                                                    ? 'bg-white text-pink-700 shadow-sm'
                                                    : 'text-slate-500 hover:text-slate-700'
                                                }`}
                                              >
                                                Teks Biasa
                                              </button>
                                              <button
                                                onClick={() => setPromptFormat('json')}
                                                className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${
                                                  promptFormat === 'json'
                                                    ? 'bg-pink-600 text-white shadow-sm'
                                                    : 'text-slate-500 hover:text-slate-700'
                                                }`}
                                              >
                                                JSON Prompt
                                              </button>
                                            </div>
                                          )}
                                          <button
                                            onClick={() =>
                                              handleCopyText(
                                                activeText,
                                                `${p.label} (${promptFormat.toUpperCase()}) disalin!`,
                                                `${img.id}-${pIdx}`
                                              )
                                            }
                                            className="bg-pink-50 hover:bg-pink-100 text-pink-700 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm transition-all active:scale-95"
                                          >
                                            {copiedPromptId === `${img.id}-${pIdx}` ? (
                                              <span className="flex items-center gap-1">
                                                <CheckCircle2 size={14} className="text-green-600" /> Disalin!
                                              </span>
                                            ) : (
                                              <span className="flex items-center gap-1">
                                                <Copy size={14} /> Salin {promptFormat === 'json' ? 'JSON' : 'Prompt'}
                                              </span>
                                            )}
                                          </button>
                                        </div>
                                      </div>

                                      {p.dialogue && (
                                        <div className="bg-pink-50/70 border border-pink-100 rounded-lg px-3 py-2 text-xs text-slate-700">
                                          <span className="font-bold text-pink-700">Dialog VO: </span>&quot;{p.dialogue}&quot;
                                        </div>
                                      )}

                                      <pre className="bg-slate-50 p-3 rounded-lg text-[12px] text-slate-700 select-all border border-slate-100 font-mono whitespace-pre-wrap overflow-x-auto max-h-56">
                                        {activeText}
                                      </pre>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="w-full bg-slate-100 rounded-xl p-2 md:p-6 shadow-inner">
                      <div
                        id="storyboard-full-container"
                        className="bg-[#111111] p-6 md:p-10 rounded-xl shadow-2xl relative overflow-hidden text-slate-100"
                      >
                        {videoStoryboardData && (
                          <div className="text-center mb-10">
                            <h1 className="text-xl md:text-3xl font-black uppercase tracking-wider text-white">
                              STORYBOARD <span className="text-[#d4af37]">{videoStoryboardData.productName}</span>{' '}
                              <span className="text-gray-400 text-lg font-medium">({videoStoryboardData.totalDuration})</span>
                            </h1>
                          </div>
                        )}
                        <div
                          className={`grid grid-cols-1 ${
                            generatedImages.length === 2
                              ? 'md:grid-cols-2'
                              : generatedImages.length === 3
                              ? 'md:grid-cols-3'
                              : 'md:grid-cols-2 lg:grid-cols-4'
                          } gap-8`}
                        >
                          {generatedImages.map((scene, idx) => (
                            <div
                              key={scene.id}
                              className={`flex flex-col ${
                                idx !== generatedImages.length - 1 ? 'md:border-r border-gray-800 md:pr-8' : ''
                              }`}
                            >
                              <div className="flex justify-between items-center mb-4">
                                <div className="border border-[#d4af37] text-[#d4af37] px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
                                  SCENE {scene.sceneNumber} ({scene.timeRange})
                                </div>
                                <div className="text-[#d4af37] text-xs font-bold tracking-widest uppercase">
                                  {scene.durationText}
                                </div>
                              </div>
                              <div className="text-sm font-medium mb-6 h-auto min-h-[4rem] text-gray-200">
                                &quot;{scene.dialogue}&quot;
                                {scene.targetWords && (
                                  <span className="block mt-1.5 text-[11px] font-bold text-emerald-400">
                                    ({scene.wordCount} / {scene.targetWords} patah perkataan)
                                  </span>
                                )}
                              </div>
                              <div
                                className={`relative ${currentRatioClass} w-full bg-gray-900 rounded-lg overflow-hidden mb-4 border border-gray-800 group`}
                              >
                                {scene.status === 'success' ? (
                                  <>
                                    <img
                                      src={scene.url}
                                      alt={`Scene ${scene.sceneNumber}`}
                                      className="w-full h-full object-cover"
                                      crossOrigin="anonymous"
                                    />
                                    <button
                                      onClick={() =>
                                        handleSingleDownload(
                                          scene.url,
                                          `scene-${scene.sceneNumber}-${scene.id}.png`,
                                          aspectRatio,
                                          scene.id
                                        )
                                      }
                                      disabled={downloadingElementId === scene.id}
                                      className={`absolute top-3 right-3 bg-black/70 text-white p-2.5 rounded-lg transition-opacity ${
                                        downloadingElementId === scene.id
                                          ? 'opacity-100'
                                          : 'opacity-0 group-hover:opacity-100'
                                      }`}
                                    >
                                      {downloadingElementId === scene.id ? (
                                        <Loader2 size={16} className="animate-spin" />
                                      ) : (
                                        <Download size={16} />
                                      )}
                                    </button>
                                  </>
                                ) : (
                                  <div className="h-full flex flex-col items-center justify-center p-4 text-center gap-2.5 bg-gray-900">
                                    <AlertCircle size={22} className="text-red-400" />
                                    <p className="text-red-300 text-xs">{scene.error}</p>
                                    {scene.retryPayload && (
                                      <button
                                        type="button"
                                        onClick={() => handleRetrySingleImage('video_scene', scene.id)}
                                        disabled={retryingImageId === scene.id}
                                        className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1.5 disabled:opacity-50"
                                      >
                                        {retryingImageId === scene.id ? (
                                          <><Loader2 size={12} className="animate-spin" /> Menjana...</>
                                        ) : (
                                          <><RefreshCw size={12} /> Cuba Semula</>
                                        )}
                                      </button>
                                    )}
                                  </div>
                                )}
                              </div>
                              {scene.visualShot && (
                                <div>
                                  <h4 className="text-[#d4af37] text-xs font-bold uppercase mb-2 tracking-widest">
                                    VISUAL / SHOT:
                                  </h4>
                                  <p className="text-xs md:text-sm text-gray-300 leading-relaxed font-light">
                                    {scene.visualShot}
                                  </p>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                        {videoStoryboardData && (
                          <div className="mt-12 pt-6 border-t border-gray-800 flex flex-wrap justify-center gap-x-10 gap-y-4 text-[10px] md:text-xs font-bold tracking-widest text-gray-400 uppercase">
                            <div className="flex items-center gap-2">
                              <Clock size={16} className="text-[#d4af37]" /> JUMLAH MASA: {videoStoryboardData.totalDuration}
                            </div>
                            <div className="flex items-center gap-2">
                              <Scan size={16} className="text-[#d4af37]" /> TEMA: {videoStoryboardData.theme}
                            </div>
                            <div className="flex items-center gap-2">
                              <Film size={16} className="text-[#d4af37]" /> GAYA: {videoStoryboardData.style}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Prompts per Scene */}
                      <div className="mt-8 space-y-4">
                        {generatedImages.map((scene) =>
                          scene.aiPrompt ? (
                            <div
                              key={`prompt-${scene.id}`}
                              className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col gap-3"
                            >
                              <div className="flex flex-wrap justify-between items-center gap-2">
                                <div>
                                  <h4 className="text-sm font-bold text-slate-800">
                                    PROMPT SCENE {scene.sceneNumber} ({scene.timeRange} • {scene.durationText})
                                  </h4>
                                  <span className="text-[11px] font-bold text-emerald-700">
                                    Dialog: {scene.wordCount} / {scene.targetWords} patah perkataan
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  {scene.aiPromptJson && (
                                    <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                                      <button
                                        onClick={() => setPromptFormat('text')}
                                        className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                                          promptFormat === 'text'
                                            ? 'bg-white text-purple-700 shadow-sm'
                                            : 'text-slate-500 hover:text-slate-700'
                                        }`}
                                      >
                                        Teks Biasa
                                      </button>
                                      <button
                                        onClick={() => setPromptFormat('json')}
                                        className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                                          promptFormat === 'json'
                                            ? 'bg-purple-600 text-white shadow-sm'
                                            : 'text-slate-500 hover:text-slate-700'
                                        }`}
                                      >
                                        JSON Prompt
                                      </button>
                                    </div>
                                  )}
                                  <button
                                    onClick={() =>
                                      handleCopyText(
                                        promptFormat === 'json' && scene.aiPromptJson
                                          ? scene.aiPromptJson
                                          : scene.aiPrompt,
                                        `Prompt Scene ${scene.sceneNumber} (${promptFormat.toUpperCase()}) disalin!`,
                                        `scene-prompt-${scene.id}`
                                      )
                                    }
                                    className="bg-purple-50 hover:bg-purple-100 text-purple-700 px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 active:scale-95 transition-all"
                                  >
                                    {copiedPromptId === `scene-prompt-${scene.id}` ? (
                                      <>
                                        <CheckCircle2 size={16} className="text-green-600" /> Disalin!
                                      </>
                                    ) : (
                                      <>
                                        <Copy size={16} /> Salin {promptFormat === 'json' ? 'JSON' : 'Prompt'}
                                      </>
                                    )}
                                  </button>
                                </div>
                              </div>
                              <pre className="text-[12px] text-slate-600 bg-slate-50 p-3.5 rounded-lg border border-slate-100 font-mono select-all whitespace-pre-wrap overflow-x-auto max-h-60">
                                {promptFormat === 'json' && scene.aiPromptJson ? scene.aiPromptJson : scene.aiPrompt}
                              </pre>
                            </div>
                          ) : null
                        )}
                      </div>
                    </div>
                  )}

                  {/* Auto Caption Block */}
                  {activeTab !== 'reference_sheet' && (
                    <div className="bg-pink-50 border border-pink-100 rounded-xl p-6 mt-2 relative overflow-hidden shadow-sm">
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-pink-500"></div>
                      <div className="flex justify-between items-start md:items-center mb-4 flex-col md:flex-row gap-4">
                        <div>
                          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                            <MessageSquareQuote size={20} className="text-pink-600" /> Cadangan Caption &amp; Hashtag
                          </h3>
                        </div>
                        <button
                          onClick={() => {
                            handleCopyText(generatedCaption, "Caption disalin!");
                            setCopiedCaption(true);
                            setTimeout(() => setCopiedCaption(false), 2000);
                          }}
                          disabled={!generatedCaption || isGeneratingCaption}
                          className="bg-white hover:bg-pink-100 text-pink-700 border border-pink-200 px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-bold active:scale-95 disabled:opacity-50 transition-all"
                        >
                          {copiedCaption ? (
                            <>
                              <CheckCircle2 size={18} className="text-green-600" /> Teks Disalin!
                            </>
                          ) : (
                            <>
                              <Copy size={18} /> Salin Caption
                            </>
                          )}
                        </button>
                      </div>
                      {isGeneratingCaption ? (
                        <div className="space-y-3 animate-pulse bg-white p-5 rounded-lg border border-pink-100 shadow-sm">
                          <div className="h-4 bg-pink-100/50 rounded w-3/4"></div>
                          <div className="h-4 bg-pink-100/50 rounded w-1/2"></div>
                        </div>
                      ) : (
                        <div className="bg-white p-5 rounded-lg border border-pink-200 text-slate-800 whitespace-pre-wrap font-medium text-[15px] leading-relaxed shadow-sm">
                          {generatedCaption}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                !isGenerating && (
                  <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-10 text-center">
                    <div className="bg-pink-50 p-4 rounded-2xl mb-4">
                      <LayoutDashboard size={36} className="text-pink-400" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-700">Sedia untuk Jana Storyboard Anda</h3>
                    <p className="text-sm text-slate-500 mt-1 max-w-md">
                      Muat naik gambar produk, pilih durasi (10s–45s), tentukan pecahan prompt (10s atau 15s), dan klik butang jana.
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
