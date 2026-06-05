import axios from 'axios'

const api = axios.create({
  // Paksa ke localhost jika env bermasalah, pastikan menggunakan http (bukan https)
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  // WAJIB: Agar browser mengirimkan cookie/session saat di localhost
  withCredentials: true, 
})

// Tambahkan token di setiap request secara otomatis
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}, (error) => {
  return Promise.reject(error)
})

// Handle token expired atau error lainnya
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Jika server mati atau CORS error, error.response akan undefined
    if (!error.response) {
      console.error("Network Error / Server Mati / CORS Blocked");
    }

    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      // Gunakan ini hanya jika tidak sedang di halaman login agar tidak looping
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

export default api