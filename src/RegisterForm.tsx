import React, { useState } from 'react';
import { Mail, Lock, Calendar, UserPlus } from 'lucide-react';

export default function RegisterForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [event, setEvent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Registrasi Berhasil!\nEmail: ${email}\nEvent: ${event}`);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <div className="w-full max-w-md space-y-6 rounded-2xl bg-white p-8 shadow-xl">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
            <UserPlus size={28} /> 
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Register Event</h2>
          <p className="text-sm text-slate-500">Silahkan isi data diri untuk mendaftar</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Input Email */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
              <input
                type="email"
                className="w-full rounded-lg border border-slate-300 py-2 pl-10 pr-4 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 transition-all"
                placeholder="contoh@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Input Password */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
              <input
                type="password"
                className="w-full rounded-lg border border-slate-300 py-2 pl-10 pr-4 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 transition-all"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Dropdown Event */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Pilih Event</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
              <select
                className="w-full appearance-none rounded-lg border border-slate-300 py-2 pl-10 pr-4 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 transition-all bg-white"
                value={event}
                onChange={(e) => setEvent(e.target.value)}
                required
              >
                <option value="" disabled>Pilih event yang diikuti</option>
                <option value="Workshop">Workshop</option>
                <option value="Infovest">Infovest</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-green-600 py-2.5 font-semibold text-white shadow-md hover:bg-green-700 active:scale-95 transition-all"
          >
            Daftar Sekarang
          </button>
        </form>
      </div>
    </div>
  );
}