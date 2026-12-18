import React, { useState, useMemo } from 'react';
import { pdfjs } from 'react-pdf';
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import booksData from './booksData.json';
import ShelfBook from './components/ShelfBook';
import StudyTable from './components/StudyTable';
import GptAnswerBox from './components/GptAnswerBox';
import './Library3D.css';

pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker;

export default function App() {
  const [selectedTech, setSelectedTech] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [gptQuery, setGptQuery] = useState('');
  const [activeBook, setActiveBook] = useState(null);
  const [visibleLimits, setVisibleLimits] = useState({});

  const { shelves, techList, totalCount } = useMemo(() => {
    const groups = {};

    booksData.forEach((book) => {
      if (!groups[book.tech]) groups[book.tech] = [];
      groups[book.tech].push(book);
    });

    Object.keys(groups).forEach((tech) => {
      groups[tech].sort((a, b) => a.title.localeCompare(b.title));
    });

    return {
      shelves: groups,
      techList: Object.keys(groups).sort(),
      totalCount: booksData.length,
    };
  }, []);

  const visibleTechs = selectedTech === 'All' ? techList : [selectedTech];

  const handleLoadMore = (tech) => {
    setVisibleLimits((prev) => ({
      ...prev,
      [tech]: (prev[tech] || 6) + 12,
    }));
  };

  return (
    <div className="library-hall">
      {/* 1. Hanging Lights */}
      <div className="lamps-row">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="hanging-lamp" style={{ animationDelay: `${n * 0.6}s` }}>
            <div className="wire"></div>
            <div className="dome">
              <div className="glow-bulb"></div>
            </div>
          </div>
        ))}
      </div>

      {/* 2. Header & GPT Search Bar */}
      <div className="hall-header">
        <h1 className="hall-title">🏛️ 3D Digital Tech Library</h1>
        <p style={{ color: '#d4a373', margin: 0 }}>
          શેલ્ફમાંથી ચોપડી પસંદ કરો અથવા ટોપિક લખીને GPT જવાબ મેળવો ({totalCount} Books)
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setGptQuery(searchQuery);
          }}
          style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '15px', flexWrap: 'wrap' }}
        >
          <input
            type="text"
            className="glass-search"
            placeholder="🔍 Language પસંદ કરી ટોપિક લખો (દા.ત. useEffect, Routing)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            type="submit"
            style={{
              padding: '12px 22px',
              borderRadius: '30px',
              border: 'none',
              background: 'linear-gradient(135deg, #ffb703, #fb8500)',
              color: '#120c09',
              fontWeight: 'bold',
              fontSize: '15px',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(255, 183, 3, 0.4)',
            }}
          >
            🤖 Get GPT Answer
          </button>
        </form>
      </div>

      {/* 3. Multi-PDF Combined GPT Answer Box */}
      {gptQuery && (
        <GptAnswerBox
          query={gptQuery}
          selectedTech={selectedTech}
          onClose={() => setGptQuery('')}
        />
      )}

      {/* 4. Tech Filter Tabs */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', margin: '25px auto', maxWidth: '950px' }}>
        <button
          onClick={() => setSelectedTech('All')}
          style={{
            padding: '8px 18px', borderRadius: '20px', border: '1px solid #8b5a2b', cursor: 'pointer', fontWeight: 'bold',
            background: selectedTech === 'All' ? '#ffb703' : '#2c1e16',
            color: selectedTech === 'All' ? '#120c09' : '#faedcd',
          }}
        >
          All Shelves ({techList.length})
        </button>

        {techList.map((tech) => (
          <button
            key={tech}
            onClick={() => setSelectedTech(tech)}
            style={{
              padding: '8px 18px', borderRadius: '20px', border: '1px solid #8b5a2b', cursor: 'pointer', fontWeight: 'bold',
              background: selectedTech === tech ? '#ffb703' : '#2c1e16',
              color: selectedTech === tech ? '#120c09' : '#faedcd',
            }}
          >
            📚 {tech} ({shelves[tech].length})
          </button>
        ))}
      </div>

      {/* 5. Tech-wise 3D Wooden Shelves */}
      {visibleTechs.map((tech) => {
        const filteredBooks = shelves[tech].filter((b) =>
          b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (b.subPath && b.subPath.toLowerCase().includes(searchQuery.toLowerCase()))
        );

        if (filteredBooks.length === 0) return null;

        const limit = visibleLimits[tech] || 6;
        const booksToRender = filteredBooks.slice(0, limit);

        return (
          <div key={tech} className="shelf-container">
            <div className="shelf-label-tag">🏷️ {tech} Shelf ({filteredBooks.length})</div>
            <div className="wood-shelf-box">
              {booksToRender.map((book) => (
                <ShelfBook key={book.id} book={book} onPickBook={setActiveBook} />
              ))}
            </div>

            {limit < filteredBooks.length && (
              <div style={{ textAlign: 'right', marginTop: '10px' }}>
                <button
                  onClick={() => handleLoadMore(tech)}
                  style={{
                    background: '#4a2c18',
                    color: '#ffb703',
                    border: '1px solid #8b5a2b',
                    padding: '6px 15px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: 'bold',
                  }}
                >
                  વધુ ચોપડીઓ જુઓ ({filteredBooks.length - limit} બાકી છે) ⬇
                </button>
              </div>
            )}
          </div>
        );
      })}

      {/* 6. Study Table Flipbook Reader */}
      <StudyTable book={activeBook} onCloseTable={() => setActiveBook(null)} />
    </div>
  );
}
