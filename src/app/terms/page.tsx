import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'

export default function Terms() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-cyan-400/20"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center space-y-6">
            <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
              Terms & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Conditions</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Syarat dan ketentuan penggunaan layanan PT ARMADA NUSANTARA ETHIX terakhir diperbarui pada Desember 2024
            </p>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-lg p-8 space-y-8">
            
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">1. Penerimaan Syarat dan Ketentuan</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Selamat datang di PT ARMADA NUSANTARA ETHIX. Syarat dan Ketentuan ini ("Syarat") 
                  mengatur penggunaan layanan jasa pengurusan transportasi yang disediakan oleh PT ARMADA 
                  NUSANTARA ETHIX ("Perusahaan", "kami", "kita").
                </p>
                <p>
                  Dengan mengakses atau menggunakan layanan kami, Anda setuju untuk terikat oleh Syarat ini. 
                  Jika Anda tidak setuju dengan bagian mana pun dari Syarat ini, Anda tidak boleh menggunakan layanan kami.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">2. Definisi</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Dalam Syarat ini, istilah-istilah berikut memiliki makna sebagai berikut:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>"Layanan"</strong> - Semua jasa pengurusan transportasi yang disediakan oleh Perusahaan</li>
                  <li><strong>"Klien"</strong> - Individu atau perusahaan yang menggunakan Layanan kami</li>
                  <li><strong>"Kendaraan"</strong> - Semua jenis kendaraan bermotor yang memerlukan pengurusan perizinan</li>
                  <li><strong>"Dokumen"</strong> - Semua dokumen perizinan, registrasi, dan administrasi terkait Kendaraan</li>
                  <li><strong>"Platform"</strong> - Website dan sistem digital yang digunakan untuk menyediakan Layanan</li>
                  <li><strong>"Meta Ads"</strong> - Layanan periklanan digital yang disediakan melalui platform Meta</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">3. Layanan yang Disediakan</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  PT ARMADA NUSANTARA ETHIX menyediakan layanan berikut:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Pengurusan KIR (Kendaraan Bermotor)</li>
                  <li>Perpanjangan STNK (Surat Tanda Nomor Kendaraan)</li>
                  <li>Pengurusan Izin Trayek</li>
                  <li>Manajemen Armada Transportasi</li>
                  <li>Konsultasi Regulasi Transportasi</li>
                  <li>Layanan Digital Marketing melalui Meta Ads</li>
                  <li>Layanan pendukung lainnya yang terkait dengan transportasi</li>
                </ul>
                <p>
                  Perusahaan berhak menambah, mengubah, atau menghentikan layanan kapan saja dengan pemberitahuan sebelumnya.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">4. Kewajiban Klien</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Sebagai Klien, Anda setuju untuk:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Memberikan informasi yang akurat, lengkap, dan terkini</li>
                  <li>Menyediakan dokumen yang diperlukan untuk pengurusan perizinan</li>
                  <li>Memastikan Kendaraan memenuhi syarat teknis dan keselamatan</li>
                  <li>Melakukan pembayaran tepat waktu sesuai dengan yang disepakati</li>
                  <li>Koperatif dalam proses verifikasi dan inspeksi</li>
                  <li>Memberitahukan perubahan informasi penting secara segera</li>
                  <li>Tidak menggunakan layanan untuk kegiatan ilegal atau melanggar hukum</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">5. Kewajiban Perusahaan</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Perusahaan berkomitmen untuk:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Menyediakan layanan profesional sesuai standar industri</li>
                  <li>Memproses pengurusan perizinan dengan due care yang wajar</li>
                  <li>Menjaga kerahasiaan informasi Klien</li>
                  <li>Memberikan update status proses secara berkala</li>
                  <li>Memberikan konsultasi dan dukungan teknis</li>
                  <li>Mengelola keluhan dengan prosedur yang telah ditetapkan</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">6. Biaya dan Pembayaran</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Ketentuan biaya dan pembayaran:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Biaya layanan akan diinformasikan sebelum proses dimulai</li>
                  <li>Pembayaran dapat dilakukan melalui metode yang disediakan</li>
                  <li>Biaya tambahan mungkin berlaku untuk layanan ekstra atau perubahan permintaan</li>
                  <li>Pembayaran harus diselesaikan sebelum dokumen diserahkan</li>
                  <li>Perusahaan berhak menahan layanan untuk pembayaran yang tertunda</li>
                  <li>Semua biaya yang telah dibayar tidak dapat dikembalikan kecuali ada kesalahan dari pihak Perusahaan</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">7. Kebijakan Pembatalan dan Pengembalian</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Kebijakan pembatalan dan pengembalian dana:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Pembatalan oleh Klien sebelum proses dimulai: pengembalian 80%</li>
                  <li>Pembatalan setelah proses dimulai: tidak ada pengembalian</li>
                  <li>Pengembalian penuh jika layanan tidak dapat diselesaikan karena kesalahan Perusahaan</li>
                  <li>Proses pengembalian dana memakan waktu 7-14 hari kerja</li>
                  <li>Biaya administrasi mungkin berlaku untuk proses pengembalian</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">8. Hak Kekayaan Intelektual</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Semua konten, merek dagang, layanan, dan hak kekayaan intelektual lainnya yang 
                  terdapat dalam Platform dan Layanan adalah milik PT ARMADA NUSANTARA ETHIX atau 
                  pemberi lisensi kami. Anda tidak boleh menggunakan, menyalin, mereproduksi, atau 
                  mendistribusikan konten kami tanpa izin tertulis.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">9. Kerahasiaan</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Kedua belah pihak setuju untuk menjaga kerahasiaan informasi yang diperoleh selama 
                  kerja sama. Informasi rahasia meliputi data bisnis, teknis, finansial, dan informasi 
                  lainnya yang ditandai sebagai rahasia atau yang seharusnya dianggap rahasia.
                </p>
                <p>
                  Kewajiban kerahasiaan ini tetap berlaku setelah hubungan bisnis berakhir.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">10. Pembatasan Tanggung Jawab</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Sejauh diizinkan oleh hukum, Perusahaan tidak bertanggung jawab atas:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Kerugian tidak langsung, insidental, atau konsekuensial</li>
                  <li>Keterlambatan yang disebabkan oleh pihak ketiga atau instansi pemerintah</li>
                  <li>Kerusakan pada Kendaraan selama proses inspeksi</li>
                  <li>Kehilangan dokumen yang disebabkan oleh kelalaian Klien</li>
                  <li>Gangguan layanan karena force majeure</li>
                </ul>
                <p>
                  Tanggung jawab maksimum Perusahaan terbatas pada jumlah biaya yang dibayar 
                  Klien untuk layanan yang bersangkutan.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">11. Force Majeure</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Perusahaan tidak bertanggung jawab atas kegagalan atau keterlambatan dalam 
                  melaksanakan kewajibannya jika disebabkan oleh kejadian di luar kendali 
                  wajar kami, termasuk tetapi tidak terbatas pada bencana alam, perang, 
                  terorisme, pemogokan, atau perubahan peraturan pemerintah.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">12. Penyelesaian Sengketa</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Setiap sengketa yang timbul dari atau berkaitan dengan Syarat ini akan 
                  diselesaikan melalui negosiasi baik hati terlebih dahulu. Jika tidak dapat 
                  diselesaikan, sengketa akan diajukan ke pengadilan negeri Jakarta Selatan.
                </p>
                <p>
                  Syarat ini diatur oleh dan ditafsirkan sesuai dengan hukum Republik Indonesia.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">13. Perubahan Syarat dan Ketentuan</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Perusahaan berhak mengubah Syarat ini kapan saja. Perubahan akan 
                  diinformasikan melalui website atau email. Penggunaan Layanan setelah 
                  perubahan berarti Anda menerima Syarat yang telah diperbarui.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">14. Kontak Kami</h2>
              <div className="text-gray-300 space-y-3">
                <p>
                  Jika Anda memiliki pertanyaan tentang Syarat dan Ketentuan ini, silakan hubungi kami:
                </p>
                <div className="bg-slate-700/50 p-4 rounded-lg">
                  <p className="text-cyan-400 font-semibold">PT ARMADA NUSANTARA ETHIX</p>
                  <p>Email: legal@armadanusantaraethix.com</p>
                  <p>Telepon: 085285703582</p>
                  <p>Alamat: Gedung Graha Krama Yudha Lantai 4 Unit B, Jl. Hj Tutty Alawiyah No. 43, Duren Tiga, Pancoran, Jakarta Selatan</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-700">
              <p className="text-gray-400 text-sm text-center">
                Syarat dan Ketentuan ini berlaku efektif sejak 1 Desember 2024 dan 
                menggantikan semua versi sebelumnya. Dengan menggunakan layanan kami, 
                Anda mengakui bahwa Anda telah membaca, memahami, dan setuju untuk terikat 
                oleh Syarat dan Ketentuan ini.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}