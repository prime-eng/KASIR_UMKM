import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [mode, setMode] = useState('admin')
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState(localStorage.getItem('login_error') || '')
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  useEffect(() => {
    if (error) localStorage.setItem('login_error', error)
    else localStorage.removeItem('login_error')
  }, [error])

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    try {
      // 1. Kirim request ke backend (Pastikan backend kirim objek user.role)
      const res = await api.post('/auth/login', { ...form, role: mode })
      const { user, token } = res.data

      // 2. Simpan ke Context & LocalStorage
      login(user, token)
      
      // 3. LOGIKA NAVIGASI (SINKRON DENGAN App.jsx)
      const userRole = user.role.toLowerCase();
      
      if (userRole === 'admin') {
        // DIUBAH: Sesuai dengan <Route path="/dashboard" ... /> di App.jsx
        navigate('/dashboard'); 
      } else {
        // Sesuai dengan <Route path="/kasir" ... /> di App.jsx
        navigate('/kasir');
      }

    } catch (err) {
      setError(err.response?.data?.message || 'Akses ditolak. Cek kredensial Anda.')
    } finally {
      setLoading(false)
    }
  }

  const isAdmin = mode === 'admin'

  return (
    <div style={s.container(isAdmin)}>
      <div style={s.glow(isAdmin)} />
      
      <div style={s.card}>
        {/* Toggle Switcher */}
        <div style={s.switcher}>
          <div style={s.switcherBg(isAdmin)} />
          <button type="button" onClick={() => setMode('admin')} style={s.switchBtn(isAdmin)}>Admin</button>
          <button type="button" onClick={() => setMode('kasir')} style={s.switchBtn(!isAdmin)}>Kasir</button>
        </div>

        {/* Branding */}
        <div style={{ textAlign: 'center', marginBottom: '35px' }}>
          <h1 style={s.logo}>UMKM<span style={s.logoAccent(isAdmin)}>KASIR</span></h1>
          <p style={s.subtitle}>Manajemen Keuangan & Pengelolaan Produk</p>
        </div>

        {/* Error Alert */}
        {error && (
          <div style={s.errorBox}>
            <div style={s.errorIcon}>✕</div>
            <div style={{ fontSize: '12px', fontWeight: '500' }}>{error}</div>
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div style={s.inputGroup}>
            <label style={s.label}>Username / ID</label>
            <input
              type="text"
              name="username"
              placeholder="Masukkan ID Anda"
              value={form.username}
              onChange={handleChange}
              style={s.input}
              required
            />
          </div>

          <div style={s.inputGroup}>
            <label style={s.label}>Kata Sandi</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPass ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                style={s.input}
                required
              />
              <button 
                type="button"
                onClick={() => setShowPass(!showPass)}
                style={s.eyeBtn}
              >
                {showPass ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} style={s.btnSubmit(isAdmin)}>
            {loading ? 'MENGECEK...' : `MASUK ${mode.toUpperCase()}`}
          </button>
        </form>

        <footer style={s.footer}>
          Sistem Terenkripsi &bull; 2026
        </footer>
      </div>
    </div>
  )
}

const s = {
  container: (isAdmin) => ({
    height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#020617', position: 'relative', overflow: 'hidden'
  }),
  glow: (isAdmin) => ({
    position: 'absolute', width: '800px', height: '800px', borderRadius: '50%',
    background: isAdmin 
      ? 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, rgba(15,23,42,0) 70%)'
      : 'radial-gradient(circle, rgba(16,185,129,0.08) 0%, rgba(15,23,42,0) 70%)',
    top: '-20%', left: '-10%', transition: 'all 0.8s ease'
  }),
  card: {
    width: '100%', maxWidth: '380px', padding: '45px', zIndex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(25px)',
    borderRadius: '32px', border: '1px solid rgba(255,255,255,0.05)',
    boxShadow: '0 25px 50px -12px rgba(0,0,0,0.7)'
  },
  switcher: {
    display: 'flex', position: 'relative', backgroundColor: 'rgba(2, 6, 23, 0.8)',
    padding: '6px', borderRadius: '16px', marginBottom: '35px'
  },
  switcherBg: (isAdmin) => ({
    position: 'absolute', width: '48%', height: '84%', top: '8%',
    left: isAdmin ? '2%' : '50%', 
    backgroundColor: isAdmin ? '#6366f1' : '#059669',
    borderRadius: '12px', transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
  }),
  switchBtn: (active) => ({
    flex: 1, padding: '12px', border: 'none', background: 'none',
    color: active ? '#fff' : '#475569', fontSize: '14px', fontWeight: '700', cursor: 'pointer', zIndex: 1
  }),
  logo: { fontSize: '26px', color: '#fff', letterSpacing: '2px', margin: 0, fontWeight: '800' },
  logoAccent: (isAdmin) => ({ color: isAdmin ? '#818cf8' : '#34d399' }),
  subtitle: { fontSize: '11px', color: '#64748b', marginTop: '5px', textTransform: 'uppercase' },
  errorBox: {
    display: 'flex', alignItems: 'center', gap: '10px', padding: '12px',
    backgroundColor: 'rgba(220, 38, 38, 0.15)', border: '1px solid rgba(220, 38, 38, 0.2)',
    borderRadius: '14px', color: '#fca5a5', marginBottom: '25px'
  },
  errorIcon: {
    width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#dc2626',
    color: '#fff', fontSize: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center'
  },
  inputGroup: { marginBottom: '20px' },
  label: { color: '#475569', fontSize: '10px', fontWeight: '700', marginBottom: '8px', display: 'block' },
  input: {
    width: '100%', padding: '15px 45px 15px 18px', boxSizing: 'border-box', backgroundColor: '#020617',
    border: '1px solid #1e293b', borderRadius: '14px', color: '#fff', outline: 'none', fontSize: '14px'
  },
  eyeBtn: {
    position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)',
    background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: '#64748b',
    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '5px'
  },
  btnSubmit: (isAdmin) => ({
    width: '100%', padding: '16px', border: 'none', borderRadius: '14px',
    backgroundColor: isAdmin ? '#4f46e5' : '#064e3b',
    color: '#fff', fontWeight: '800', fontSize: '14px', cursor: 'pointer',
    marginTop: '10px', boxShadow: isAdmin ? '0 10px 20px -5px rgba(79,70,229,0.5)' : '0 10px 20px -5px rgba(6,78,59,0.5)'
  }),
  footer: { textAlign: 'center', marginTop: '35px', color: '#334155', fontSize: '10px' }
}