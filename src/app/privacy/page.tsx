import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'

export default function Privacy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-cyan-400/20"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center space-y-6">
            <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
              Privacy <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Policy</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Kebijakan privasi PT ARMADA NUSANTARA ETHIX terakhir diperbarui pada Desember 2024
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-lg p-8 space-y-8">
            
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">1. Informasi yang Kami Kumpulkan</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  PT ARMADA NUSANTARA ETHIX ("kami", "perusahaan") menghargai privasi Anda dan berkomitmen 
                  untuk melindungi informasi pribadi yang Anda berikan kepada kami. Kebijakan privasi ini 
                  menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi Anda.
                </p>
                <p>
                  Kami dapat mengumpulkan jenis informasi berikut:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Informasi identitas pribadi (nama, alamat email, nomor telepon, alamat)</li>
                  <li>Informasi perusahaan (nama perusahaan, jabatan, ukuran armada)</li>
                  <li>Informasi kendaraan (merek, tipe, nomor polisi, tahun pembuatan)</li>
                  <li>Informasi pembayaran (metode pembayaran, informasi penagihan)</li>
                  <li>Informasi penggunaan website (IP address, browser, waktu akses)</li>
                  <li>Informasi komunikasi (email, panggilan telepon, pesan)</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">2. Cara Kami Menggunakan Informasi Anda</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Kami menggunakan informasi yang Anda berikan untuk:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Menyediakan layanan pengurusan transportasi yang Anda minta</li>
                  <li>Memproses perizinan dan dokumen kendaraan</li>
                  <li>Mengelola manajemen armada dan operasional</li>
                  <li>Mengirimkan informasi penting tentang layanan kami</li>
                  <li>Merespons pertanyaan dan permintaan dukungan</li>
                  <li>Meningkatkan kualitas layanan kami</li>
                  <li>Memenuhi kewajiban hukum dan peraturan</li>
                  <li>Melakukan analisis bisnis dan riset pasar</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">3. Berbagi Informasi dengan Pihak Ketiga</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Kami tidak menjual, memperdagangkan, atau menyewakan informasi pribadi Anda kepada pihak ketiga. 
                  Kami hanya berbagi informasi Anda dalam kondisi berikut:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Dengan persetujuan Anda yang eksplisit</li>
                  <li>Untuk memproses layanan yang Anda minta (misalnya ke instansi pemerintah)</li>
                  <li>Dengan mitra bisnis tepercaya yang membantu menyediakan layanan</li>
                  <li>Untuk memenuhi kewajiban hukum atau perintah pengadilan</li>
                  <li>Untuk melindungi hak, properti, atau keselamatan kami atau orang lain</li>
                  <li>Dalam kasus transfer bisnis (merger, akuisisi, atau penjualan aset)</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">4. Keamanan Data</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Kami mengimplementasikan langkah-langkah keamanan yang wajar untuk melindungi informasi 
                  pribadi Anda dari akses tidak sah, penggunaan, atau perubahan. Langkah-langkah ini meliputi:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Enkripsi data saat transmisi dan penyimpanan</li>
                  <li>Akses terbatas ke informasi pribadi</li>
                  <li>Firewall dan sistem deteksi intrusi</li>
                  <li>Backup data teratur</li>
                  <li>Pelatihan staf tentang keamanan data</li>
                  <li>Audit keamanan berkala</li>
                </ul>
                <p>
                  Namun, harap diingat bahwa tidak ada metode transmisi internet atau penyimpanan elektronik 
                  yang 100% aman.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">5. Cookies dan Teknologi Pelacakan</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Website kami menggunakan cookies dan teknologi pelacakan serupa untuk:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Mengingat preferensi Anda</li>
                  <li>Menganalisis penggunaan website</li>
                  <li>Mempersonalisasi konten</li>
                  <li>Menampilkan iklan yang relevan melalui Meta Ads</li>
                  <li>Meningkatkan pengalaman pengguna</li>
                </ul>
                <p>
                  Anda dapat mengatur browser untuk menolak cookies atau memberi tahu saat cookies dikirim. 
                  Namun, beberapa fitur website mungkin tidak berfungsi dengan baik tanpa cookies.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">6. Hak Anda Sebagai Pengguna</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Anda memiliki hak untuk:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Mengakses informasi pribadi yang kami simpan tentang Anda</li>
                  <li>Memperbarui atau mengoreksi informasi yang tidak akurat</li>
                  <li>Menghapus informasi pribadi Anda (dengan batasan tertentu)</li>
                  <li>Menolak pemrosesan informasi untuk tujuan pemasaran</li>
                  <li>Meminta salinan informasi pribadi Anda</li>
                  <li>Menarik persetujuan Anda kapan saja</li>
                </ul>
                <p>
                  Untuk menggunakan hak ini, silakan hubungi kami melalui informasi kontak yang tersedia.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">7. Penyimpanan Data</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Kami menyimpan informasi pribadi Anda selama diperlukan untuk:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Menyediakan layanan yang Anda minta</li>
                  <li>Memenuhi kewajiban hukum dan peraturan</li>
                  <li>Menyelesaikan perselisihan</li>
                  <li>Menerapkan perjanjian kami</li>
                </ul>
                <p>
                  Setelah periode penyimpanan berakhir, kami akan menghapus atau menganonimkan 
                  informasi pribadi Anda dengan aman.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">8. Privasi Anak</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Website dan layanan kami tidak ditujukan untuk anak di bawah 18 tahun. 
                  Kami tidak sengaja mengumpulkan informasi pribadi dari anak di bawah 18 tahun. 
                  Jika kami mengetahui bahwa kami telah mengumpulkan informasi dari anak di bawah 18 tahun, 
                  kami akan mengambil langkah-langkah untuk menghapus informasi tersebut segera.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">9. Perubahan Kebijakan Privasi</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Kami dapat memperbarui kebijakan privasi ini dari waktu ke waktu untuk mencerminkan 
                  perubahan dalam praktik kami atau perubahan hukum yang berlaku. Versi terbaru 
                  selalu tersedia di website kami.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">10. Hubungi Kami</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Jika Anda memiliki pertanyaan tentang kebijakan privasi ini atau ingin menggunakan 
                  hak privasi Anda, silakan hubungi kami:
                </p>
                <div className="bg-slate-700/50 p-4 rounded-lg">
                  <p className="text-cyan-400 font-semibold">PT ARMADA NUSANTARA ETHIX</p>
                  <p>Email: privacy@armadanusantaraethix.com</p>
                  <p>Telepon: 085285703582</p>
                  <p>Alamat: Gedung Graha Krama Yudha Lantai 4 Unit B, Jl. Hj Tutty Alawiyah No. 43, Duren Tiga, Pancoran, Jakarta Selatan</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-700">
              <p className="text-gray-400 text-sm text-center">
                Kebijakan Privasi ini berlaku efektif sejak 1 Desember 2024 dan merupakan bagian 
                dari Syarat dan Ketentuan Penggunaan layanan PT ARMADA NUSANTARA ETHIX.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}