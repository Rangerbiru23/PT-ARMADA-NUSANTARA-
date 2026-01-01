"use client"

import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import { 
  Truck, 
  Shield, 
  Clock, 
  TrendingUp, 
  Users, 
  Globe,
  ArrowRight,
  CheckCircle,
  BarChart3,
  Target,
  Zap
} from 'lucide-react'

export default function Home() {
  const [activeService, setActiveService] = useState(0)
  const { scrollY } = useScroll()
  
  const heroY = useTransform(scrollY, [0, 300], [0, -50])
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0])
  const scale = useTransform(scrollY, [0, 300], [1, 0.8])

  const services = [
    {
      icon: Truck,
      title: "Pengurusan Izin Transportasi",
      description: "Perizinan lengkap untuk berbagai jenis kendaraan komersial dan operasional",
      features: ["Kir", "STNK", "SIM Umum", "Izin Trayek"]
    },
    {
      icon: Shield,
      title: "Kepatuhan Regulasi",
      description: "Memastikan semua operasional transportasi memenuhi standar regulasi terkini",
      features: ["Audit Regulasi", "Dokumentasi", "Pelaporan", "Update Kebijakan"]
    },
    {
      icon: Clock,
      title: "Manajemen Armada",
      description: "Solusi terintegrasi untuk pengelolaan armada transportasi yang efisien",
      features: ["Scheduling", "Maintenance", "Tracking", "Reporting"]
    }
  ]

  const benefits = [
    {
      icon: TrendingUp,
      title: "Efisiensi Biaya",
      description: "Mengurangi biaya operasional hingga 30% dengan manajemen yang tepat"
    },
    {
      icon: Shield,
      title: "Kepastian Hukum",
      description: "Perlindungan hukum penuh untuk semua aktivitas transportasi"
    },
    {
      icon: Clock,
      title: "Waktu Cepat",
      description: "Proses pengurusan izin dan dokumen lebih cepat dan efisien"
    },
    {
      icon: Users,
      title: "Tim Profesional",
      description: "Didukung oleh tenaga ahli berpengalaman di bidang transportasi"
    }
  ]

  const stats = [
    { value: "500+", label: "Klien Puas" },
    { value: "10+", label: "Tahun Pengalaman" },
    { value: "1000+", label: "Izin Diselesaikan" },
    { value: "24/7", label: "Dukungan" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-cyan-400/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            style={{ y: heroY, opacity: heroOpacity, scale }}
          >
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div 
                className="space-y-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <motion.div 
                  className="inline-flex items-center px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <span className="text-blue-400 text-sm font-medium">🚛 Jasa Pengurusan Transportasi Terpercaya</span>
                </motion.div>
                <motion.h1 
                  className="text-4xl lg:text-6xl font-bold text-white leading-tight"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                    PT ARMADA NUSANTARA ETHIX
                  </span>
                </motion.h1>
                <motion.p 
                  className="text-xl text-gray-300 leading-relaxed"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  Solusi terintegrasi untuk pengurusan perizinan dan manajemen transportasi. 
                  Kami membantu bisnis Anda beroperasi secara legal dan efisien dengan dukungan 
                  Meta Ads untuk reach maksimal.
                </motion.p>
              </motion.div>
              
              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button className="bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 flex items-center gap-2">
                    Konsultasi Gratis
                    <ArrowRight size={20} />
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button variant="outline" className="border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-white font-semibold px-8 py-3 rounded-full transition-all duration-300">
                    Lihat Layanan
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div 
                className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                {stats.map((stat, index) => (
                  <motion.div 
                    key={index} 
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <div className="text-2xl lg:text-3xl font-bold text-cyan-400">{stat.value}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="relative z-10">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Card className="bg-slate-800/50 backdrop-blur-md border-slate-700">
                    <CardContent className="p-8">
                      <div className="space-y-6">
                        <div className="text-center">
                          <h3 className="text-2xl font-bold text-white mb-2">Meta Ads Integration</h3>
                          <p className="text-gray-400">Maksimalkan jangkauan bisnis transportasi Anda</p>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          {[
                            { icon: BarChart3, title: "Targeted Ads", desc: "Iklan yang tepat sasaran" },
                            { icon: Target, title: "High ROI", desc: "Pengembalian investasi maksimal" },
                            { icon: Zap, title: "Fast Results", desc: "Hasil cepat terukur" },
                            { icon: Globe, title: "Global Reach", desc: "Jangkauan luas" }
                          ].map((item, index) => (
                            <motion.div
                              key={index}
                              className="bg-gradient-to-br from-blue-500/20 to-cyan-400/20 p-4 rounded-lg border border-blue-500/30"
                              whileHover={{ scale: 1.05, y: -5 }}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ 
                                type: "spring", 
                                stiffness: 300, 
                                damping: 10,
                                duration: 0.5, 
                                delay: 0.8 + index * 0.1 
                              }}
                            >
                              <item.icon className="text-cyan-400 mb-2" size={24} />
                              <div className="text-white font-semibold">{item.title}</div>
                              <div className="text-gray-400 text-sm">{item.desc}</div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Layanan Unggulan Kami
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Solusi lengkap untuk kebutuhan pengurusan transportasi perusahaan Anda
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <Card 
                  className={`bg-slate-800/50 backdrop-blur-md border-slate-700 cursor-pointer transition-all duration-300 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-400/20 h-full ${
                    activeService === index ? 'border-cyan-400 shadow-lg shadow-cyan-400/20' : ''
                  }`}
                  onMouseEnter={() => setActiveService(index)}
                >
                  <CardContent className="p-8">
                    <motion.div 
                      className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg mb-6"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      <service.icon className="text-white" size={32} />
                    </motion.div>
                    <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                    <p className="text-gray-300 mb-6">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <motion.li 
                          key={featureIndex} 
                          className="flex items-center text-gray-300"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 + featureIndex * 0.05 }}
                          viewport={{ once: true }}
                        >
                          <CheckCircle className="text-cyan-400 mr-2" size={16} />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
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
                Mengapa Memilih <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">PT ARMADA NUSANTARA ETHIX</span>?
              </h2>
              <p className="text-xl text-gray-300">
                Kami adalah mitra terpercaya untuk solusi transportasi yang komprehensif dan terintegrasi dengan teknologi terkini.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex-shrink-0">
                      <benefit.icon className="text-white" size={24} />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">{benefit.title}</h4>
                      <p className="text-gray-300 text-sm">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-400/20 rounded-2xl blur-xl"></div>
              <Card className="relative bg-slate-800/50 backdrop-blur-md border-slate-700">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-white text-center">Platform Digital Terintegrasi</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                        <span className="text-gray-300">Tracking Real-time</span>
                        <div className="w-24 h-2 bg-slate-600 rounded-full overflow-hidden">
                          <div className="w-20 h-full bg-gradient-to-r from-blue-500 to-cyan-400"></div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                        <span className="text-gray-300">Automated Reporting</span>
                        <div className="w-24 h-2 bg-slate-600 rounded-full overflow-hidden">
                          <div className="w-20 h-full bg-gradient-to-r from-blue-500 to-cyan-400"></div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                        <span className="text-gray-300">Meta Ads Integration</span>
                        <div className="w-24 h-2 bg-slate-600 rounded-full overflow-hidden">
                          <div className="w-20 h-full bg-gradient-to-r from-blue-500 to-cyan-400"></div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                        <span className="text-gray-300">Compliance Monitoring</span>
                        <div className="w-24 h-2 bg-slate-600 rounded-full overflow-hidden">
                          <div className="w-20 h-full bg-gradient-to-r from-blue-500 to-cyan-400"></div>
                        </div>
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
      <motion.section 
        className="py-20 bg-gradient-to-r from-blue-600 to-cyan-500"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            className="text-3xl lg:text-4xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Siap Meningkatkan Efisiensi Transportasi Anda?
          </motion.h2>
          <motion.p 
            className="text-xl text-white/90 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Konsultasikan kebutuhan transportasi Anda dengan tim profesional kami
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-full transition-all duration-300">
                Hubungi Kami Sekarang
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 font-semibold px-8 py-3 rounded-full transition-all duration-300">
                Download Brochure
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      <Footer />
    </div>
  )
}