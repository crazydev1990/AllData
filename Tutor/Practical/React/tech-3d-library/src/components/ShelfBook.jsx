import React from 'react';

const techColors = {
  ReactJS: 'linear-gradient(135deg, #023e8a, #0077b6)',
  Laravel: 'linear-gradient(135deg, #9b2226, #ae2012)',
  JavaScript: 'linear-gradient(135deg, #ca6702, #ee9b00)',
  NodeJS: 'linear-gradient(135deg, #2d6a4f, #40916c)',
  General: 'linear-gradient(135deg, #3c096c, #5a189a)',
};

export default function ShelfBook({ book, onPickBook }) {
  const coverBg = techColors[book.tech] || 'linear-gradient(135deg, #3e2723, #5d4037)';

  return (
    <div className="book-card-3d" onClick={() => onPickBook(book)}>
      <div className="pick-badge">✋ Pick & Read</div>

      <div
        className="book-cover-frame"
        style={{
          background: coverBg,
          color: '#fff',
          padding: '15px 12px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
          borderLeft: '10px solid rgba(0,0,0,0.45)',
        }}
      >
        <div
          style={{
            fontSize: '10px',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            color: '#ffd166',
            borderBottom: '1px solid rgba(255,255,255,0.2)',
            paddingBottom: '4px',
            fontWeight: 'bold',
          }}
        >
          {book.tech}
        </div>

        <div
          style={{
            fontSize: '13px',
            fontWeight: 'bold',
            lineHeight: '1.35',
            color: '#faedcd',
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: 4,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {book.title}
        </div>

        <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.7)', textAlign: 'right' }}>
          📖 PDF Book
        </div>
      </div>

      {book.subPath && (
        <div className="sub-folder-tag" title={book.subPath}>
          📁 {book.subPath}
        </div>
      )}

      <div className="book-name-plate" title={book.title}>
        {book.title}
      </div>
    </div>
  );
}
