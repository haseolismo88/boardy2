# Boardy Storyboard by AI Academy

Ekstrak ZIP. Upload kandungan folder boardy-storyboard ke root repositori GitHub. Pastikan package.json, src dan api berada pada aras yang sama.

Dalam Vercel, pilih Add New → Project dan import repositori. Pilih preset Vite. Tambah GEMINI_API_KEY dalam Environment Variables dengan nilai kunci Gemini API anda. Klik Deploy. Jika kunci ditambah selepas deploy, jalankan Redeploy.

Untuk pratonton UI tempatan, gunakan Node.js 22, npm install dan npm run dev. Untuk menguji fungsi AI secara tempatan, sediakan GEMINI_API_KEY dalam .env.local dan jalankan npx vercel dev. npm run build menghasilkan dist.

App menggunakan model dalam fail Canvas asal. Jika akaun Gemini menggunakan ID model berlainan, tetapkan GEMINI_TEXT_MODEL, GEMINI_IMAGE_MODEL dan GEMINI_IMAGE_FALLBACK_MODEL di Vercel kepada model serasi yang tersedia dan deploy semula. Model imej perlu menyokong keluaran imej. Jana satu storyboard untuk menguji akses model. Kuota Gemini dikongsi oleh pengguna app. Muat naik imej besar boleh mencapai had saiz permintaan fungsi Vercel.
