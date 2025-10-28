import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

const sampleFAQs = [
  {
    question: "Bagaimana cara mengurus KRS?",
    answer:
      "KRS (Kartu Rencana Studi) dapat diurus melalui portal akademik. Masuk dengan akun Anda, pilih menu KRS, dan pilih mata kuliah yang ingin diambil. Pastikan Anda sudah membayar biaya kuliah sebelum mengurus KRS.",
    category: "Akademik",
    keywords: "krs, kartu rencana studi, pendaftaran mata kuliah",
  },
  {
    question: "Jam operasional perpustakaan?",
    answer:
      "Perpustakaan buka Senin-Jumat pukul 08:00-17:00, Sabtu pukul 09:00-14:00, dan tutup pada hari Minggu. Untuk informasi lebih lanjut, hubungi bagian perpustakaan di ext. 2345.",
    category: "Fasilitas",
    keywords: "perpustakaan, jam buka, fasilitas",
  },
  {
    question: "Bagaimana cara reset password email kampus?",
    answer:
      "Kunjungi halaman login email kampus dan klik 'Lupa Password'. Ikuti instruksi yang dikirim ke email alternatif Anda. Jika masalah berlanjut, hubungi IT Support di it-support@kampus.ac.id.",
    category: "IT",
    keywords: "password, email, reset, login",
  },
  {
    question: "Berapa biaya pendaftaran semester baru?",
    answer:
      "Biaya pendaftaran semester baru adalah Rp 500.000 untuk mahasiswa reguler. Pembayaran dapat dilakukan melalui transfer bank atau di loket administrasi. Hubungi bagian keuangan untuk detail lebih lanjut.",
    category: "Administrasi",
    keywords: "biaya, pendaftaran, pembayaran, semester",
  },
  {
    question: "Kapan jadwal ujian akhir semester?",
    answer:
      "Jadwal ujian akhir semester biasanya diumumkan 2 minggu sebelum pelaksanaan. Cek portal akademik atau hubungi bagian akademik untuk jadwal terbaru.",
    category: "Akademik",
    keywords: "ujian, jadwal, semester, uas",
  },
]

export async function seedDatabase() {
  try {
    console.log("Seeding FAQs...")

    for (const faq of sampleFAQs) {
      await sql`
        INSERT INTO faqs (question, answer, category, keywords)
        VALUES (${faq.question}, ${faq.answer}, ${faq.category}, ${faq.keywords})
        ON CONFLICT DO NOTHING
      `
    }

    console.log("Database seeding completed!")
  } catch (error) {
    console.error("Error seeding database:", error)
    throw error
  }
}
