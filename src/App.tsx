import { useState, useEffect, useCallback } from 'react'
import { convexClient, type File, type Folder } from './convex'

const generateId = () => Math.random().toString(36).substring(2, 15)

function App() {
  const [files, setFiles] = useState<File[]>([])
  const [folders, setFolders] = useState<Folder[]>([])
  const [currentView, setCurrentView] = useState<'archive' | 'file' | 'upload'>('archive')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [selectedFolder, setSelectedFolder] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [uploadClicks, setUploadClicks] = useState(0)
  const [showUpload, setShowUpload] = useState(false)
  const [secretAttempt, setSecretAttempt] = useState<string>('')
  const [glitchText, setGlitchText] = useState<string | null>(null)
  const [lastLog, setLastLog] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [horrorGlitch, setHorrorGlitch] = useState(false)
  const [screenShake, setScreenShake] = useState(false)
  const [dangerMode, setDangerMode] = useState(false)

  const loadData = useCallback(async () => {
    try {
      const loadedFiles = await convexClient.query<File>('files:getAll', {})
      const loadedFolders = await convexClient.query<Folder>('folders:getAll', {})
      setFiles(loadedFiles)
      setFolders(loadedFolders)
    } catch {
      console.log('Using mock data')
      setFiles([])
      setFolders([
        { _id: '1', name: 'EXPERIMENTS', description: 'Physics experiments', fileCount: 0, order: 1 },
        { _id: '2', name: 'CORRESPONDENCE', description: 'Letters', fileCount: 0, order: 2 },
        { _id: '3', name: 'THEORIES', description: 'Theories', fileCount: 0, order: 3 },
      ])
    }
    setIsLoading(false)
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  useEffect(() => {
    const timer = setTimeout(() => setLastLog(null), 3000)
    return () => clearTimeout(timer)
  }, [lastLog])

  const filteredFiles = files.filter((f) => {
    const matchFolder = selectedFolder === 'all' || f.folderId === selectedFolder
    const matchSearch = !searchQuery || 
      f.fileId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.title.toLowerCase().includes(searchQuery.toLowerCase())
    return matchFolder && matchSearch
  })

  const handleFileClick = (file: File) => {
    setSelectedFile(file)
    setCurrentView('file')
    setGlitchText(`ACCESSING: ${file.fileId}`)
    setScreenShake(true)
    
    if (file.classification === 'TOP SECRET') {
      setDangerMode(true)
      setHorrorGlitch(true)
      setTimeout(() => setHorrorGlitch(false), 3000)
    }
    
    if (Math.random() > 0.85) {
      setHorrorGlitch(true)
      setTimeout(() => setHorrorGlitch(false), 2000)
    }
    
    setTimeout(() => {
      setGlitchText(null)
      setScreenShake(false)
      setDangerMode(false)
    }, 1500)
  }

  const handleFolderClick = (folderId: string) => {
    setSelectedFolder(folderId)
  }

  const handleTitleClick = () => {
    setUploadClicks(c => c + 1)
    if (uploadClicks >= 2) {
      if (secretAttempt === 'EINSTEIN1955' || secretAttempt === 'MARIE1903') {
        setShowUpload(true)
        setCurrentView('upload')
        setUploadClicks(0)
        setSecretAttempt('')
        setGlitchText('// UPLOAD TERMINAL ACCESSED //')
      } else {
        setGlitchText('// ACCESS DENIED - ENTER CODE //')
        setUploadClicks(0)
      }
      setTimeout(() => setGlitchText(null), 2000)
    }
  }

  const handleSecretInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSecretAttempt(e.target.value.toUpperCase())
  }

  const handleImageUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const fileInput = form.elements.namedItem('image') as HTMLInputElement
    const noteInput = form.elements.namedItem('note') as HTMLTextAreaElement
    
    const file = fileInput.files?.[0]
    if (!file) return
    
    const title = file.name.split('.')[0]
    const reader = new FileReader()
    reader.onload = async () => {
      try {
        await convexClient.mutation('files:upload', {
          _id: generateId(),
          imageUrl: reader.result as string,
          fileId: `DOC-${Math.floor(1000 + Math.random() * 9000)}`,
          title,
          note: noteInput.value || 'No notes.',
          classification: 'DECLASSIFIED',
          folderId: 'general',
          createdAt: Date.now(),
          views: 0
        })
      } catch {
        const newFile: File = {
          _id: generateId(),
          imageUrl: reader.result as string,
          fileId: `DOC-${Math.floor(1000 + Math.random() * 9000)}`,
          title,
          note: noteInput.value || 'No notes.',
          classification: 'DECLASSIFIED',
          folderId: 'general',
          createdAt: Date.now(),
          views: 0
        }
        setFiles(prev => [...prev, newFile])
      }
      setGlitchText('// FILE UPLOADED SUCCESSFULLY //')
      setTimeout(() => setGlitchText(null), 2000)
      setCurrentView('archive')
      setShowUpload(false)
      setLastLog(`UPLOAD: ${new Date().toISOString()}`)
    }
    reader.readAsDataURL(file)
  }

  if (isLoading) {
    return (
      <div className="terminal loading">
        <div className="scanlines" />
        <div className="grain" />
        <div className="vignette" />
        <div className="loading-text">
          <span className="blink">INITIALIZING ARCHIVE SYSTEM...</span>
        </div>
      </div>
    )
  }

  return (
    <div className={`terminal ${screenShake ? 'shake' : ''}`}>
      <div className="scanlines" />
      <div className="grain" />
      <div className="vignette" />
      <div className="glitch-horror" style={{ opacity: horrorGlitch ? 1 : 0 }} />
      <div className="static-overlay" style={{ opacity: horrorGlitch ? 0.15 : 0 }} />
      
      <header className="header">
        <h1 className={dangerMode ? 'danger' : ''} onClick={handleTitleClick} style={{ cursor: 'pointer' }} title="Click 3 times...">ALINSTEIN SECRET FILES</h1>
        <div className="subtitle">
          // ARCHIVE TERMINAL v2.4.7 // ACCESS LEVEL: <span className="blink">CLEARED</span>
          {dangerMode && <span className="danger" style={{ marginLeft: '16px' }}>[⚠ BREACH DETECTED]</span>}
        </div>
        {uploadClicks > 0 && uploadClicks < 3 && (
          <div className="secret-prompt">
            <span>ENTER ACCESS CODE:</span>
            <input
              type="text"
              value={secretAttempt}
              onChange={handleSecretInput}
              placeholder="___"
              autoFocus
            />
          </div>
        )}
        {glitchText && <div className="glitch-overlay">{glitchText}</div>}
      </header>

      {currentView === 'archive' && (
        <>
          <nav className="nav-bar">
            <div className="search-terminal">
              <span className="prompt">&gt;</span>
              <input
                type="text"
                placeholder="SEARCH ARCHIVE..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="nav-folders">
              {[{ _id: 'all', name: '[ ALL FILES ]', description: '', fileCount: files.length, order: 0 }, ...folders].map((folder) => (
                <button
                  key={folder._id}
                  className={`folder-btn ${selectedFolder === folder._id ? 'active' : ''}`}
                  onClick={() => handleFolderClick(folder._id)}
                >
                  {folder.name}
                  <span className="count">[{folder.fileCount || files.length}]</span>
                </button>
              ))}
            </div>
          </nav>

          <main className="archive-grid">
            {filteredFiles.length === 0 ? (
              <div className="empty-state">
                <div className="empty-text">NO FILES FOUND IN ARCHIVE</div>
                <div className="empty-subtext">// THE ARCHIVE APPEARS TO BE EMPTY //</div>
              </div>
            ) : (
              filteredFiles.map((file) => (
                <div
                  key={file._id}
                  className="file-card"
                  onClick={() => handleFileClick(file)}
                >
                  <div className="file-thumbnail">
                    <img src={file.imageUrl} alt={file.title} />
                    <div className="scanline-sweep" />
                  </div>
                  <div className="file-info">
                    <div className="file-id">{file.fileId}</div>
                    <div className={`classification ${file.classification.toLowerCase().replace(' ', '-')}`}>
                      [{file.classification}]
                    </div>
                    <div className="file-date">
                      {new Date(file.createdAt).toLocaleDateString('en-US', { 
                        year: '2-digit', 
                        month: '2-digit', 
                        day: '2-digit' 
                      })}
                    </div>
                  </div>
                </div>
              ))
            )}
          </main>

          <footer className="footer">
            <div className="status-bar">
              <span className={horrorGlitch ? 'danger' : ''}>
                {horrorGlitch ? '⚠ SYSTEM COMPROMISED' : 'ARCHIVE STATUS: ONLINE'}
              </span>
              <span>|</span>
              <span>FILES: {files.length}</span>
              <span>|</span>
              <span>TERM_ID: {Math.random().toString(36).substring(7).toUpperCase()}</span>
              {lastLog && <span className="system-log">| {lastLog}</span>}
            </div>
          </footer>
        </>
      )}

      {currentView === 'file' && selectedFile && (
        <div className={`file-viewer ${dangerMode ? 'danger' : ''}`}>
          <button className="close-btn" onClick={() => {
            setCurrentView('archive')
            setDangerMode(false)
          }}>
            [CLOSE FILE]
          </button>
          <div className="file-viewer-content">
            <div className="file-image-container">
              <img src={selectedFile.imageUrl} alt={selectedFile.title} />
              <div className="image-overlay" />
            </div>
            <div className="file-details">
              <div className="file-header">
                <span className="view-file-id">{selectedFile.fileId}</span>
                <span className={`view-classification ${selectedFile.classification.toLowerCase().replace(' ', '-')}`}>
                  [{selectedFile.classification}]
                </span>
              </div>
              <div className="file-metadata">
                <div>UPLOADED: {new Date(selectedFile.createdAt).toLocaleString()}</div>
                <div>ACCESSES: {selectedFile.views}</div>
                <div>FOLDER: {selectedFile.folderId.toUpperCase()}</div>
              </div>
              <div className="handwritten-note">
                <div className="note-label">// FIELD NOTES</div>
                <p>{selectedFile.note}</p>
              </div>
            </div>
          </div>
          <div className="nav-arrows">
            <button 
              onClick={() => {
                const idx = filteredFiles.indexOf(selectedFile)
                if (idx > 0) handleFileClick(filteredFiles[idx - 1])
              }}
            >
              ◄ PREV
            </button>
            <button 
              onClick={() => {
                const idx = filteredFiles.indexOf(selectedFile)
                if (idx < filteredFiles.length - 1) handleFileClick(filteredFiles[idx + 1])
              }}
            >
              NEXT ►
            </button>
          </div>
        </div>
      )}

      {currentView === 'upload' && showUpload && (
        <div className="upload-terminal">
          <div className="upload-header">
            // UPLOAD TERMINAL //
            <br />
            <span className="warning">WARNING: UNAUTHORIZED UPLOADS ARE MONITORED</span>
          </div>
          <form onSubmit={handleImageUpload} className="upload-form">
            <div className="form-group">
              <label>SELECT FILE:</label>
              <input type="file" name="image" accept="image/*" required />
            </div>
            <div className="form-group">
              <label>FIELD NOTES:</label>
              <textarea name="note" placeholder="Enter handwritten notes..." />
            </div>
            <button type="submit" className="upload-btn">
              [ UPLOAD TO ARCHIVE ]
            </button>
          </form>
          <button className="back-btn" onClick={() => setCurrentView('archive')}>
            [ RETURN TO ARCHIVE ]
          </button>
        </div>
      )}
    </div>
  )
}

export default App