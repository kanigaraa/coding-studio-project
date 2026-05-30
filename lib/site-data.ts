import {
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  FileText,
  Gauge,
  Globe2,
  GraduationCap,
  LayoutDashboard,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  UsersRound
} from "lucide-react";

export const whatsappUrl =
  "https://wa.me/6281234567890?text=Halo%20Coding%20Studio%2C%20saya%20ingin%20konsultasi%20gratis%20tentang%20pembuatan%20website%20atau%20sistem.";

export const navItems = [
  { label: "Tentang", href: "#tentang" },
  { label: "Layanan", href: "#layanan" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "FAQ", href: "#faq" }
];

export const services = [
  {
    title: "Website Company Profile",
    description:
      "Website profesional untuk memperkuat identitas bisnis, sekolah, instansi, atau organisasi.",
    icon: Globe2
  },
  {
    title: "Landing Page Penjualan",
    description:
      "Halaman promosi yang fokus pada konversi, mudah dibaca, dan siap diarahkan ke WhatsApp.",
    icon: FileText
  },
  {
    title: "Dashboard Admin",
    description:
      "Dashboard internal untuk mengelola data, laporan, pengguna, transaksi, dan operasional harian.",
    icon: LayoutDashboard
  },
  {
    title: "Sistem Internal",
    description:
      "Aplikasi berbasis web untuk absensi, inventaris, pendaftaran, manajemen pelanggan, dan kebutuhan khusus.",
    icon: BriefcaseBusiness
  }
];

export const advantages = [
  {
    title: "Alur kerja jelas",
    description:
      "Kebutuhan dipetakan sejak awal agar fitur, timeline, dan output proyek mudah dipahami.",
    icon: CheckCircle2
  },
  {
    title: "Desain rapi dan responsif",
    description:
      "Tampilan dibuat modern, nyaman dibaca, dan optimal di desktop maupun mobile.",
    icon: Sparkles
  },
  {
    title: "Siap dipakai operasional",
    description:
      "Website dan sistem dibuat dengan struktur yang mudah dikembangkan sesuai kebutuhan bisnis.",
    icon: Gauge
  },
  {
    title: "Komunikasi praktis",
    description:
      "Proses konsultasi dan update progres dibuat sederhana melalui kanal komunikasi yang mudah diakses.",
    icon: MessageCircle
  }
];

export const portfolios = [
  {
    title: "Website UMKM Kuliner",
    category: "Company Profile",
    description:
      "Website katalog menu, profil usaha, galeri produk, dan CTA pemesanan via WhatsApp."
  },
  {
    title: "Dashboard Administrasi Sekolah",
    category: "Dashboard Admin",
    description:
      "Panel admin untuk data siswa, laporan pembayaran, pengumuman, dan rekap operasional."
  },
  {
    title: "Sistem Pendaftaran Online",
    category: "Sistem Internal",
    description:
      "Form pendaftaran digital, validasi data, status pengajuan, dan ekspor laporan sederhana."
  }
];

export const testimonials = [
  {
    quote:
      "Website baru kami terlihat jauh lebih profesional dan memudahkan calon pelanggan menghubungi tim.",
    name: "Rina Pratiwi",
    role: "Owner UMKM"
  },
  {
    quote:
      "Dashboard internal membantu pekerjaan administrasi lebih tertata dan mengurangi pencatatan manual.",
    name: "Ahmad Fauzi",
    role: "Pengelola Sekolah"
  },
  {
    quote:
      "Proses diskusi kebutuhan jelas, hasilnya sesuai prioritas, dan mudah digunakan oleh tim kecil kami.",
    name: "Dewi Lestari",
    role: "Founder Startup"
  }
];

export const faqs = [
  {
    question: "Apakah bisa konsultasi dulu sebelum mulai proyek?",
    answer:
      "Bisa. Konsultasi awal digunakan untuk memahami kebutuhan, target pengguna, fitur utama, dan perkiraan scope proyek."
  },
  {
    question: "Jenis website apa saja yang bisa dibuat?",
    answer:
      "Coding Studio dapat membantu pembuatan company profile, landing page, dashboard admin, dan sistem internal berbasis web."
  },
  {
    question: "Apakah desainnya responsive untuk mobile?",
    answer:
      "Ya. Layout dibuat mobile-first sehingga nyaman digunakan di ponsel, tablet, dan desktop."
  },
  {
    question: "Apakah bisa menyesuaikan kebutuhan bisnis saya?",
    answer:
      "Bisa. Setiap proyek dimulai dari pemetaan kebutuhan agar fitur yang dibuat relevan dengan proses kerja Anda."
  }
];

export const audience = [
  { label: "UMKM", icon: UsersRound },
  { label: "Sekolah", icon: GraduationCap },
  { label: "Instansi", icon: ShieldCheck },
  { label: "Startup kecil", icon: BarChart3 }
];
