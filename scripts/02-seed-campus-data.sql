-- Seed campus data for different categories

-- Academic Data
INSERT INTO campus_data (category, title, content, metadata) VALUES
('Akademik', 'Jadwal Perkuliahan Semester Ganjil 2024', 'Perkuliahan dimulai pada 2 September 2024 dan berakhir pada 15 Desember 2024. Ujian akhir semester dijadwalkan pada 16-27 Desember 2024.', '{"start_date": "2024-09-02", "end_date": "2024-12-15", "exam_period": "2024-12-16 to 2024-12-27"}'),
('Akademik', 'Persyaratan Kelulusan', 'Mahasiswa harus menyelesaikan minimal 144 SKS dengan IPK minimal 2.0. Setiap mata kuliah harus mendapat nilai minimal D.', '{"min_sks": 144, "min_gpa": 2.0, "min_grade": "D"}'),
('Akademik', 'Proses Pengajuan KRS', 'KRS dapat diajukan melalui portal akademik setelah pembayaran biaya kuliah dikonfirmasi. Batas waktu pengajuan KRS adalah 1 minggu setelah perkuliahan dimulai.', '{"deadline_days": 7, "requirement": "payment_confirmed"}');

-- Administration Data
INSERT INTO campus_data (category, title, content, metadata) VALUES
('Administrasi', 'Biaya Pendaftaran Semester', 'Biaya pendaftaran semester baru adalah Rp 500.000 untuk mahasiswa reguler dan Rp 750.000 untuk mahasiswa transfer.', '{"regular_fee": 500000, "transfer_fee": 750000, "currency": "IDR"}'),
('Administrasi', 'Proses Beasiswa', 'Beasiswa tersedia untuk mahasiswa berprestasi dan kurang mampu. Pendaftaran beasiswa dibuka setiap awal semester dengan deadline 2 minggu setelah pembukaan.', '{"types": ["merit", "need-based"], "deadline_weeks": 2}'),
('Administrasi', 'Surat Keterangan Aktif Kuliah', 'Surat keterangan aktif kuliah dapat diajukan melalui bagian administrasi akademik. Proses penerbitan memakan waktu 2-3 hari kerja.', '{"processing_days": 3, "location": "Academic Administration Office"}');

-- Facilities Data
INSERT INTO campus_data (category, title, content, metadata) VALUES
('Fasilitas', 'Jam Operasional Perpustakaan', 'Senin-Jumat: 08:00-17:00, Sabtu: 09:00-14:00, Minggu: Tutup. Perpustakaan menyediakan 50.000+ koleksi buku dan akses e-journal.', '{"weekday_hours": "08:00-17:00", "saturday_hours": "09:00-14:00", "collections": 50000}'),
('Fasilitas', 'Fasilitas Laboratorium', 'Kampus memiliki 15 laboratorium dengan peralatan modern untuk mendukung pembelajaran praktis. Reservasi lab dapat dilakukan melalui sistem online.', '{"total_labs": 15, "reservation_system": "online"}'),
('Fasilitas', 'Kantin dan Area Makan', 'Tersedia 3 kantin di berbagai lokasi kampus dengan harga terjangkau. Jam operasional kantin adalah 07:00-18:00 setiap hari kerja.', '{"total_canteens": 3, "operating_hours": "07:00-18:00"}');

-- IT Data
INSERT INTO campus_data (category, title, content, metadata) VALUES
('IT', 'Akses Email Kampus', 'Email kampus dapat diakses melalui webmail.kampus.ac.id atau dikonfigurasi di aplikasi email. Username adalah NIM@kampus.ac.id.', '{"webmail_url": "webmail.kampus.ac.id", "format": "NIM@kampus.ac.id"}'),
('IT', 'Koneksi WiFi Kampus', 'WiFi kampus tersedia di seluruh area dengan SSID "KAMPUS-WIFI". Koneksi memerlukan autentikasi menggunakan akun email kampus.', '{"ssid": "KAMPUS-WIFI", "authentication": "email"}'),
('IT', 'Sistem Portal Akademik', 'Portal akademik dapat diakses di portal.kampus.ac.id untuk melihat jadwal, nilai, dan mengurus KRS. Support tersedia di it-support@kampus.ac.id.', '{"url": "portal.kampus.ac.id", "support_email": "it-support@kampus.ac.id"}');
