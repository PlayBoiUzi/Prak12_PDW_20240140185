import { useState } from "react";

const menuItems = [
  { id: 1, name: "Kopi Hitam", price: 8000, desc: "Kopi robusta murni tanpa campuran" },
  { id: 2, name: "Kopi Susu", price: 12000, desc: "Kopi hitam dengan susu segar" },
  { id: 3, name: "Es Kopi", price: 13000, desc: "Kopi susu dingin dengan es batu" },
  { id: 4, name: "Cappuccino", price: 18000, desc: "Espresso dengan foam susu" },
  { id: 5, name: "Teh Manis", price: 6000, desc: "Teh celup dengan gula pasir" },
  { id: 6, name: "Cokelat Hangat", price: 15000, desc: "Susu hangat dengan cokelat bubuk" },
];

function Navbar() {
  return (
    <nav className="bg-amber-900 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">☕ Warung Kopi Nusantara</h1>
      <ul className="flex gap-6 text-sm">
        <li><a href="#home" className="hover:text-amber-300">Beranda</a></li>
        <li><a href="#menu" className="hover:text-amber-300">Menu</a></li>
        <li><a href="#kontak" className="hover:text-amber-300">Kontak</a></li>
      </ul>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="bg-amber-50 py-16 px-6 text-center">
      <h2 className="text-4xl font-bold text-amber-900 mb-4">Selamat Datang!</h2>
      <p className="text-gray-600 max-w-md mx-auto mb-6">
        Nikmati kopi pilihan kami yang diseduh dengan biji kopi lokal terbaik.
        Hangat, enak, dan terjangkau.
      </p>
      <a
        href="#menu"
        className="bg-amber-800 text-white px-6 py-2 rounded hover:bg-amber-700"
      >
        Lihat Menu
      </a>
    </section>
  );
}

function MenuCard({ item }) {
  return (
    <div className="border border-gray-200 rounded p-4 bg-white">
      <div className="text-3xl mb-2">☕</div>
      <h3 className="font-semibold text-gray-800">{item.name}</h3>
      <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
      <p className="text-amber-800 font-bold mt-2">
        Rp {item.price.toLocaleString("id-ID")}
      </p>
    </div>
  );
}

function Menu() {
  return (
    <section id="menu" className="py-12 px-6 bg-white">
      <h2 className="text-2xl font-bold text-center text-amber-900 mb-8">Menu Kami</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {menuItems.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

function Kontak() {
  const [pesan, setPesan] = useState("");
  const [terkirim, setTerkirim] = useState(false);

  function handleKirim() {
    if (pesan.trim()) {
      setTerkirim(true);
      setPesan("");
    }
  }

  return (
    <section id="kontak" className="bg-amber-50 py-12 px-6">
      <h2 className="text-2xl font-bold text-center text-amber-900 mb-6">Hubungi Kami</h2>
      <div className="max-w-md mx-auto">
        <p className="text-gray-600 text-sm mb-4">
          📍 Jl. Malioboro No. 10, Yogyakarta<br />
          📞 08123456789<br />
          🕗 Buka: 07.00 – 22.00
        </p>
        <textarea
          className="w-full border border-gray-300 rounded p-3 text-sm mb-3 focus:outline-none focus:border-amber-600"
          rows={4}
          placeholder="Tulis pesan atau pesanan kamu..."
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
        />
        <button
          onClick={handleKirim}
          className="bg-amber-800 text-white px-5 py-2 rounded hover:bg-amber-700 text-sm"
        >
          Kirim
        </button>
        {terkirim && (
          <p className="text-green-600 text-sm mt-2">✅ Pesan berhasil dikirim!</p>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-amber-900 text-white text-center py-4 text-sm">
      © 2024 Warung Kopi Nusantara. All rights reserved.
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <Hero />
      <Menu />
      <Kontak />
      <Footer />
    </div>
  );
}
