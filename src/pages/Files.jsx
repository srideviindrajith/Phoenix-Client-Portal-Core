import React, { useState, useEffect } from 'react';
import { 
  Folder, 
  FileText, 
  UploadCloud, 
  Download, 
  History, 
  Search, 
  Trash2, 
  X, 
  File, 
  Check, 
  AlertCircle,
  FolderPlus,
  Share2,
  Grid,
  List,
  Eye,
  Link,
  Star,
  Clock,
  HardDrive,
  Plus,
  Lock,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

export default function Files({ files, uploadFile, deleteFile }) {
  const [activeFolder, setActiveFolder] = useState('All Files');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'grid'
  const [sortBy, setSortBy] = useState('date'); // 'date' | 'name' | 'size'
  const [filterStatus, setFilterStatus] = useState('All'); // 'All' | 'Latest' | 'Updated' | 'Shared' | 'Archived'
  const [isLoadingSkeletons, setIsLoadingSkeletons] = useState(false);

  // Modal states
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [newFolderModalOpen, setNewFolderModalOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [previewFile, setPreviewFile] = useState(null);
  const [selectedFileForHistory, setSelectedFileForHistory] = useState(null);

  // Share state variables
  const [shareEmail, setShareEmail] = useState('');
  const [shareLink, setShareLink] = useState('');
  const [sharingItem, setSharingItem] = useState(null);

  // Folder state variables
  const [newFolderName, setNewFolderName] = useState('');

  // Drag & drop state variables
  const [dragActive, setDragActive] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Downloading simulation states
  const [downloadingFile, setDownloadingFile] = useState(null);
  const [downloadProgress, setDownloadProgress] = useState(0);

  // Folders list
  const folders = ['All Files', 'Documentation', 'Reports', 'Credentials', 'Design Files', 'Contracts', 'Assets'];

  // Trigger loading skeletons on filter/sort changes
  useEffect(() => {
    setIsLoadingSkeletons(true);
    const timer = setTimeout(() => setIsLoadingSkeletons(false), 350);
    return () => clearTimeout(timer);
  }, [sortBy, filterStatus]);

  const handleFolderChange = (folderName) => {
    setActiveFolder(folderName);
    setIsLoadingSkeletons(true);
    setTimeout(() => setIsLoadingSkeletons(false), 350);
  };

  // Filter files
  const filteredFiles = files.filter(file => {
    const matchesFolder = activeFolder === 'All Files' || file.folder === activeFolder;
    const matchesSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          file.uploadedBy.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'All' || file.status === filterStatus;
    return matchesFolder && matchesSearch && matchesStatus;
  });

  // Sort files
  const sortedFiles = [...filteredFiles].sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    } else if (sortBy === 'size') {
      const parseSize = (sizeStr) => {
        const value = parseFloat(sizeStr);
        if (sizeStr.includes('GB')) return value * 1024 * 1024;
        if (sizeStr.includes('MB')) return value * 1024;
        if (sizeStr.includes('KB')) return value;
        return value;
      };
      return parseSize(b.size) - parseSize(a.size);
    } else {
      return new Date(b.date) - new Date(a.date);
    }
  });

  const getFolderCount = (folderName) => {
    if (folderName === 'All Files') return files.length;
    return files.filter(f => f.folder === folderName).length;
  };

  // Convert bytes for upload
  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = 1;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  // Drag handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      triggerUpload(file.name, file.size);
    }
  };

  const handleFileUpload = (e) => {
    const fileList = e.target.files;
    if (fileList && fileList.length > 0) {
      triggerUpload(fileList[0].name, fileList[0].size);
    }
  };

  const triggerUpload = (fileName, sizeInBytes) => {
    setIsUploading(true);
    setUploadSuccess(false);
    setUploadProgress(0);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        
        uploadFile({
          id: `file-${Date.now()}`,
          name: fileName,
          size: sizeInBytes ? formatBytes(sizeInBytes) : '1.8 MB',
          uploadedBy: 'Jonathan Taylor',
          ownerAvatar: 'JT',
          date: new Date().toISOString().split('T')[0],
          folder: activeFolder === 'All Files' ? 'Documentation' : activeFolder,
          version: 'v1.0',
          status: 'Latest',
          isFavorite: false,
          history: [
            { version: 'v1.0', date: new Date().toISOString().split('T')[0], author: 'Jonathan Taylor', notes: 'Initial client upload.' }
          ]
        });
        
        setIsUploading(false);
        setUploadSuccess(true);
        setTimeout(() => {
          setUploadSuccess(false);
          setUploadModalOpen(false);
        }, 1500);
      }
    }, 100);
  };

  const handleDownload = (file) => {
    if (downloadingFile) return;
    setDownloadingFile(file.name);
    setDownloadProgress(0);
    
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setDownloadingFile(null), 1000);
          return 100;
        }
        return prev + 20;
      });
    }, 100);
  };

  // Generate share link simulation
  const handleGenerateShareLink = (e) => {
    e.preventDefault();
    if (!shareEmail) return;
    setShareLink(`https://phoenixai.studio/share/sec-${Math.random().toString(36).substring(2, 9)}`);
  };

  // Generate folder simulation
  const handleCreateFolder = (e) => {
    e.preventDefault();
    if (!newFolderName) return;
    setNewFolderName('');
    setNewFolderModalOpen(false);
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Latest': return 'badge-success';
      case 'Updated': return 'badge-info';
      case 'Shared': return 'badge-warning';
      case 'Archived': return 'badge-danger';
      default: return 'badge-info';
    }
  };

  // Mock activity timelines
  const activities = [
    { user: "Sarah Chen", action: "uploaded", target: "Integration Spec v2", time: "10 mins ago" },
    { user: "Jonathan Taylor", action: "downloaded", target: "Brand Assets Pack", time: "1 hour ago" },
    { user: "Liam Sterling", action: "shared", target: "Fine Tuning Report", time: "3 hours ago" },
    { user: "Dr. Sarah Chen", action: "updated", target: "AI Documentation", time: "1 day ago" }
  ];

  return (
    <div className="page-container animate-fade-in" style={{ paddingTop: '16px' }}>
      {/* Header section with top-right actions */}
      <div className="page-header" style={{ marginBottom: '24px' }}>
        <div style={{ textAlign: 'left' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px' }}>Files & Shared Documents</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Secure workspace for project files, contracts, reports and design assets.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn-secondary" style={{ padding: '8px 14px', fontSize: '0.82rem' }} onClick={() => setNewFolderModalOpen(true)}>
            <FolderPlus size={15} /> New Folder
          </button>
          <button className="btn-secondary" style={{ padding: '8px 14px', fontSize: '0.82rem' }} onClick={() => { setSharingItem(null); setShareEmail(''); setShareLink(''); setShareModalOpen(true); }}>
            <Share2 size={15} /> Share Workspace
          </button>
          <button className="btn-primary" style={{ padding: '8px 14px', fontSize: '0.82rem' }} onClick={() => { setUploadSuccess(false); setIsUploading(false); setUploadModalOpen(true); }}>
            <UploadCloud size={15} /> Upload Files
          </button>
        </div>
      </div>

      {/* Floating Download Toast */}
      {downloadingFile && (
        <div 
          className="glass-panel" 
          style={{ 
            position: 'fixed', 
            bottom: '24px', 
            right: '24px', 
            padding: '16px 20px', 
            zIndex: 1000, 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '8px', 
            width: '280px',
            border: '1px solid var(--primary)',
            background: '#09090b',
            boxShadow: '0 10px 30px rgba(249,115,22,0.15)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem' }}>
            <span style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '180px' }}>
              Downloading {downloadingFile}
            </span>
            <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{downloadProgress}%</span>
          </div>
          <div className="progress-bar-bg" style={{ height: '4px' }}>
            <div className="progress-bar-fill" style={{ width: `${downloadProgress}%` }}></div>
          </div>
        </div>
      )}

      {/* Primary Layout Grid */}
      <div className="files-layout-new">
        {/* Left Sidebar */}
        <aside className="files-sidebar-new">
          {/* Section: Folders */}
          <div className="files-sidebar-section">
            <span className="sidebar-section-title">Folders</span>
            <ul className="folder-menu-new">
              {folders.map(fName => (
                <li 
                  key={fName} 
                  className={`folder-item-new ${activeFolder === fName ? 'active' : ''}`}
                  onClick={() => handleFolderChange(fName)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Folder size={15} />
                    <span>{fName}</span>
                  </div>
                  <span className="folder-count-new">{getFolderCount(fName)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section: Storage Usage */}
          <div className="files-sidebar-section">
            <span className="sidebar-section-title">Capacity Limit</span>
            <div className="storage-card">
              <div className="storage-info">
                <span style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <HardDrive size={13} style={{ color: 'var(--primary)' }} />
                  Storage Used
                </span>
                <span style={{ color: 'var(--text-secondary)' }}>82%</span>
              </div>
              <div className="storage-bar-bg">
                <div className="storage-bar-fill" style={{ width: '82%' }}></div>
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'left' }}>
                82.4 GB used of 100 GB limit
              </div>
            </div>
          </div>

          {/* Section: Favorites */}
          <div className="files-sidebar-section">
            <span className="sidebar-section-title">Favorites</span>
            <ul className="sidebar-link-list">
              {files.filter(f => f.isFavorite).slice(0, 3).map(favFile => (
                <li 
                  key={favFile.id} 
                  className="sidebar-link-item"
                  onClick={() => setPreviewFile(favFile)}
                >
                  <Star size={13} fill="var(--primary)" style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{favFile.name}</span>
                </li>
              ))}
              {files.filter(f => f.isFavorite).length === 0 && (
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', paddingLeft: '12px' }}>
                  No starred files.
                </div>
              )}
            </ul>
          </div>

          {/* Section: Activity Feed */}
          <div className="files-sidebar-section">
            <span className="sidebar-section-title">Recent Activity</span>
            <div className="activity-timeline-compact">
              {activities.map((act, index) => (
                <div key={index} className="activity-timeline-node">
                  <div>
                    <strong>{act.user}</strong> {act.action} <span style={{ color: 'var(--text-primary)' }}>{act.target}</span>
                  </div>
                  <span className="activity-timeline-time">{act.time}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="files-main-new">
          {/* Sticky search filter toolbar */}
          <div className="files-toolbar">
            <div className="files-search-wrapper">
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                className="form-input" 
                placeholder="Search documents by name, author..." 
                style={{ paddingLeft: '38px', height: '38px', fontSize: '0.85rem' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="files-toolbar-actions">
              <select 
                className="btn-toolbar"
                style={{ paddingRight: '24px' }}
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Latest">Latest</option>
                <option value="Updated">Updated</option>
                <option value="Shared">Shared</option>
                <option value="Archived">Archived</option>
              </select>

              <select 
                className="btn-toolbar"
                style={{ paddingRight: '24px' }}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="date">Sort: Date</option>
                <option value="name">Sort: Name</option>
                <option value="size">Sort: Size</option>
              </select>

              <button 
                className={`btn-toolbar ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
                title="List View"
              >
                <List size={14} />
              </button>
              <button 
                className={`btn-toolbar ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                title="Grid View"
              >
                <Grid size={14} />
              </button>
            </div>
          </div>

          {/* Skeletons loader or actual content switcher */}
          {isLoadingSkeletons ? (
            viewMode === 'list' ? (
              <div className="files-table-card-new" style={{ padding: '16px' }}>
                {[1, 2, 3, 4, 5].map(idx => (
                  <div key={idx} className="skeleton-row" style={{ animationDelay: `${idx * 0.1}s` }}></div>
                ))}
              </div>
            ) : (
              <div className="files-grid-layout">
                {[1, 2, 3, 4].map(idx => (
                  <div key={idx} className="file-grid-card" style={{ opacity: 0.5 }}>
                    <div className="skeleton-row" style={{ height: '100px' }}></div>
                    <div className="skeleton-row" style={{ height: '20px' }}></div>
                  </div>
                ))}
              </div>
            )
          ) : (
            viewMode === 'list' ? (
              /* List Layout Table */
              <div className="files-table-card-new overflow-x-auto">
                <table className="files-table-new">
                  <thead>
                    <tr>
                      <th style={{ width: '35%' }}>Document Name</th>
                      <th>Folder</th>
                      <th>Owner</th>
                      <th>Size</th>
                      <th>Last Updated</th>
                      <th>Status</th>
                      <th style={{ width: '180px', textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedFiles.map(file => (
                      <tr key={file.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <FileText size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                            <div style={{ minWidth: 0 }}>
                              <div style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={file.name}>
                                {file.name}
                              </div>
                              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Version: {file.version || 'v1.0'}</div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="badge badge-info" style={{ fontSize: '0.7rem', padding: '3px 6px' }}>
                            {file.folder}
                          </span>
                        </td>
                        <td>
                          <div className="owner-avatar-cell">
                            <div className="owner-circle">
                              {file.ownerAvatar || file.uploadedBy.split(' ').map(n=>n[0]).join('').substring(0, 2)}
                            </div>
                            <span style={{ fontSize: '0.8rem' }}>{file.uploadedBy}</span>
                          </div>
                        </td>
                        <td>{file.size}</td>
                        <td>{file.date}</td>
                        <td>
                          <span className={`badge ${getStatusClass(file.status || 'Latest')}`} style={{ fontSize: '0.7rem' }}>
                            {file.status || 'Latest'}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '4px', justifyContent: 'flex-end' }}>
                            <button className="btn-icon" style={{ width: '28px', height: '28px' }} title="Preview File" onClick={() => setPreviewFile(file)}>
                              <Eye size={13} />
                            </button>
                            <button className="btn-icon" style={{ width: '28px', height: '28px' }} title="Download" onClick={() => handleDownload(file)}>
                              <Download size={13} />
                            </button>
                            <button className="btn-icon" style={{ width: '28px', height: '28px' }} title="Share Link" onClick={() => { setSharingItem(file); setShareEmail(''); setShareLink(''); setShareModalOpen(true); }}>
                              <Share2 size={13} />
                            </button>
                            <button className="btn-icon" style={{ width: '28px', height: '28px' }} title="Version History" onClick={() => setSelectedFileForHistory(file)}>
                              <History size={13} />
                            </button>
                            <button className="btn-icon" style={{ width: '28px', height: '28px', color: 'rgba(239, 68, 68, 0.7)' }} title="Delete" onClick={() => deleteFile(file.id)}>
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {sortedFiles.length === 0 && (
                      <tr>
                        <td colSpan="7" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                          <AlertCircle size={24} style={{ margin: '0 auto 10px', opacity: 0.4, display: 'block' }} />
                          No files found in folder "{activeFolder}" matching query.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            ) : (
              /* Grid Layout Cards */
              <div className="files-grid-layout">
                {sortedFiles.map(file => (
                  <div key={file.id} className="file-grid-card">
                    <div className="file-card-preview">
                      <FileText size={40} />
                      <span className={`badge ${getStatusClass(file.status || 'Latest')}`} style={{ position: 'absolute', top: '10px', right: '10px', fontSize: '0.65rem' }}>
                        {file.status || 'Latest'}
                      </span>
                    </div>
                    <div className="file-card-info">
                      <div className="file-card-title" title={file.name}>{file.name}</div>
                      <div className="file-card-meta">
                        <span>{file.size}</span>
                        <span>{file.folder}</span>
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px', textAlign: 'left' }}>
                        Updated by {file.uploadedBy}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '4px', borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '10px', marginTop: '4px', justifyContent: 'space-between' }}>
                      <button className="btn-secondary" style={{ padding: '4px 8px', fontSize: '0.75rem', height: '28px' }} onClick={() => setPreviewFile(file)}>
                        <Eye size={12} /> Preview
                      </button>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button className="btn-icon" style={{ width: '28px', height: '28px' }} title="Download" onClick={() => handleDownload(file)}>
                          <Download size={12} />
                        </button>
                        <button className="btn-icon" style={{ width: '28px', height: '28px' }} title="Share" onClick={() => { setSharingItem(file); setShareEmail(''); setShareLink(''); setShareModalOpen(true); }}>
                          <Share2 size={12} />
                        </button>
                        <button className="btn-icon" style={{ width: '28px', height: '28px', color: 'rgba(239, 68, 68, 0.7)' }} title="Delete" onClick={() => deleteFile(file.id)}>
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {sortedFiles.length === 0 && (
                  <div style={{ gridColumn: '1 / -1', padding: '40px', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.01)', border: '1px dashed rgba(255,255,255,0.05)', borderRadius: '12px', textAlign: 'center' }}>
                    <AlertCircle size={24} style={{ margin: '0 auto 10px', opacity: 0.4 }} />
                    No files found in folder "{activeFolder}".
                  </div>
                )}
              </div>
            )
          )}
        </div>
      </div>

      {/* Modal: Drag & Drop File Upload */}
      {uploadModalOpen && (
        <div className="upload-modal-overlay">
          <div className="upload-modal-content">
            <button className="btn-icon" style={{ position: 'absolute', top: '16px', right: '16px', width: '30px', height: '30px' }} onClick={() => setUploadModalOpen(false)}>
              <X size={14} />
            </button>
            <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '8px', textAlign: 'left' }}>Upload Documents</h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '20px', textAlign: 'left' }}>
              Add assets into your secure folder: <strong style={{ color: 'var(--primary)' }}>{activeFolder}</strong>
            </p>

            <div 
              className={`upload-dropzone-new ${dragActive ? 'active' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <UploadCloud size={32} style={{ color: 'var(--primary)' }} />
              {isUploading ? (
                <div>
                  <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--primary)' }}>Scanning & Encrypting File...</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Uploading to Phoenix secure container</p>
                </div>
              ) : uploadSuccess ? (
                <div style={{ color: 'var(--success)' }}>
                  <p style={{ fontSize: '0.88rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'center' }}>
                    <Check size={16} /> File cataloged successfully!
                  </p>
                </div>
              ) : (
                <div>
                  <p style={{ fontSize: '0.88rem', fontWeight: 600 }}>Drag and drop files here, or <span className="text-gradient" style={{ textDecoration: 'underline' }}>browse</span></p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>PDF, XLSX, ZIP, PNG, JSON (Max 100MB)</p>
                  <input type="file" style={{ display: 'none' }} id="modal-file-upload" onChange={handleFileUpload} />
                  <button type="button" style={{ display: 'none' }} onClick={() => document.getElementById('modal-file-upload').click()} />
                </div>
              )}
            </div>

            {isUploading && (
              <div className="upload-progress-area">
                <div style={{ display: 'flex', justifyItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  <span>Uploading payload...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="progress-bar-bg" style={{ height: '4px' }}>
                  <div className="progress-bar-fill" style={{ width: `${uploadProgress}%` }}></div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal: Share Link Generator */}
      {shareModalOpen && (
        <div className="upload-modal-overlay">
          <div className="upload-modal-content" style={{ maxWidth: '440px' }}>
            <button className="btn-icon" style={{ position: 'absolute', top: '16px', right: '16px', width: '30px', height: '30px' }} onClick={() => setShareModalOpen(false)}>
              <X size={14} />
            </button>
            <h3 style={{ fontSize: '1.15rem', color: '#fff', marginBottom: '8px', textAlign: 'left' }}>
              {sharingItem ? 'Share Document' : 'Share Workspace Folder'}
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '20px', textAlign: 'left' }}>
              {sharingItem ? `Generate public secure link for "${sharingItem.name}"` : `Share folder access permissions for "${activeFolder}"`}
            </p>

            <form onSubmit={handleGenerateShareLink} style={{ textAlign: 'left' }}>
              <div className="form-group">
                <label htmlFor="share-email">Authorized Recipient Email</label>
                <input 
                  id="share-email"
                  type="email" 
                  className="form-input" 
                  placeholder="recipient@company.com" 
                  value={shareEmail}
                  onChange={(e) => setShareEmail(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}>
                Generate Secure Link
              </button>
            </form>

            {shareLink && (
              <div style={{ marginTop: '20px', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.04)', textAlign: 'left' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Secure link generated:</div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <input type="text" className="form-input" value={shareLink} readOnly style={{ fontSize: '0.78rem', height: '32px' }} />
                  <button className="btn-icon" style={{ height: '32px', width: '32px' }} title="Copy Link" onClick={() => navigator.clipboard.writeText(shareLink)}>
                    <Link size={13} />
                  </button>
                </div>
                <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                  Link will auto-expire in 72 hours. Authorized logs will document all connections.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal: New Folder Dialog */}
      {newFolderModalOpen && (
        <div className="upload-modal-overlay">
          <div className="upload-modal-content" style={{ maxWidth: '400px' }}>
            <button className="btn-icon" style={{ position: 'absolute', top: '16px', right: '16px', width: '30px', height: '30px' }} onClick={() => setNewFolderModalOpen(false)}>
              <X size={14} />
            </button>
            <h3 style={{ fontSize: '1.15rem', color: '#fff', marginBottom: '8px', textAlign: 'left' }}>Create New Folder</h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '20px', textAlign: 'left' }}>
              Create a custom file collection category in your secure workspace.
            </p>

            <form onSubmit={handleCreateFolder} style={{ textAlign: 'left' }}>
              <div className="form-group">
                <label htmlFor="folder-name">Folder Name</label>
                <input 
                  id="folder-name"
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Invoices Q3" 
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}>
                Create Folder
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Document Preview Card overlay */}
      {previewFile && (
        <div className="upload-modal-overlay" onClick={() => setPreviewFile(null)}>
          <div className="upload-modal-content" style={{ maxWidth: '460px', textAlign: 'left' }} onClick={(e) => e.stopPropagation()}>
            <button className="btn-icon" style={{ position: 'absolute', top: '16px', right: '16px', width: '30px', height: '30px' }} onClick={() => setPreviewFile(null)}>
              <X size={14} />
            </button>
            <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '16px' }}>Document Preview</h3>
            
            <div style={{ padding: '24px', background: 'rgba(255, 255, 255, 0.015)', border: '1px solid rgba(255, 255, 255, 0.03)', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <FileText size={36} style={{ color: 'var(--primary)' }} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.98rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{previewFile.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Folder: {previewFile.folder} • Version: {previewFile.version}</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem', borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Status:</span>
                  <span className={`badge ${getStatusClass(previewFile.status || 'Latest')}`} style={{ fontSize: '0.68rem' }}>{previewFile.status || 'Latest'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>File Size:</span>
                  <span>{previewFile.size}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Owner/Uploader:</span>
                  <span>{previewFile.uploadedBy}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Last Sync Date:</span>
                  <span>{previewFile.date}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
              <button className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => { setSharingItem(previewFile); setShareEmail(''); setShareLink(''); setShareModalOpen(true); setPreviewFile(null); }}>
                <Share2 size={14} /> Share Link
              </button>
              <button className="btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => { handleDownload(previewFile); setPreviewFile(null); }}>
                <Download size={14} /> Download File
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Version History Drawer */}
      {selectedFileForHistory && (
        <>
          <div className="history-drawer-backdrop" onClick={() => setSelectedFileForHistory(null)}></div>
          <div className="history-drawer">
            <div className="history-drawer-header">
              <h3 style={{ fontSize: '1.1rem' }}>Version Control</h3>
              <button className="btn-icon" onClick={() => setSelectedFileForHistory(null)}>
                <X size={16} />
              </button>
            </div>
            
            <div style={{ padding: '20px', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', textAlign: 'left' }}>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', wordBreak: 'break-all' }}>{selectedFileForHistory.name}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                Total Revisions: {selectedFileForHistory.history ? selectedFileForHistory.history.length : 1}
              </div>
            </div>

            <div className="history-list">
              {selectedFileForHistory.history && selectedFileForHistory.history.map((rev, index) => (
                <div key={index} className="history-card">
                  <div className="history-card-header">
                    <span className="history-v-tag">{rev.version}</span>
                    <span className="history-author">{rev.author}</span>
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                    Uploaded on {rev.date}
                  </div>
                  <p className="history-notes">{rev.notes}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
