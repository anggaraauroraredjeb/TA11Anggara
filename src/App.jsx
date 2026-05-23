import { useState } from 'react';
import ActivityItem from './ActivityItem';

function App() {
  // 1. State untuk menyimpan daftar aktivitas (Array)
  const [items, setItems] = useState([
    "Belajar React",
    "Mengerjakan Praktikum",
    "Review Materi"
  ]);

  // 2. State untuk menyimpan input teks aktivitas baru
  const [inputActivity, setInputActivity] = useState("");

  // Fungsi untuk menambahkan aktivitas baru ke dalam list
  const handleAddActivity = (e) => {
    e.preventDefault(); // Mencegah reload halaman saat submit form
    if (inputActivity.trim() === "") return; // Validasi agar tidak memasukkan teks kosong

    // Menambahkan item baru ke array state lama
    setItems([...items, inputActivity]);
    setInputActivity(""); // Mengosongkan kembali form input
  };

  // 3. Fungsi untuk menghapus aktivitas berdasarkan indeksnya
  const handleRemoveActivity = (indexToRemove) => {
    const updatedItems = items.filter((_, index) => index !== indexToRemove);
    setItems(updatedItems);
  };

  return (
    <div style={{ maxWidth: '400px', margin: '20px auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h3>Daftar Aktivitas Mahasiswa</h3>

      {/* Form untuk menambahkan aktivitas baru */}
      <form onSubmit={handleAddActivity} style={{ marginBottom: '20px', display: 'flex', gap: '8px' }}>
        <input
          type="text"
          placeholder="Masukkan aktivitas baru..."
          value={inputActivity}
          onChange={(e) => setInputActivity(e.target.value)}
          style={{ flex: 1, padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button type="submit" style={{ padding: '8px 12px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Tambah
        </button>
      </form>

      {/* 4. Conditional Rendering & 1. Rendering List */}
      {items.length === 0 ? (
        <p style={{ color: '#888', fontStyle: 'italic' }}>Belum ada aktivitas</p>
      ) : (
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {items.map((item, index) => (
            // 5. Mengirimkan data ke Child Component menggunakan Props
            <ActivityItem 
              key={index} 
              item={item} 
              index={index} 
              onRemove={handleRemoveActivity} 
            />
          ))}
        </ul>
      )}
      
      {items.length > 0 && (
        <p style={{ fontSize: '14px', marginTop: '15px' }}>Jumlah aktivitas: {items.length}</p>
      )}
    </div>
  );
}

export default App;