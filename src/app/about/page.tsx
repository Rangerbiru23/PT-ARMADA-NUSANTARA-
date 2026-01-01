"use client"

import { Card, CardContent } from '@/components/ui/card'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import { 
  Users, 
  Award, 
  Target, 
  Lightbulb,
  Shield,
  Truck,
  Globe,
  TrendingUp
} from 'lucide-react'

export default function About() {
  const values = [
    {
      icon: Shield,
      title: "Integritas",
      description: "Kami berkomitmen pada kejujuran dan transparansi dalam setiap layanan yang kami berikan."
    },
    {
      icon: Target,
      title: "Profesionalisme",
      description: "Tim kami terdiri dari para ahli berpengalaman di bidang transportasi dan regulasi."
    },
    {
      icon: Lightbulb,
      title: "Inovasi",
      description: "Terus mengembangkan solusi kreatif dengan integrasi teknologi terkini termasuk Meta Ads."
    },
    {
      icon: Users,
      title: "Kepedulian",
      description: "Prioritas utama kami adalah kepuasan dan kesuksesan klien dalam bisnis transportasi."
    }
  ]

  const milestones = [
    {
      year: "2014",
      title: "Berdiri",
      description: "PT ARMADA NUSANTARA ETHIX didirikan dengan fokus pada jasa pengurusan transportasi."
    },
    {
      year: "2017",
      title: "Ekspansi Layanan",
      description: "Menambahkan layanan manajemen armada dan konsultasi regulasi transportasi."
    },
    {
      year: "2020",
      title: "Digitalisasi",
      description: "Meluncurkan platform digital untuk tracking dan manajemen yang lebih efisien."
    },
    {
      year: "2024",
      title: "Meta Ads Integration",
      description: "Integrasi dengan Meta Ads untuk membantu klien meningkatkan jangkauan pasar."
    }
  ]

  const team = [
    {
      name: "Direktur Utama",
      role: "Strategic Leadership",
      description: "Memimpin visi perusahaan dengan pengalaman 15+ tahun di industri transportasi."
    },
    {
      name: "Head of Operations",
      role: "Operational Excellence",
      description: "Mengelola operasional harian dengan fokus pada efisiensi dan kepatuhan."
    },
    {
      name: "Head of Digital Marketing",
      role: "Growth & Marketing",
      description: "Mengembangkan strategi digital termasuk Meta Ads untuk pertumbuhan bisnis."
    },
    {
      name: "Legal & Compliance Manager",
      role: "Regulatory Affairs",
      description: "Memastikan semua layanan memenuhi standar regulasi terkini."
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-cyan-400/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center space-y-6">
            <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
              Tentang <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">PT ARMADA NUSANTARA ETHIX</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Mitra terpercaya dalam jasa pengurusan transportasi yang menggabungkan 
              keahlian regulasi dengan inovasi digital untuk memberikan solusi komprehensif 
              bagi kebutuhan logistik dan transportasi modern.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Perjalanan Kami
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                Didirikan pada tahun 2014, PT ARMADA NUSANTARA ETHIX lahir dari visi untuk 
                menyederhanakan kompleksitas pengurusan perizinan dan manajemen transportasi di Indonesia. 
                Kami memahami bahwa bisnis transportasi membutuhkan mitra yang tidak hanya memahami 
                regulasi, tetapi juga mampu beradaptasi dengan perubahan teknologi.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Seiring berjalannya waktu, kami terus berkembang dan berinovasi. Integrasi dengan 
                platform Meta Ads menjadi bukti komitmen kami untuk membantu klien tidak hanya 
                dalam kepatuhan regulasi, tetapi juga dalam pertumbuhan bisnis melalui pemasaran digital.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400">10+</div>
                  <div className="text-gray-400">Tahun Pengalaman</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400">500+</div>
                  <div className="text-gray-400">Klien Puas</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <Card className="bg-slate-800/50 backdrop-blur-md border-slate-700">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-white text-center">Misi & Visi Kami</h3>
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-br from-blue-500/20 to-cyan-400/20 rounded-lg border border-blue-500/30">
                        <h4 className="text-lg font-semibold text-cyan-400 mb-2">Visi</h4>
                        <p className="text-gray-300 text-sm">
                          Menjadi leader dalam solusi transportasi digital yang terintegrasi di Indonesia,
                          mendukung pertumbuhan bisnis melalui teknologi dan kepatuhan regulasi.
                        </p>
                      </div>
                      <div className="p-4 bg-gradient-to-br from-blue-500/20 to-cyan-400/20 rounded-lg border border-blue-500/30">
                        <h4 className="text-lg font-semibold text-cyan-400 mb-2">Misi</h4>
                        <p className="text-gray-300 text-sm">
                          Memberikan layanan pengurusan transportasi yang profesional, efisien, 
                          dan terintegrasi dengan teknologi terkini untuk kesuksesan klien.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Nilai-Nilai Inti Kami
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Fondasi yang memandu setiap keputusan dan tindakan kami
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="bg-slate-800/50 backdrop-blur-md border-slate-700 hover:border-cyan-400 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg mx-auto mb-4">
                    <value.icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-gray-300 text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Perjalanan Kami
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Milestone penting dalam evolusi PT ARMADA NUSANTARA ETHIX
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((milestone, index) => (
              <Card key={index} className="bg-slate-800/50 backdrop-blur-md border-slate-700">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-cyan-400 mb-4">{milestone.year}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{milestone.title}</h3>
                  <p className="text-gray-300 text-sm">{milestone.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Tim Profesional Kami
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Didukung oleh para ahli berpengalaman di bidangnya
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="bg-slate-800/50 backdrop-blur-md border-slate-700 hover:border-cyan-400 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                  <div className="text-cyan-400 font-semibold mb-3">{member.role}</div>
                  <p className="text-gray-300 text-sm">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Bergabunglah dengan Ratusan Klien Puas Kami
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Rasakan perbedaan bekerja sama dengan profesional transportasi terpercaya
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105">
              Hubungi Kami
            </button>
            <button className="border border-white text-white hover:bg-white hover:text-blue-600 font-semibold px-8 py-3 rounded-full transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}