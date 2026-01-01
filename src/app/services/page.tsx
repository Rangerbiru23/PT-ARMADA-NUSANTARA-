"use client"

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import { 
  Truck, 
  Shield, 
  Clock, 
  FileText, 
  Users, 
  BarChart3,
  CheckCircle,
  ArrowRight,
  Globe,
  Target,
  Zap,
  Award,
  TrendingUp
} from 'lucide-react'

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'Semua Layanan' },
    { id: 'permit', name: 'Perizinan' },
    { id: 'management', name: 'Manajemen' },
    { id: 'digital', name: 'Digital Marketing' }
  ]

  const services = [
    {
      id: 1,
      category: 'permit',
      icon: FileText,
      title: "Pengurusan KIR",
      description: "Pemeriksaan kendaraan wajib untuk memastikan kelayakan operasional sesuai standar.",
      features: ["Inspeksi Teknis", "Dokumentasi Lengkap", "Jadwal Fleksibel", "Tracking Status"],
      price: "Mulai dari Rp 2.500.000",
      popular: true
    },
    {
      id: 2,
      category: 'permit',
      icon: FileText,
      title: "Perpanjangan STNK",
      description: "Layanan perpanjangan STNK untuk semua jenis kendaraan komersial dan pribadi.",
      features: ["Proses Cepat", "Online Tracking", "Dokumen Lengkap", "Gratis Konsultasi"],
      price: "Mulai dari Rp 1.500.000"
    },
    {
      id: 3,
      category: 'permit',
      icon: Shield,
      title: "Izin Trayek",
      description: "Pengurusan izin operasional angkutan umum dan barang sesuai rute yang ditentukan.",
      features: ["Analisis Rute", "Dokumen Legal", "Perizinan Pemerintah", "Renewal Service"],
      price: "Mulai dari Rp 5.000.000"
    },
    {
      id: 4,
      category: 'management',
      icon: Truck,
      title: "Manajemen Armada",
      description: "Solusi terintegrasi untuk pengelolaan armada transportasi yang efisien.",
      features: ["Real-time Tracking", "Maintenance Schedule", "Fuel Management", "Driver Management"],
      price: "Mulai dari Rp 10.000.000/bulan"
    },
    {
      id: 5,
      category: 'management',
      icon: BarChart3,
      title: "Operational Analytics",
      description: "Analisis mendalam untuk optimasi operasional dan pengurangan biaya.",
      features: ["Performance Dashboard", "Cost Analysis", "Route Optimization", "Predictive Maintenance"],
      price: "Mulai dari Rp 7.500.000/bulan"
    },
    {
      id: 6,
      category: 'digital',
      icon: Target,
      title: "Meta Ads Campaign",
      description: "Promosi bisnis transportasi Anda melalui Meta Ads untuk jangkauan maksimal.",
      features: ["Targeted Advertising", "Campaign Management", "Performance Tracking", "ROI Optimization"],
      price: "Mulai dari Rp 5.000.000/bulan",
      popular: true
    },
    {
      id: 7,
      category: 'digital',
      icon: Globe,
      title: "Digital Presence",
      description: "Membangun kehadiran digital yang kuat untuk bisnis transportasi Anda.",
      features: ["Website Development", "Social Media Management", "Content Creation", "SEO Optimization"],
      price: "Mulai dari Rp 8.000.000/bulan"
    },
    {
      id: 8,
      category: 'management',
      icon: Users,
      title: "Driver Management",
      description: "Sistem komprehensif untuk manajemen pengemudi dan kepatuhan regulasi.",
      features: ["Driver Database", "Training Management", "Compliance Tracking", "Performance Monitoring"],
      price: "Mulai dari Rp 3.000.000/bulan"
    }
  ]

  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(service => service.category === activeCategory)

  const processSteps = [
    {
      step: 1,
      title: "Konsultasi Awal",
      description: "Tim kami akan menganalisis kebutuhan transportasi dan regulasi yang diperlukan."
    },
    {
      step: 2,
      title: "Dokumentasi",
      description: "Pengumpulan dan persiapan semua dokumen yang diperlukan untuk proses perizinan."
    },
    {
      step: 3,
      title: "Proses Pengurusan",
      description: "Penanganan profesional seluruh proses perizinan dan manajemen armada."
    },
    {
      step: 4,
      title: "Monitoring & Support",
      description: "Pantau proses dan berikan dukungan berkelanjutan untuk operasional optimal."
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
              Layanan <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Profesional</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Solusi lengkap untuk pengurusan transportasi, manajemen armada, dan 
              pemasaran digital dengan integrasi Meta Ads untuk pertumbuhan bisnis Anda.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                className={`${
                  activeCategory === category.id
                    ? "bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white"
                    : "border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-white"
                } font-semibold px-6 py-2 rounded-full transition-all duration-300`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <Card key={service.id} className={`bg-slate-800/50 backdrop-blur-md border-slate-700 hover:border-cyan-400 transition-all duration-300 relative ${
                service.popular ? 'ring-2 ring-cyan-400' : ''
              }`}>
                {service.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      POPULER
                    </div>
                  </div>
                )}
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg">
                      <service.icon className="text-white" size={32} />
                    </div>
                    <div className="text-right">
                      <div className="text-cyan-400 font-bold">{service.price}</div>
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold text-white">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-300 text-sm">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-gray-300 text-sm">
                        <CheckCircle className="text-cyan-400 mr-2" size={16} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white font-semibold py-2 rounded-full transition-all duration-300">
                    Pilih Layanan
                    <ArrowRight className="ml-2" size={16} />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Proses Kerja Kami
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Langkah-langkah sistematis untuk memberikan layanan terbaik
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full mx-auto mb-4">
                    <span className="text-white font-bold text-xl">{step.step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-300 text-sm">{step.description}</p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-cyan-400 to-transparent -translate-x-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Keunggulan Layanan Kami
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex-shrink-0">
                    <Zap className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Proses Cepat</h4>
                    <p className="text-gray-300 text-sm">Waktu pengerjaan yang efisien dengan sistem yang teroptimasi</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex-shrink-0">
                    <Award className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Bergaransi</h4>
                    <p className="text-gray-300 text-sm">Jaminan kepuasan dengan layanan purna jual yang responsif</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex-shrink-0">
                    <TrendingUp className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">ROI Tinggi</h4>
                    <p className="text-gray-300 text-sm">Investasi yang menguntungkan dengan hasil yang terukur</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <Card className="bg-slate-800/50 backdrop-blur-md border-slate-700">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-white text-center">Paket Hemat</h3>
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-br from-blue-500/20 to-cyan-400/20 rounded-lg border border-blue-500/30">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white font-semibold">Paket Basic</span>
                          <span className="text-cyan-400 font-bold">Rp 15.000.000/bulan</span>
                        </div>
                        <p className="text-gray-300 text-sm">Perizinan + Manajemen Dasar</p>
                      </div>
                      <div className="p-4 bg-gradient-to-br from-blue-500/20 to-cyan-400/20 rounded-lg border border-blue-500/30">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white font-semibold">Paket Professional</span>
                          <span className="text-cyan-400 font-bold">Rp 25.000.000/bulan</span>
                        </div>
                        <p className="text-gray-300 text-sm">All-inclusive + Analytics</p>
                      </div>
                      <div className="p-4 bg-gradient-to-br from-blue-500/20 to-cyan-400/20 rounded-lg border border-blue-500/30">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-white font-semibold">Paket Enterprise</span>
                          <span className="text-cyan-400 font-bold">Custom</span>
                        </div>
                        <p className="text-gray-300 text-sm">Solusi khusus untuk kebutuhan besar</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Siap Memulai Proyek Transportasi Anda?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Konsultasikan kebutuhan Anda dan dapatkan penawaran terbaik dari kami
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105">
              Dapatkan Penawaran
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 font-semibold px-8 py-3 rounded-full transition-all duration-300">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}