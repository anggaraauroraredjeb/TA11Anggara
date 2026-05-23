import React from 'react';

// Child component menerima props berupa data item, index, dan fungsi onRemove
function ActivityItem({ item, index, onRemove }) {
  return (
    <li style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      margin: '8px 0',
      padding: '8px',
      borderBottom: '1px solid #ccc'
    }}>
      <span>{item}</span>
      {/* Tombol hapus yang memicu fungsi hapus di parent berdasarkan indeksnya */}
      <button 
        onClick={() => onRemove(index)}
        style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '4px 8px', cursor: 'pointer', borderRadius: '4px' }}
      >
        Hapus
      </button>
    </li>
  );
}

export default ActivityItem;