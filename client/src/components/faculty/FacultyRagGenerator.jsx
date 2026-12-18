import React, { useState, useRef } from 'react';
import {
  Brain,
  UploadCloud,
  FileText,
  Sparkles,
  CheckCircle2,
  XCircle,
  Edit3,
  Check,
  Tag,
  HelpCircle,
  FileUp,
  RefreshCw,
  FolderOpen,
  Send,
  Trash2,
  Award,
  Layers,
  Filter,
} from 'lucide-react';

export default function FacultyRagGenerator({
  materials = [],
  pendingRagQuestions = [],
  onApproveQuestion,
  onRejectQuestion,
  onTriggerRag,
  onUploadPdfMaterial,
  onApproveAllAndPublishQuiz,
}) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [documentTitle, setDocumentTitle] = useState('');
  const [category, setCategory] = useState('Technical');
  const [description, setDescription] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStage, setProcessingStage] = useState('');
  const [statusMessage, setStatusMessage] = useState(null);
  const [activeMaterial, setActiveMaterial] = useState(materials[0] || null);

  const [editingQuestionId, setEditingQuestionId] = useState(null);
  const [editText, setEditText] = useState('');
  const [selectedMaterialId, setSelectedMaterialId] = useState(materials[0]?._id || '');
  const [questionFilter, setQuestionFilter] = useState('ALL'); // 'ALL' | 'DIRECT' | 'SIMILAR'

  const fileInputRef = useRef(null);

  // Handle file selection from input or drag-and-drop
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      processSelectedFile(file);
    }
  };

  const processSelectedFile = (file) => {
    setSelectedFile(file);
    // Derive nice default title from filename
    const cleanTitle = file.name
      .replace(/\.[^/.]+$/, '')
      .replace(/[_\\-]/g, ' ')
      .replace(/\b\w/g, (l) => l.toUpperCase());
    if (!documentTitle) {
      setDocumentTitle(cleanTitle);
    }
    setStatusMessage(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleClearFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Upload PDF & Execute RAG & LLM Pipeline
  const handleUploadAndRunRag = async (e) => {
    e?.preventDefault();
    if (!selectedFile) {
      setStatusMessage({ type: 'error', text: 'Please select a PDF document or question bank first.' });
      return;
    }

    setIsProcessing(true);
    setStatusMessage(null);
    setProcessingStage('1/3 Reading PDF & Parsing Question Bank structures...');

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('title', documentTitle || selectedFile.name);
      formData.append('category', category);
      if (description) formData.append('description', description);

      setTimeout(() => {
        setProcessingStage('2/3 Extracting MCQs from within the document...');
      }, 700);

      setTimeout(() => {
        setProcessingStage('3/3 Synthesizing similar-type questions via RAG & LLM...');
      }, 1400);

      const res = await onUploadPdfMaterial(formData);

      if (res && res.success) {
        setActiveMaterial(res.material);
        setSelectedMaterialId(res.material._id);
        setStatusMessage({
          type: 'success',
          text: `Success! Retrieved ${res.suggestedQuestions?.length || 20} MCQs (${res.directQuestionsCount || 10} directly from document + ${res.similarQuestionsCount || 10} similar-type via RAG LLM). Review below!`,
        });
        handleClearFile();
      } else {
        setStatusMessage({
          type: 'error',
          text: res?.message || 'Failed to process document. Please verify the document format.',
        });
      }
    } catch (err) {
      setStatusMessage({ type: 'error', text: 'Error uploading PDF: ' + err.message });
    } finally {
      setIsProcessing(false);
      setProcessingStage('');
    }
  };

  // Re-run RAG on an existing selected material
  const handleRunPipelineOnExisting = async () => {
    const mat = materials.find((m) => m._id === selectedMaterialId);
    if (!mat) return;
    setIsProcessing(true);
    setProcessingStage('Extracting document questions and generating RAG-LLM similar questions...');
    try {
      await onTriggerRag(mat._id);
      setActiveMaterial(mat);
      setStatusMessage({
        type: 'success',
        text: `RAG-LLM generation completed for "${mat.title}". New questions added below for review.`,
      });
    } catch (err) {
      setStatusMessage({ type: 'error', text: 'Error running RAG: ' + err.message });
    } finally {
      setIsProcessing(false);
      setProcessingStage('');
    }
  };

  // One-click Approve All & Publish Quiz for Students
  const handleApproveAll = async () => {
    const targetMatId = activeMaterial?._id || selectedMaterialId || materials[0]?._id;
    if (!targetMatId) return;

    try {
      setIsProcessing(true);
      const res = await onApproveAllAndPublishQuiz(targetMatId);
      if (res && res.success) {
        setStatusMessage({
          type: 'success',
          text: `All questions approved! Assessment quiz "${res.quiz?.title || 'Practice Quiz'}" is now live and playable for students in their portal!`,
        });
      }
    } catch (err) {
      setStatusMessage({ type: 'error', text: 'Error approving questions: ' + err.message });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleStartEdit = (q) => {
    setEditingQuestionId(q._id);
    setEditText(q.text);
  };

  const handleSaveEdit = (qId) => {
    const q = pendingRagQuestions.find((item) => item._id === qId);
    if (q) q.text = editText;
    setEditingQuestionId(null);
  };

  // Determine which pending questions to highlight (optionally scoped to active material)
  const currentDocQuestions = activeMaterial
    ? pendingRagQuestions.filter((q) => q.ragSourceDocument === activeMaterial._id)
    : [];
  const basePool = currentDocQuestions.length > 0 ? currentDocQuestions : pendingRagQuestions;

  // Question counts by source type
  const directQuestionsCount = basePool.filter(
    (q) => q.ragSourceType === 'direct_extracted' || q.isDirectFromPdf
  ).length;
  const similarQuestionsCount = basePool.filter(
    (q) => q.ragSourceType === 'rag_llm_similar' || (!q.isDirectFromPdf && q.ragSourceType !== 'direct_extracted')
  ).length;

  // Filter based on user selection tab
  const displayQuestions = basePool.filter((q) => {
    if (questionFilter === 'DIRECT') {
      return q.ragSourceType === 'direct_extracted' || q.isDirectFromPdf;
    }
    if (questionFilter === 'SIMILAR') {
      return q.ragSourceType === 'rag_llm_similar' || (!q.isDirectFromPdf && q.ragSourceType !== 'direct_extracted');
    }
    return true;
  });

  return (
    <div>
      {/* Hero Header */}
      <div className="page-hero">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <span className="badge badge-green">
              <Sparkles size={12} style={{ display: 'inline', marginRight: '4px' }} />
              MCQ Bank Parser & RAG-LLM
            </span>
            <span className="badge badge-purple">Hybrid Question Generation</span>
          </div>
          <h1 className="page-title">Question Bank Ingestion & RAG-LLM Similar Retrieval</h1>
          <p className="page-subtitle">
            Upload an MCQ question bank or syllabus document. The system reads questions directly from within your uploaded file, and the RAG-LLM synthesizes similar-type questions for balanced student screening assessments.
          </p>
        </div>
      </div>

      {/* Status / Alert Banner */}
      {statusMessage && (
        <div
          style={{
            marginBottom: '24px',
            padding: '14px 18px',
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            background:
              statusMessage.type === 'success' ? 'rgba(29, 185, 84, 0.12)' : 'rgba(239, 68, 68, 0.12)',
            border: `1px solid ${statusMessage.type === 'success' ? 'var(--accent-green)' : '#ef4444'}`,
            color: statusMessage.type === 'success' ? '#4ade80' : '#f87171',
            fontSize: '0.88rem',
            fontWeight: 600,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {statusMessage.type === 'success' ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
            <span>{statusMessage.text}</span>
          </div>
          <button
            onClick={() => setStatusMessage(null)}
            style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Action Section: Upload PDF for RAG Processing */}
      <div
        className="sp-card"
        style={{
          marginBottom: '32px',
          background: 'linear-gradient(180deg, #181818 0%, #121212 100%)',
          border: '1px solid var(--border-medium)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'rgba(29, 185, 84, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-green)',
            }}
          >
            <UploadCloud size={22} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', margin: 0 }}>
              Upload MCQ Question Bank or Syllabus PDF
            </h3>
            <p style={{ color: 'var(--text-subdued)', fontSize: '0.82rem', margin: 0 }}>
              Extracts MCQs directly from the uploaded file and automatically generates similar-type questions using RAG-LLM.
            </p>
          </div>
        </div>

        {/* Drag & Drop File Zone */}
        <div
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          style={{
            border: selectedFile ? '2px solid var(--accent-green)' : '2px dashed var(--border-medium)',
            borderRadius: 'var(--radius-lg)',
            padding: '30px 20px',
            textAlign: 'center',
            backgroundColor: selectedFile ? 'rgba(29, 185, 84, 0.04)' : 'rgba(255, 255, 255, 0.02)',
            marginBottom: '20px',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.txt,.docx"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />

          {selectedFile ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '50%',
                  background: 'rgba(29, 185, 84, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-green)',
                }}
              >
                <FileText size={28} />
              </div>
              <div style={{ fontWeight: 800, fontSize: '1rem', color: '#fff' }}>
                {selectedFile.name}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--accent-green)', fontWeight: 600 }}>
                {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • Ready for RAG & LLM Processing
              </div>
              <button
                type="button"
                className="btn-secondary"
                style={{
                  marginTop: '6px',
                  padding: '4px 12px',
                  fontSize: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleClearFile();
                }}
              >
                <Trash2 size={13} /> Change File
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <FileUp size={40} color="var(--accent-green)" style={{ marginBottom: '6px' }} />
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>
                Click to browse or drag & drop your MCQ PDF here
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Supports MCQ Question Banks (.pdf, .txt, .docx) up to 30MB
              </div>
            </div>
          )}
        </div>

        {/* Document Configuration Inputs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '20px' }}>
          <div>
            <label className="sp-label">Document Title / Topic</label>
            <input
              type="text"
              className="sp-input"
              value={documentTitle}
              onChange={(e) => setDocumentTitle(e.target.value)}
              placeholder="e.g. Operating Systems & Memory Virtualization"
            />
          </div>

          <div>
            <label className="sp-label">Placement Category</label>
            <select
              className="sp-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Technical">Technical</option>
              <option value="Programming">Programming</option>
              <option value="Aptitude">Aptitude</option>
              <option value="Logical Reasoning">Logical Reasoning</option>
              <option value="Communication / HR">Communication / HR</option>
            </select>
          </div>
        </div>

        {/* Processing Progress Status Display */}
        {isProcessing && (
          <div
            style={{
              padding: '16px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(29, 185, 84, 0.08)',
              border: '1px solid rgba(29, 185, 84, 0.3)',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <RefreshCw size={20} className="spinning" color="var(--accent-green)" />
            <div>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: '0.9rem' }}>
                RAG & LLM Engine Ingestion Active
              </div>
              <div style={{ color: 'var(--accent-green)', fontSize: '0.82rem', marginTop: '2px' }}>
                {processingStage || 'Parsing document MCQs and synthesizing similar questions...'}
              </div>
            </div>
          </div>
        )}

        {/* Action Button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <button
            type="button"
            className="btn-spotify"
            onClick={handleUploadAndRunRag}
            disabled={isProcessing || !selectedFile}
            style={{
              padding: '12px 28px',
              fontSize: '0.92rem',
              fontWeight: 800,
              gap: '8px',
              opacity: !selectedFile && !isProcessing ? 0.6 : 1,
            }}
          >
            <Brain size={18} />
            {isProcessing ? 'Processing with RAG & LLM...' : 'Process Document & Retrieve Questions'}
          </button>
        </div>
      </div>

      {/* Alternative Selector: Run on existing materials */}
      {materials.length > 0 && (
        <div
          className="sp-card"
          style={{
            marginBottom: '32px',
            padding: '18px 22px',
            background: '#151515',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FolderOpen size={20} color="var(--accent-green)" />
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#fff' }}>
                  Previously Uploaded Documents ({materials.length})
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Re-analyze saved material to extract questions and generate RAG-LLM similar variations
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <select
                className="sp-select"
                style={{ minWidth: '280px', height: '40px', fontSize: '0.82rem' }}
                value={selectedMaterialId}
                onChange={(e) => {
                  setSelectedMaterialId(e.target.value);
                  const found = materials.find((m) => m._id === e.target.value);
                  if (found) setActiveMaterial(found);
                }}
              >
                {materials.map((m) => (
                  <option key={m._id} value={m._id}>
                    {m.title} ({m.category} • {m.originalFileName})
                  </option>
                ))}
              </select>

              <button
                className="btn-secondary"
                style={{ height: '40px', fontSize: '0.82rem' }}
                onClick={handleRunPipelineOnExisting}
                disabled={isProcessing}
              >
                <RefreshCw size={14} /> Re-extract with RAG-LLM
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Active Document Details & Extracted Topics Summary */}
      {activeMaterial && (
        <div
          className="sp-card"
          style={{
            marginBottom: '28px',
            padding: '20px 24px',
            borderLeft: '4px solid var(--accent-green)',
            background: '#191919',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <span className="badge badge-green">{activeMaterial.category}</span>
                <span className="badge badge-blue">{activeMaterial.originalFileName}</span>
                <span className="badge badge-purple">{activeMaterial.chunkCount || 10} Semantic Chunks</span>
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', margin: '4px 0' }}>
                {activeMaterial.title}
              </h3>
              <p style={{ color: 'var(--text-subdued)', fontSize: '0.84rem', margin: 0 }}>
                {activeMaterial.processingSummary ||
                  'Document ingested. Direct questions extracted and RAG-LLM similar-type questions synthesized.'}
              </p>
            </div>

            {/* Approve All & Publish Quiz Button */}
            {basePool.length > 0 && (
              <button
                className="btn-spotify"
                onClick={handleApproveAll}
                disabled={isProcessing}
                style={{
                  padding: '10px 22px',
                  fontSize: '0.85rem',
                  fontWeight: 800,
                  boxShadow: '0 4px 14px rgba(29, 185, 84, 0.4)',
                }}
              >
                <Award size={18} />
                Approve All & Publish Quiz for Students
              </button>
            )}
          </div>

          {/* Extracted Topics Badges */}
          {activeMaterial.extractedTopics && activeMaterial.extractedTopics.length > 0 && (
            <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Tag size={13} color="var(--accent-green)" />
                EXTRACTED PLACEMENT TOPICS FROM PDF:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {activeMaterial.extractedTopics.map((topic, idx) => (
                  <span
                    key={idx}
                    style={{
                      background: 'rgba(255, 255, 255, 0.06)',
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-pill)',
                      fontSize: '0.78rem',
                      color: '#e5e7eb',
                      fontWeight: 600,
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    #{topic}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Questions Section with Filter Tabs */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', margin: 0 }}>
              Retrieved Questions & Variations ({basePool.length})
            </h2>
            <p style={{ color: 'var(--text-subdued)', fontSize: '0.84rem', marginTop: '4px' }}>
              Review questions extracted directly from the uploaded file and similar-type questions synthesized by RAG & LLM.
            </p>
          </div>

          {/* Source Breakdown Badges */}
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
            <span
              style={{
                background: 'rgba(29, 185, 84, 0.15)',
                color: '#4ade80',
                border: '1px solid rgba(29, 185, 84, 0.3)',
                padding: '4px 10px',
                borderRadius: 'var(--radius-pill)',
                fontSize: '0.76rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              <FileText size={12} /> {directQuestionsCount} Direct from PDF
            </span>
            <span
              style={{
                background: 'rgba(168, 85, 247, 0.15)',
                color: '#c084fc',
                border: '1px solid rgba(168, 85, 247, 0.3)',
                padding: '4px 10px',
                borderRadius: 'var(--radius-pill)',
                fontSize: '0.76rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              <Sparkles size={12} /> {similarQuestionsCount} RAG-LLM Similar Type
            </span>
          </div>
        </div>

        {/* Source Filter Switcher Tabs */}
        {basePool.length > 0 && (
          <div
            style={{
              display: 'flex',
              gap: '8px',
              marginBottom: '18px',
              padding: '6px',
              background: '#161616',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)',
              width: 'fit-content',
            }}
          >
            <button
              onClick={() => setQuestionFilter('ALL')}
              style={{
                padding: '6px 14px',
                borderRadius: '6px',
                border: 'none',
                background: questionFilter === 'ALL' ? 'var(--accent-green)' : 'transparent',
                color: questionFilter === 'ALL' ? '#000' : 'var(--text-subdued)',
                fontWeight: 700,
                fontSize: '0.8rem',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              All Questions ({basePool.length})
            </button>
            <button
              onClick={() => setQuestionFilter('DIRECT')}
              style={{
                padding: '6px 14px',
                borderRadius: '6px',
                border: 'none',
                background: questionFilter === 'DIRECT' ? 'rgba(29, 185, 84, 0.25)' : 'transparent',
                color: questionFilter === 'DIRECT' ? '#4ade80' : 'var(--text-subdued)',
                fontWeight: 700,
                fontSize: '0.8rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.15s ease',
              }}
            >
              <FileText size={13} /> Direct from PDF ({directQuestionsCount})
            </button>
            <button
              onClick={() => setQuestionFilter('SIMILAR')}
              style={{
                padding: '6px 14px',
                borderRadius: '6px',
                border: 'none',
                background: questionFilter === 'SIMILAR' ? 'rgba(168, 85, 247, 0.25)' : 'transparent',
                color: questionFilter === 'SIMILAR' ? '#c084fc' : 'var(--text-subdued)',
                fontWeight: 700,
                fontSize: '0.8rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.15s ease',
              }}
            >
              <Sparkles size={13} /> RAG-LLM Similar Type ({similarQuestionsCount})
            </button>
          </div>
        )}

        {/* Display Questions List */}
        {displayQuestions.length === 0 ? (
          <div className="sp-card" style={{ textAlign: 'center', padding: '48px 24px' }}>
            <CheckCircle2 size={44} color="var(--accent-green)" style={{ margin: '0 auto 12px' }} />
            <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#fff' }}>
              {basePool.length === 0
                ? 'All Questions Reviewed & Committed!'
                : 'No questions match the selected filter tab.'}
            </div>
            <p style={{ color: 'var(--text-subdued)', fontSize: '0.86rem', marginTop: '6px', maxWidth: '480px', margin: '6px auto 0' }}>
              {basePool.length === 0
                ? 'Upload another placement PDF above or choose a study material to generate new candidate MCQs for student practice.'
                : 'Switch back to "All Questions" to view all available questions.'}
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {displayQuestions.map((q, index) => {
              const isDirect = q.ragSourceType === 'direct_extracted' || q.isDirectFromPdf;
              return (
                <div
                  key={q._id}
                  className="sp-card"
                  style={{
                    borderLeft: isDirect ? '4px solid var(--accent-green)' : '4px solid #a855f7',
                    background: '#181818',
                    padding: '20px 24px',
                  }}
                >
                  {/* Header row: Question index, source type tag, category */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          background: isDirect ? 'rgba(29, 185, 84, 0.15)' : 'rgba(168, 85, 247, 0.15)',
                          color: isDirect ? '#4ade80' : '#c084fc',
                          fontWeight: 800,
                          fontSize: '0.78rem',
                          padding: '4px 10px',
                          borderRadius: '6px',
                        }}
                      >
                        Question {index + 1} of {displayQuestions.length}
                      </span>

                      {/* Origin Source Badge */}
                      {isDirect ? (
                        <span
                          style={{
                            background: 'rgba(29, 185, 84, 0.15)',
                            color: '#4ade80',
                            border: '1px solid rgba(29, 185, 84, 0.3)',
                            padding: '3px 9px',
                            borderRadius: 'var(--radius-pill)',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                          }}
                        >
                          <FileText size={11} /> DIRECT FROM UPLOADED PDF
                        </span>
                      ) : (
                        <span
                          style={{
                            background: 'rgba(168, 85, 247, 0.15)',
                            color: '#c084fc',
                            border: '1px solid rgba(168, 85, 247, 0.3)',
                            padding: '3px 9px',
                            borderRadius: 'var(--radius-pill)',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                          }}
                        >
                          <Sparkles size={11} /> RAG-LLM SIMILAR TYPE
                        </span>
                      )}

                      <span className="badge badge-green">{q.category}</span>
                      <span className="badge badge-blue">{q.difficulty || 'Medium'}</span>
                    </div>

                    <span style={{ fontSize: '0.76rem', color: '#fbbf24', fontWeight: 700 }}>
                      Pending Faculty Review
                    </span>
                  </div>

                  {/* Question Prompt (with inline edit) */}
                  {editingQuestionId === q._id ? (
                    <div style={{ marginBottom: '16px' }}>
                      <textarea
                        className="sp-textarea"
                        rows={3}
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                      />
                      <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                        <button
                          className="btn-spotify"
                          style={{ padding: '6px 14px', fontSize: '0.8rem' }}
                          onClick={() => handleSaveEdit(q._id)}
                        >
                          <Check size={14} /> Save Edit
                        </button>
                        <button
                          className="btn-secondary"
                          style={{ padding: '6px 14px', fontSize: '0.8rem' }}
                          onClick={() => setEditingQuestionId(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <h3
                      style={{
                        fontSize: '1.05rem',
                        fontWeight: 700,
                        color: '#fff',
                        lineHeight: '1.5',
                        marginBottom: '16px',
                      }}
                    >
                      {q.text}
                    </h3>
                  )}

                  {/* 4 Options (A, B, C, D) Grid */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                      gap: '12px',
                      marginBottom: '16px',
                    }}
                  >
                    {(q.options || []).map((opt) => {
                      const isCorrect = opt.id === q.correctAnswer;
                      return (
                        <div
                          key={opt.id}
                          style={{
                            padding: '12px 14px',
                            borderRadius: '8px',
                            background: isCorrect ? 'rgba(29, 185, 84, 0.12)' : '#222222',
                            border: isCorrect
                              ? '1.5px solid var(--accent-green)'
                              : '1px solid var(--border-subtle)',
                            fontSize: '0.84rem',
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '10px',
                            transition: 'all 0.15s ease',
                          }}
                        >
                          <span
                            style={{
                              width: '24px',
                              height: '24px',
                              borderRadius: '50%',
                              background: isCorrect ? 'var(--accent-green)' : '#333',
                              color: isCorrect ? '#000' : '#fff',
                              fontWeight: 800,
                              fontSize: '0.75rem',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            {opt.id}
                          </span>
                          <div style={{ flex: 1 }}>
                            <span
                              style={{
                                color: isCorrect ? '#fff' : 'var(--text-subdued)',
                                fontWeight: isCorrect ? 600 : 400,
                              }}
                            >
                              {opt.text}
                            </span>
                            {isCorrect && (
                              <div
                                style={{
                                  color: 'var(--accent-green)',
                                  fontSize: '0.72rem',
                                  fontWeight: 700,
                                  marginTop: '4px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '4px',
                                }}
                              >
                                <CheckCircle2 size={12} /> Correct Answer
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* RAG & LLM Citation / Model reference */}
                  {q.explanation && (
                    <div
                      style={{
                        fontSize: '0.8rem',
                        color: 'var(--text-subdued)',
                        marginBottom: '18px',
                        background: '#121212',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <strong style={{ color: isDirect ? 'var(--accent-green)' : '#c084fc' }}>
                        {isDirect ? 'Source Citation from Document:' : 'RAG-LLM Synthesis Rationale:'}
                      </strong>{' '}
                      <span>{q.explanation}</span>

                      {/* If modeled after a specific uploaded question, show the relation */}
                      {q.similarToQuestionText && (
                        <div
                          style={{
                            marginTop: '6px',
                            paddingTop: '6px',
                            borderTop: '1px dashed rgba(255, 255, 255, 0.1)',
                            fontSize: '0.75rem',
                            color: '#c084fc',
                          }}
                        >
                          <strong>Concept Anchor:</strong> Modeled after uploaded concept: "{q.similarToQuestionText.slice(0, 100)}..."
                        </div>
                      )}
                    </div>
                  )}

                  {/* Review Action Buttons */}
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', flexWrap: 'wrap' }}>
                    <button
                      className="btn-secondary"
                      style={{ padding: '8px 16px', fontSize: '0.8rem' }}
                      onClick={() => handleStartEdit(q)}
                    >
                      <Edit3 size={14} /> Edit Prompt
                    </button>
                    <button
                      className="btn-outline-danger"
                      style={{ padding: '8px 16px', fontSize: '0.8rem' }}
                      onClick={() => onRejectQuestion(q._id)}
                    >
                      <XCircle size={14} /> Reject
                    </button>
                    <button
                      className="btn-spotify"
                      style={{ padding: '8px 20px', fontSize: '0.82rem' }}
                      onClick={() => onApproveQuestion(q._id)}
                    >
                      <CheckCircle2 size={16} /> Approve & Commit
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
