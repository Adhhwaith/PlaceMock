import React, { useState, useRef } from 'react';
import { X, Upload, FileText, CheckCircle2, FileUp } from 'lucide-react';

export default function UploadMaterialModal({ onClose, onUploadMaterial }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Technical');
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileName, setFileName] = useState('');
  const [fileSize, setFileSize] = useState('');

  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setFileName(file.name);
      setFileSize(`${(file.size / (1024 * 1024)).toFixed(1)} MB`);
      if (!title) {
        const cleanName = file.name
          .replace(/\.[^/.]+$/, '')
          .replace(/[_\\-]/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());
        setTitle(cleanName);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (selectedFile) {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('title', title || selectedFile.name);
      formData.append('category', category);
      if (description) formData.append('description', description);
      onUploadMaterial(formData);
    } else {
      onUploadMaterial({
        title: title || 'Placement Study Document',
        description,
        category,
        originalFileName: fileName || 'Study_Material.pdf',
        fileType: 'pdf',
        fileSize: fileSize || '2.4 MB',
        fileUrl: `https://placement-portal.edu/docs/${fileName || 'Study_Material.pdf'}`,
      });
    }

    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '560px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <span className="badge badge-green">Study Materials</span>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginTop: '4px' }}>Upload Study Material (PDF)</h2>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="sp-form-group">
            <label className="sp-label">Document Title *</label>
            <input
              type="text"
              className="sp-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Distributed Systems & MERN Scalability Guide"
              required
            />
          </div>

          <div className="sp-form-group">
            <label className="sp-label">Category *</label>
            <select className="sp-select" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="Aptitude">Aptitude</option>
              <option value="Technical">Technical</option>
              <option value="Programming">Programming</option>
              <option value="Logical Reasoning">Logical Reasoning</option>
              <option value="Communication / HR">Communication / HR</option>
            </select>
          </div>

          <div className="sp-form-group">
            <label className="sp-label">Description / Summary</label>
            <textarea
              className="sp-textarea"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief overview of topics covered in this placement document..."
            ></textarea>
          </div>

          {/* Real File Upload Zone */}
          <div
            onClick={() => fileInputRef.current?.click()}
            style={{
              border: selectedFile ? '2px solid var(--accent-green)' : '2px dashed var(--border-medium)',
              borderRadius: 'var(--radius-lg)',
              padding: '24px',
              textAlign: 'center',
              backgroundColor: selectedFile ? 'rgba(29, 185, 84, 0.05)' : 'rgba(255, 255, 255, 0.02)',
              marginBottom: '20px',
              cursor: 'pointer',
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,.txt"
              style={{ display: 'none' }}
              onChange={handleFileChange}
            />

            {selectedFile ? (
              <div>
                <CheckCircle2 size={32} color="var(--accent-green)" style={{ margin: '0 auto 8px' }} />
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>
                  {fileName}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--accent-green)', marginTop: '4px' }}>
                  {fileSize} • Click to choose different file
                </div>
              </div>
            ) : (
              <div>
                <Upload size={32} color="var(--accent-green)" style={{ margin: '0 auto 8px' }} />
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#fff' }}>
                  Click to Select PDF Document
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  Supports .PDF documents for RAG question retrieval
                </div>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-spotify">
              <CheckCircle2 size={16} />
              Save & Process Material
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
