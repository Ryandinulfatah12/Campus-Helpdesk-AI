#!/usr/bin/env node
// Seed script for PostgreSQL: runs scripts/02-seed-campus-data.sql and inserts sample FAQs

const fs = require("fs");
const path = require("path");
const { Client } = require("pg");
require("dotenv").config();

// Build connection string from DATABASE_URL or individual PG_* env vars
const buildDatabaseUrl = () => {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
  const user = process.env.PGUSER;
  const pass = process.env.PGPASSWORD;
  const host = process.env.PGHOST || "localhost";
  const port = process.env.PGPORT || "5432";
  const db = process.env.PGDATABASE || "helpdesk";
  if (!user || !pass) return null;
  return `postgresql://${encodeURIComponent(user)}:${encodeURIComponent(
    pass
  )}@${host}:${port}/${db}`;
};

const databaseUrl = buildDatabaseUrl();
if (!databaseUrl) {
  console.error("DATABASE_URL or PGUSER/PGPASSWORD must be set in environment");
  process.exit(1);
}

const faqSamples = [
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
];

async function run() {
  const client = new Client({ connectionString: databaseUrl });
  await client.connect();

  try {
    // First, run the campus data SQL file if present
    const campusSqlPath = path.join(__dirname, "02-seed-campus-data.sql");
    if (fs.existsSync(campusSqlPath)) {
      const sql = fs.readFileSync(campusSqlPath, "utf8");
      console.log("Running campus data SQL seed...");
      await client.query("BEGIN");
      try {
        await client.query(sql);
        await client.query("COMMIT");
        console.log("Campus data seeded from 02-seed-campus-data.sql");
      } catch (err) {
        await client.query("ROLLBACK");
        console.error("Error running campus data SQL:", err.message || err);
        throw err;
      }
    } else {
      console.warn(
        "02-seed-campus-data.sql not found, skipping SQL-based campus data seed"
      );
    }

    // Next, insert sample FAQs (idempotent using ON CONFLICT DO NOTHING)
    console.log("Seeding sample FAQs...");
    for (const faq of faqSamples) {
      const insertText = `
        INSERT INTO faqs (question, answer, category, keywords)
        VALUES ($1, $2, $3, $4)
        ON CONFLICT DO NOTHING
      `;
      await client.query(insertText, [
        faq.question,
        faq.answer,
        faq.category,
        faq.keywords,
      ]);
    }
    console.log("Sample FAQs seeded.");
  } finally {
    await client.end();
  }
}

run().catch((err) => {
  console.error("Error seeding Postgres:", err);
  process.exit(1);
});
