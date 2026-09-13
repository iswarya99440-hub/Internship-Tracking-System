import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { DocumentItem } from '../../types';
import {
  FolderLock,
  Upload,
  FileText,
  Download,
  Trash2,
  CheckCircle2,
  Plus,
  AlertCircle,
  X,
} from 'lucide-react';

export const StudentDocuments: React.FC = () => {
  const { currentUser: _currentUser } = useAuth();
  const { documents, uploadDocument, deleteDocument } = useApp();

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [docType, setDocType] = useState<DocumentItem['documentType']>('CV');
  const [fileName, setFileName] = useState('');
  const [fileSize, setFileSize] = useState('320 KB');
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileName.trim()) return;
    uploadDocument(fileName.trim(), docType, fileSize);
    setFileName('');
    setShowUploadModal(false);
  };

  const handleDownload = (doc: DocumentItem) => {
    setDownloadSuccess(`Downloaded "${doc.fileName}" successfully.`);
    setTimeout(() => setDownloadSuccess(null), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Academic & Verification Document Vault
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Store and manage verified resumes, Institutional NOCs, signed internship agreements, and certifications
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowUploadModal(true)}
          className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-2xs shadow-blue-500/20 transition-all flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Document</span>
        </button>
      </div>

      {downloadSuccess && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{downloadSuccess}</span>
        </div>
      )}

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs flex items-start justify-between gap-4 hover:border-slate-300 transition-all"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-900 line-clamp-1">
                    {doc.fileName}
                  </span>
                  <span className="text-3xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 whitespace-nowrap">
                    {doc.documentType}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-3xs text-slate-500 mt-1">
                  <span>Size: {doc.fileSize}</span>
                  <span>•</span>
                  <span>Uploaded: {doc.uploadedAt}</span>
                  <span>•</span>
                  <span className="text-emerald-700 font-semibold flex items-center gap-0.5">
                    <CheckCircle2 className="w-3 h-3" />
                    {doc.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => handleDownload(doc)}
                title="Download Document"
                className="p-2 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <Download className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => deleteDocument(doc.id)}
                title="Delete Document"
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {documents.length === 0 && (
        <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center text-slate-500">
          <FolderLock className="w-8 h-8 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-800">No documents uploaded yet</p>
          <p className="text-xs mt-1">Upload your CV or academic NOC to begin</p>
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Upload New Academic Document</h3>
              <button
                type="button"
                onClick={() => setShowUploadModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Document Type
                </label>
                <select
                  value={docType}
                  onChange={(e) => setDocType(e.target.value as DocumentItem['documentType'])}
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                >
                  <option value="CV">Curriculum Vitae (CV)</option>
                  <option value="Cover Letter">Cover Letter</option>
                  <option value="Certificate">Professional Certificate</option>
                  <option value="Internship Agreement">Signed Internship Agreement</option>
                  <option value="NOC">College No Objection Certificate (NOC)</option>
                  <option value="Other">Other Academic Document</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Document File Name / Title
                </label>
                <input
                  type="text"
                  required
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  placeholder="e.g. MCA_Final_NOC_PriyaSharma.pdf"
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Simulate File Upload
                </label>
                <div className="p-4 border border-dashed border-slate-300 rounded-xl bg-slate-50 text-center cursor-pointer hover:bg-slate-100 transition-colors">
                  <Upload className="w-6 h-6 text-slate-400 mx-auto mb-1.5" />
                  <p className="text-xs font-medium text-slate-700">
                    Click to select file (PDF, DOCX up to 10MB)
                  </p>
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        setFileName(e.target.files[0].name);
                        setFileSize(`${(e.target.files[0].size / 1024).toFixed(0)} KB`);
                      }
                    }}
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm"
                >
                  Confirm Upload
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
