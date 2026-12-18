import React from 'react';
import { BookOpen, Upload, FileText, Brain, Sparkles, CheckCircle2, Clock } from 'lucide-react';

export default function FacultyStudyMaterials({ materials, onOpenUploadModal, onTriggerRag }) {
  return (
    <div>
      <div className="page-hero">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span className="badge badge-green">Document Corpus</span>
            <span className="badge badge-blue">RAG Question Engine</span>
          </div>
          <h1 className="page-title">Study Materials Repository</h1>
          <p className="page-subtitle">
            Upload syllabi, placement handbooks, and interview guides in PDF/DOC format for AI-assisted question generation.
          </p>
        </div>

        <button className="btn-spotify" onClick={onOpenUploadModal}>
          <Upload size={16} /> Upload Study Material
        </button>
      </div>

      {/* Materials List */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '22px' }}>
        {materials.map((mat) => (
          <div
            key={mat._id}
            className="sp-card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <span className="badge badge-green">{mat.category}</span>
                <span
                  className={`badge ${mat.ragProcessed ? 'badge-green' : 'badge-yellow'}`}
                  style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
                >
                  <Sparkles size={12} />
                  {mat.ragProcessed ? 'RAG PROCESSED' : 'PENDING EXTRACTION'}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '12px' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    background: 'rgba(239, 68, 68, 0.15)',
                    color: '#ef4444',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <FileText size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#fff' }}>{mat.title}</h3>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                    {mat.originalFileName} • {mat.fileSize}
                  </div>
                </div>
              </div>

              <p style={{ color: 'var(--text-subdued)', fontSize: '0.82rem', lineHeight: '1.5', marginBottom: '16px' }}>
                {mat.description}
              </p>

              {/* Extracted Concepts Chips */}
              {mat.extractedTopics && mat.extractedTopics.length > 0 && (
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '6px' }}>
                    Extracted Semantic Topics ({mat.extractedTopics.length}):
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {mat.extractedTopics.slice(0, 4).map((t, idx) => (
                      <span key={idx} className="badge badge-blue" style={{ fontSize: '0.68rem' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '10px 12px',
                  background: 'var(--bg-surface-elevated)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.75rem',
                  color: 'var(--text-subdued)',
                  marginBottom: '14px',
                }}
              >
                <span>Chunks: <strong>{mat.chunkCount || 0}</strong></span>
                <span>Suggested Qs: <strong>{mat.suggestedQuestionsCount || 0}</strong></span>
                <span>Approved: <strong>{mat.approvedQuestionsCount || 0}</strong></span>
              </div>

              {mat.ragProcessed ? (
                <button
                  className="btn-secondary"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => onTriggerRag(mat._id)}
                >
                  <Brain size={16} color="var(--accent-green)" />
                  Re-run RAG Question Extraction
                </button>
              ) : (
                <button
                  className="btn-spotify"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => onTriggerRag(mat._id)}
                >
                  <Brain size={16} fill="#000" />
                  Process with RAG
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
