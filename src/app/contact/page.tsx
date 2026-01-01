"use client"

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import Header from '@/components/layout/header'
import Footer from '@/components/layout/footer'
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  Send,
  MessageSquare,
  Calendar,
  Users
} from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Handle form submission here
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Telepon",
      content: "085285703582",
      description: "Senin - Jumat, 08:00 - 17:00"
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@armadanusantaraethix.com",
      description: "Respon dalam 24 jam"
    },
    {
      icon: MapPin,
      title: "Alamat",
      content: "Gedung Graha Krama Yudha Lantai 4 Unit B",
      description: "Jl. Hj Tutty Alawiyah No. 43, Duren Tiga, Pancoran, Jakarta Selatan"
    },
    {
      icon: Clock,
      title: "Jam Operasional",
      content: "Senin - Jumat: 08:00 - 17:00",
      description: "Sabtu: 09:00 - 13:00"
    }
  ]

  const faqs = [
    {
      question: "Berapa lama proses pengurusan KIR?",
      answer: "Proses KIR biasanya memakan waktu 7-14 hari kerja, tergantung pada kondisi kendaraan dan kelengkapan dokumen."
    },
    {
      question: "Apakah menyediakan layanan darurat?",
      answer: "Ya, kami menyediakan layanan darurat untuk kebutuhan mendesak dengan biaya tambahan."
    },
    {
      question: "Bagaimana sistem pembayaran?",
      answer: "Kami menerima transfer bank, kartu kredit, dan sistem pembayaran digital lainnya."
    },
    {
      question: "Apakah ada garansi untuk layanan?",
      answer: "Ya, semua layanan kami dilengkapi dengan garansi kepuasan dan dukungan purna jual."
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
              Hubungi <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Kami</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Siap membantu kebutuhan transportasi dan perizinan Anda. 
              Tim profesional kami siap memberikan solusi terbaik untuk bisnis Anda.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <Card key={index} className="bg-slate-800/50 backdrop-blur-md border-slate-700 hover:border-cyan-400 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg mx-auto mb-4">
                    <info.icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{info.title}</h3>
                  <p className="text-cyan-400 font-semibold mb-1">{info.content}</p>
                  <p className="text-gray-400 text-sm">{info.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card className="bg-slate-800/50 backdrop-blur-md border-slate-700">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-white">Kirim Pesan</CardTitle>
                  <p className="text-gray-300">Isi form di bawah ini dan kami akan segera menghubungi Anda</p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Nama Lengkap *
                        </label>
                        <Input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="bg-slate-700/50 border-slate-600 text-white placeholder-gray-400 focus:border-cyan-400"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Email *
                        </label>
                        <Input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="bg-slate-700/50 border-slate-600 text-white placeholder-gray-400 focus:border-cyan-400"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Telepon *
                        </label>
                        <Input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="bg-slate-700/50 border-slate-600 text-white placeholder-gray-400 focus:border-cyan-400"
                          placeholder="08123456789"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Perusahaan
                        </label>
                        <Input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          className="bg-slate-700/50 border-slate-600 text-white placeholder-gray-400 focus:border-cyan-400"
                          placeholder="PT Example"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Layanan yang Dibutuhkan
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 text-white rounded-lg focus:border-cyan-400 focus:outline-none"
                      >
                        <option value="">Pilih Layanan</option>
                        <option value="kir">Pengurusan KIR</option>
                        <option value="stnk">Perpanjangan STNK</option>
                        <option value="trayek">Izin Trayek</option>
                        <option value="management">Manajemen Armada</option>
                        <option value="digital">Digital Marketing</option>
                        <option value="other">Lainnya</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Pesan *
                      </label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={4}
                        className="bg-slate-700/50 border-slate-600 text-white placeholder-gray-400 focus:border-cyan-400 resize-none"
                        placeholder="Jelaskan kebutuhan Anda..."
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white font-semibold py-3 rounded-full transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                    >
                      <Send size={20} />
                      Kirim Pesan
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Map & Additional Info */}
            <div className="space-y-8">
              <Card className="bg-slate-800/50 backdrop-blur-md border-slate-700">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-white">Lokasi Kami</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-slate-700 rounded-lg flex items-center justify-center mb-4">
                    <div className="text-center">
                      <MapPin className="text-cyan-400 mx-auto mb-2" size={48} />
                      <p className="text-gray-300">Peta Interaktif</p>
                      <p className="text-gray-400 text-sm">Gedung Graha Krama Yudha</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-gray-300">
                      <strong className="text-white">Alamat:</strong><br />
                      Gedung Graha Krama Yudha Lantai 4 Unit B<br />
                      Jl. Hj Tutty Alawiyah No. 43<br />
                      Duren Tiga, Pancoran<br />
                      Jakarta Selatan, DKI Jakarta
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 backdrop-blur-md border-slate-700">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-white">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white font-semibold py-3 rounded-full transition-all duration-300 flex items-center justify-center gap-2">
                    <Calendar size={20} />
                    Jadwalkan Konsultasi
                  </Button>
                  <Button variant="outline" className="w-full border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-white font-semibold py-3 rounded-full transition-all duration-300 flex items-center justify-center gap-2">
                    <MessageSquare size={20} />
                    Live Chat Support
                  </Button>
                  <Button variant="outline" className="w-full border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-white font-semibold py-3 rounded-full transition-all duration-300 flex items-center justify-center gap-2">
                    <Users size={20} />
                    Request Callback
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Pertanyaan yang sering diajukan tentang layanan kami
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <Card key={index} className="bg-slate-800/50 backdrop-blur-md border-slate-700">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-white mb-3">{faq.question}</h3>
                  <p className="text-gray-300">{faq.answer}</p>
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
            Siap Memulai Proyek Anda?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Hubungi kami sekarang dan dapatkan solusi transportasi terbaik untuk bisnis Anda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105">
              Hubungi Sekarang
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 font-semibold px-8 py-3 rounded-full transition-all duration-300">
              Download Brochure
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}