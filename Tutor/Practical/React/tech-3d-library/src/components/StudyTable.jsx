import React, { useState, useEffect, useRef } from 'react';
import { Document, Page } from 'react-pdf';
import HTMLFlipBook from 'react-pageflip';

const FlipPage = React.forwardRef(({ pageNumber, currentPage }, ref) => {
  const shouldRender = Math.abs(pageNumber - currentPage) <= 3;

  return (
    <div
      ref={ref}
      style={{
        backgroundColor: '#fdf8e7',
        border: '1px solid #d4c4a8',
        boxShadow: 'inset 0 0 25px rgba(139, 90, 43, 0.12)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {shouldRender ? (
        <Page
          pageNumber={pageNumber}
          width={410}
          renderTextLayer={false}
          renderAnnotationLayer={false}
          loading={<div style={{ padding: '50px', color: '#8b5a2b' }}>પાનું ખુલે છે...</div>}
        />
      ) : (
        <div style={{ height: '550px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#cbbba0' }}>
          પેજ {pageNumber}
        </div>
      )}

      <div style={{ textAlign: 'center', fontSize: '12px', color: '#6f4e37', paddingBottom: '8px', fontWeight: 'bold' }}>
        ~ {pageNumber} ~
      </div>
    </div>
  );
});

export default function StudyTable({ book, onCloseTable }) {
  const [numPages, setNumPages] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [pdfError, setPdfError] = useState(null);
  const [jumpInput, setJumpInput] = useState('');
  const flipBookRef = useRef(null);

  useEffect(() => {
    setPdfError(null);
    setNumPages(null);
    setCurrentPage(0);
  }, [book]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onCloseTable();
      if (e.key === 'ArrowRight' && flipBookRef.current) flipBookRef.current.pageFlip().flipNext();
      if (e.key === 'ArrowLeft' && flipBookRef.current) flipBookRef.current.pageFlip().flipPrev();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onCloseTable]);

  const handleJumpPage = (e) => {
    e.preventDefault();
    const pageNum = parseInt(jumpInput, 10);
    if (pageNum >= 1 && pageNum <= numPages && flipBookRef.current) {
      flipBookRef.current.pageFlip().flip(pageNum - 1);
      setJumpInput('');
    }
  };

  if (!book) return null;

  const safePdfUrl = encodeURI(book.url).replace(/#/g, '%23');

  return (
    <div className="table-reader-overlay">
      <div style={{ position: 'absolute', top: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', pointerEvents: 'none' }}>
        <div style={{ width: '2px', height: '18px', background: '#000' }}></div>
        <div style={{ width: '85px', height: '22px', background: '#1a1a2e', borderRadius: '40px 40px 4px 4px', borderBottom: '3px solid #ffb703', boxShadow: '0 20px 80px 25px rgba(255, 183, 3, 0.35)' }}></div>
      </div>

      <div
        style={{
          width: '100%',
          padding: '12px 25px',
          background: 'rgba(18, 12, 9, 0.88)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid #4a2c18',
          boxSizing: 'border-box',
          zIndex: 10,
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        <span style={{ fontSize: '15px', color: '#faedcd' }}>
          🪑 <b>Study Table:</b> <span style={{ color: '#ffb703' }}>{book.tech}</span> {book.subPath && `(${book.subPath})`} — {book.title}
        </span>

        {numPages && !pdfError && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#faedcd' }}>
            <button
              onClick={() => flipBookRef.current.pageFlip().flipPrev()}
              style={{ padding: '6px 14px', background: '#4a2c18', color: '#faedcd', border: '1px solid #8b5a2b', borderRadius: '6px', cursor: 'pointer' }}
            >
              ⬅ પાછળ
            </button>
            <span>
              પેજ <b>{currentPage + 1}</b> / {numPages}
            </span>
            <button
              onClick={() => flipBookRef.current.pageFlip().flipNext()}
              style={{ padding: '6px 14px', background: '#4a2c18', color: '#faedcd', border: '1px solid #8b5a2b', borderRadius: '6px', cursor: 'pointer' }}
            >
              આગળ ➡
            </button>

            <form onSubmit={handleJumpPage} style={{ display: 'flex', gap: '5px', marginLeft: '8px' }}>
              <input
                type="number"
                min="1"
                max={numPages}
                placeholder="પેજ નં."
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                style={{ width: '65px', padding: '5px', borderRadius: '4px', border: 'none', textAlign: 'center' }}
              />
              <button
                type="submit"
                style={{ padding: '5px 10px', background: '#ffb703', color: '#140d09', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}
              >
                Go
              </button>
            </form>
          </div>
        )}

        <button
          onClick={onCloseTable}
          style={{ background: '#d90429', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          📚 શેલ્ફમાં પાછી મૂકો (Esc)
        </button>
      </div>

      <div className="book-drop-effect" style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 5 }}>
        {pdfError ? (
          <div style={{ background: '#2c1e16', border: '2px solid #d90429', padding: '30px', borderRadius: '12px', textAlign: 'center', color: '#faedcd', maxWidth: '420px' }}>
            <h2 style={{ color: '#ff4d4d', marginTop: 0 }}>⚠️ ચોપડી ખુલી શકી નથી!</h2>
            <p style={{ lineHeight: '1.5' }}>આ PDF ફાઇલ કરપ્ટ (Damaged) છે અથવા તેનું ફોર્મેટ અમાન્ય છે.</p>
            <button
              onClick={onCloseTable}
              style={{ marginTop: '15px', padding: '10px 22px', background: '#ffb703', color: '#140d09', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              📚 બીજી ચોપડી પસંદ કરો
            </button>
          </div>
        ) : (
          <Document
            file={safePdfUrl}
            onLoadSuccess={({ numPages }) => {
              setNumPages(numPages);
              setCurrentPage(0);
            }}
            onLoadError={(error) => {
              console.error('PDF Error:', error);
              setPdfError(error.message);
            }}
            loading={<h3 style={{ color: '#ffb703' }}>⏳ ટેબલ પર ચોપડી ખુલી રહી છે...</h3>}
          >
            {numPages && (
              <HTMLFlipBook
                width={410}
                height={555}
                showCover={true}
                maxShadowOpacity={0.6}
                mobileScrollSupport={true}
                ref={flipBookRef}
                onFlip={(e) => setCurrentPage(e.data)}
              >
                {Array.from(new Array(numPages), (_, index) => (
                  <FlipPage key={`page_${index + 1}`} pageNumber={index + 1} currentPage={currentPage + 1} />
                ))}
              </HTMLFlipBook>
            )}
          </Document>
        )}
      </div>

      <div className="bottom-atmosphere">
        <div className="ambient-pill">🪑 Table 1: 🧑‍💻 Quiet Reading Mode</div>
        <div className="ambient-pill">💡 માઉસથી પાનાનો ખૂણો પકડીને અથવા ⬅ ➡ કી દબાવીને પાનાં ઉથલાવો</div>
        <div className="ambient-pill">☕ Cozy Tech Library</div>
      </div>
    </div>
  );
}
