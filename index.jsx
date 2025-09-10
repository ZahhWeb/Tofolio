/* Single-file React portfolio component (default export) Usage:

1. Create a React project (Vite or Create React App).


2. Install Tailwind CSS and Framer Motion. npm install framer-motion


3. Place this file as Portfolio.jsx and import it in App.jsx: import Portfolio from './Portfolio' then render <Portfolio />.


4. Tailwind must be configured in the host project.



This component is self-contained UI-wise and uses Tailwind classes and framer-motion for subtle animations. */

import React from 'react'; import { motion } from 'framer-motion';

const projects = [ { id: 1, title: 'Toko Online Sederhana', desc: 'Website grosir + keranjang belanja + checkout sederhana dengan QR/WA.', tech: ['React', 'Tailwind', 'Firebase'], link: '#' }, { id: 2, title: 'Dashboard Supir Bus', desc: 'Panel supir dengan GPS, notifikasi dekat tujuan, status penumpang.', tech: ['React', 'Map API', 'Socket'], link: '#' }, { id: 3, title: 'ESP32 Voice Assistant Demo', desc: 'Prototipe integrasi suara microcontroller ke server AI.', tech: ['ESP32', 'Flask', 'WebSocket'], link: '#' } ];

const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind', 'Flask', 'SQLite', 'Arduino'];

export default function Portfolio() { return ( <div className="min-h-screen bg-gray-50 text-gray-900"> <header className="max-w-5xl mx-auto px-6 py-8 flex items-center justify-between"> <div> <h1 className="text-2xl font-bold">Hamzah Wel</h1> <p className="text-sm text-gray-600">Fullstack + Embedded | Web, IoT, & Security</p> </div> <nav className="space-x-4 text-sm"> <a href="#projects" className="hover:underline">Projects</a> <a href="#skills" className="hover:underline">Skills</a> <a href="#contact" className="hover:underline">Contact</a> </nav> </header>

<main className="max-w-5xl mx-auto px-6 pb-16">
    {/* HERO */}
    <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-12">
      <motion.div
        initial={{ x: -30, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Hai, saya Hamzah —
          <span className="text-indigo-600"> developer</span>
        </h2>
        <p className="mt-4 text-gray-700">Saya membuat aplikasi web, dashboard IoT, dan prototype keamanan untuk edukasi. Lihat beberapa proyek saya di bawah.</p>

        <div className="mt-6 flex gap-3">
          <a href="#contact" className="inline-block px-5 py-2 rounded-lg bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700">Hubungi</a>
          <a href="#projects" className="inline-block px-5 py-2 rounded-lg border border-gray-200">Lihat proyek</a>
        </div>
      </motion.div>

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl p-6 shadow-md"
      >
        <p className="text-sm text-gray-500">Kontak cepat</p>
        <div className="mt-4 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">HW</div>
          <div>
            <div className="font-semibold">Hamzah Wel</div>
            <div className="text-xs text-gray-500">hamzah@example.com</div>
            <div className="text-xs text-gray-500">Bandung, Indonesia</div>
          </div>
        </div>

        <ul className="mt-6 space-y-3 text-sm">
          <li className="flex items-center justify-between">
            <span>Resume</span>
            <a className="text-indigo-600 text-sm hover:underline" href="#">Download</a>
          </li>
          <li className="flex items-center justify-between">
            <span>GitHub</span>
            <a className="text-indigo-600 text-sm hover:underline" href="#">github.com/hamzah</a>
          </li>
        </ul>
      </motion.div>
    </section>

    {/* PROJECTS */}
    <section id="projects" className="mb-12">
      <h3 className="text-2xl font-bold mb-4">Proyek Pilihan</h3>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.a
            key={p.id}
            href={p.link}
            className="block bg-white p-5 rounded-2xl shadow hover:shadow-lg transition-shadow"
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.08 }}
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-indigo-50 to-indigo-100 flex items-center justify-center font-bold text-indigo-700">P{p.id}</div>
              <div>
                <h4 className="font-semibold text-lg">{p.title}</h4>
                <p className="text-sm text-gray-600 mt-1">{p.desc}</p>
                <div className="mt-3 text-xs text-gray-500 flex flex-wrap gap-2">
                  {p.tech.map(t => (
                    <span key={t} className="px-2 py-1 bg-gray-100 rounded">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>

    {/* SKILLS */}
    <section id="skills" className="mb-12">
      <h3 className="text-2xl font-bold mb-4">Skill & Tools</h3>
      <div className="flex flex-wrap gap-3">
        {skills.map(s => (
          <span key={s} className="px-3 py-1 rounded-full bg-white shadow-sm text-sm">{s}</span>
        ))}
      </div>
    </section>

    {/* CONTACT */}
    <section id="contact" className="mb-12 grid md:grid-cols-2 gap-8 items-start">
      <div>
        <h3 className="text-2xl font-bold mb-4">Kontak</h3>
        <p className="text-gray-700 mb-4">Ingin diskusi proyek, kolaborasi, atau minta kode contoh? Kirim pesan singkat.</p>

        <form className="space-y-4 bg-white rounded-2xl p-6 shadow">
          <div>
            <label className="text-sm">Nama</label>
            <input className="w-full mt-1 px-3 py-2 border rounded-lg" placeholder="Nama kamu" />
          </div>
          <div>
            <label className="text-sm">Email</label>
            <input className="w-full mt-1 px-3 py-2 border rounded-lg" placeholder="Email" />
          </div>
          <div>
            <label className="text-sm">Pesan</label>
            <textarea className="w-full mt-1 px-3 py-2 border rounded-lg" rows={4} placeholder="Tulis pesan..." />
          </div>
          <div className="flex justify-end">
            <button type="button" className="px-4 py-2 bg-indigo-600 text-white rounded-lg">Kirim</button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow">
        <h4 className="font-semibold">Info tambahan</h4>
        <p className="text-sm text-gray-600 mt-3">Saya juga membuat tutorial dan contoh kode untuk ESP32, Flask, dan proyek IoT. Kalau mau contoh khusus, tulis di pesan.</p>

        <div className="mt-4 text-sm text-gray-500">
          <div>Availability: Open for small projects</div>
          <div className="mt-2">Languages: Indonesian (ID), English (EN)</div>
        </div>
      </div>
    </section>

    <footer className="text-center text-sm text-gray-500 py-8">© {new Date().getFullYear()} Hamzah Wel — Built with React & Tailwind</footer>
  </main>
</div>

); }

