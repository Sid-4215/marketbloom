'use client'

import { useState, useEffect } from 'react'

interface Submission {
  id: number
  name: string
  business: string
  service: string
  phone: string
  message: string
  timestamp: string
  status: string
}

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [password, setPassword] = useState('')
  const [loginMessage, setLoginMessage] = useState('')
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [loading, setLoading] = useState(false)

  const API_KEY = process.env.NEXT_PUBLIC_API_KEY || 'marketbloom_secure_key_2025'

  useEffect(() => {
    const token = localStorage.getItem('adminToken')
    if (token) {
      setIsLoggedIn(true)
      loadSubmissions()
    }
  }, [])

  const login = async () => {
    if (!password) {
      setLoginMessage('Please enter a password')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-Key': API_KEY
        },
        body: JSON.stringify({ password })
      })

      const data = await response.json()

      if (data.success) {
        localStorage.setItem('adminToken', data.token)
        setIsLoggedIn(true)
        setLoginMessage('✅ Login successful! Loading submissions...')
        loadSubmissions()
      } else {
        setLoginMessage('❌ ' + data.message)
      }
    } catch (error) {
      setLoginMessage('❌ Login failed: ' + (error as Error).message)
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('adminToken')
    setIsLoggedIn(false)
    setPassword('')
    setLoginMessage('')
    setSubmissions([])
  }

  const loadSubmissions = async () => {
    const token = localStorage.getItem('adminToken')
    if (!token) {
      setIsLoggedIn(false)
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/submissions', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'X-API-Key': API_KEY
        }
      })

      const data = await response.json()

      if (data.success) {
        setSubmissions(data.data)
      } else {
        setLoginMessage('Error loading submissions: ' + data.message)
        if (data.message.includes('authentication') || response.status === 401) {
          logout()
        }
      }
    } catch (error) {
      setLoginMessage('Failed to load submissions: ' + (error as Error).message)
    } finally {
      setLoading(false)
    }
  }

  const deleteSubmission = async (id: number) => {
    if (!confirm('Are you sure you want to delete this submission? This action cannot be undone.')) {
      return
    }

    const token = localStorage.getItem('adminToken')
    if (!token) {
      setIsLoggedIn(false)
      return
    }

    try {
      const response = await fetch(`/api/submissions/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'X-API-Key': API_KEY
        }
      })

      const data = await response.json()

      if (data.success) {
        alert('Submission deleted successfully!')
        loadSubmissions()
      } else {
        alert('Error deleting submission: ' + data.message)
        if (data.message.includes('authentication') || response.status === 401) {
          logout()
        }
      }
    } catch (error) {
      alert('Failed to delete submission: ' + (error as Error).message)
    }
  }

  const contactLead = (phone: string) => {
    window.open(`https://wa.me/91${phone}`, '_blank')
  }

  const totalSubmissions = submissions.length
  const newSubmissions = submissions.filter(s => s.status === 'new').length
  const today = new Date().toDateString()
  const todaySubmissions = submissions.filter(s => 
    new Date(s.timestamp).toDateString() === today
  ).length

  if (!isLoggedIn) {
    return (
      <div className="admin-container">
        <div className="container">
          <div className="header">
            <h1>MarketBloom Admin Panel</h1>
            <p>Manage form submissions and monitor leads</p>
          </div>
          
          <div className="login-form">
            <h2>🔐 Admin Login</h2>
            <div className="form-group">
              <label htmlFor="password">Admin Password</label>
              <input 
                type="password" 
                id="password" 
                placeholder="Enter admin password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && login()}
                autoComplete="current-password"
              />
            </div>
            <button onClick={login} disabled={loading}>
              {loading ? 'Logging in...' : 'Login to Dashboard'}
            </button>
            {loginMessage && (
              <div className={loginMessage.includes('✅') ? 'success' : 'error'}>
                {loginMessage}
              </div>
            )}
          </div>
        </div>

        <style jsx>{`
          .admin-container {
            min-height: 100vh;
            background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
            color: #f1f5f9;
            padding: 20px;
          }

          .header {
            text-align: center;
            margin-bottom: 30px;
            padding: 20px;
            background: rgba(30, 41, 59, 0.8);
            border-radius: 10px;
            border: 1px solid #334155;
          }

          .header h1 {
            color: #facc15;
            margin-bottom: 10px;
          }

          .login-form {
            background: #1e293b;
            padding: 30px;
            border-radius: 10px;
            margin: 20px auto;
            max-width: 400px;
            border: 1px solid #334155;
          }

          .form-group {
            margin-bottom: 20px;
          }

          label {
            display: block;
            margin-bottom: 8px;
            font-weight: 600;
            color: #cbd5e1;
          }

          input {
            width: 100%;
            padding: 12px;
            border: 1px solid #475569;
            border-radius: 5px;
            background: #334155;
            color: #f1f5f9;
            font-size: 16px;
          }

          button {
            padding: 12px 24px;
            border: none;
            border-radius: 5px;
            background: #facc15;
            color: #1e293b;
            cursor: pointer;
            font-weight: bold;
            font-size: 16px;
            width: 100%;
          }

          button:disabled {
            opacity: 0.6;
            cursor: not-allowed;
          }

          .error {
            color: #ef4444;
            margin: 10px 0;
            padding: 10px;
            background: rgba(239, 68, 68, 0.1);
            border-radius: 5px;
            border: 1px solid #ef4444;
          }

          .success {
            color: #22c55e;
            margin: 10px 0;
            padding: 10px;
            background: rgba(34, 197, 94, 0.1);
            border-radius: 5px;
            border: 1px solid #22c55e;
          }
        `}</style>
      </div>
    )
  }

  return (
    <div className="admin-container">
      <div className="container">
        <div className="header">
          <h1>MarketBloom Admin Panel</h1>
          <p>Manage form submissions and monitor leads</p>
        </div>
        
        <div className="admin-panel">
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
            <h2>📋 Form Submissions</h2>
            <div>
              <button onClick={loadSubmissions} disabled={loading}>🔄 Refresh</button>
              <button onClick={logout} style={{background: '#475569', marginLeft: '10px'}}>🚪 Logout</button>
            </div>
          </div>
          
          <div className="stats">
            <div className="stat-card">
              <div className="stat-number">{totalSubmissions}</div>
              <div className="stat-label">Total Submissions</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{newSubmissions}</div>
              <div className="stat-label">New Leads</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{todaySubmissions}</div>
              <div className="stat-label">Today</div>
            </div>
          </div>
          
          <div className="submissions-list">
            {loading ? (
              <p style={{textAlign: 'center', color: '#94a3b8', padding: '40px'}}>Loading submissions...</p>
            ) : submissions.length === 0 ? (
              <p style={{textAlign: 'center', color: '#94a3b8', padding: '40px'}}>No submissions yet.</p>
            ) : (
              submissions.map(submission => (
                <div key={submission.id} className="submission">
                  <div className="submission-header">
                    <div className="submission-title">
                      <h3>{submission.business}</h3>
                      <div className="submission-meta">
                        Submitted: {new Date(submission.timestamp).toLocaleString()} 
                        | ID: {submission.id}
                        | Status: <span style={{color: submission.status === 'new' ? '#facc15' : '#22c55e'}}>
                          {submission.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="submission-details">
                    <div className="detail-item">
                      <span className="detail-label">👤 Name:</span> {submission.name}
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">🎯 Service:</span> {submission.service}
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">📱 Phone:</span> 
                      <a href={`https://wa.me/91${submission.phone}`} target="_blank" style={{color: '#22c55e', textDecoration: 'none', marginLeft: '5px'}}>
                        {submission.phone} ↗
                      </a>
                    </div>
                  </div>
                  {submission.message && (
                    <div className="detail-item">
                      <span className="detail-label">💬 Message:</span> 
                      <div style={{marginTop: '5px', padding: '10px', background: '#475569', borderRadius: '5px'}}>
                        {submission.message}
                      </div>
                    </div>
                  )}
                  <div className="actions">
                    <button onClick={() => contactLead(submission.phone)}>
                      📞 Contact
                    </button>
                    <button className="btn-danger" onClick={() => deleteSubmission(submission.id)}>
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .admin-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
          color: #f1f5f9;
          padding: 20px;
        }

        .header {
          text-align: center;
          margin-bottom: 30px;
          padding: 20px;
          background: rgba(30, 41, 59, 0.8);
          border-radius: 10px;
          border: 1px solid #334155;
        }

        .admin-panel {
          background: #1e293b;
          padding: 30px;
          border-radius: 10px;
          border: 1px solid #334155;
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 15px;
          margin-bottom: 20px;
        }

        .stat-card {
          background: #334155;
          padding: 20px;
          border-radius: 8px;
          text-align: center;
          border: 1px solid #475569;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: bold;
          color: #facc15;
        }

        .stat-label {
          color: #94a3b8;
          font-size: 14px;
        }

        .submission {
          background: #334155;
          padding: 20px;
          margin: 15px 0;
          border-radius: 8px;
          border-left: 4px solid #facc15;
        }

        .submission-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 15px;
        }

        .submission-title h3 {
          color: #facc15;
          margin-bottom: 5px;
        }

        .submission-meta {
          color: #94a3b8;
          font-size: 14px;
        }

        .submission-details {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 10px;
          margin-bottom: 15px;
        }

        .detail-item {
          margin-bottom: 8px;
        }

        .detail-label {
          font-weight: 600;
          color: #cbd5e1;
        }

        .actions {
          display: flex;
          gap: 10px;
          margin-top: 15px;
        }

        button {
          padding: 8px 16px;
          border: none;
          border-radius: 5px;
          background: #facc15;
          color: #1e293b;
          cursor: pointer;
          font-weight: bold;
        }

        button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .btn-danger {
          background: #dc2626;
          color: white;
        }

        .btn-danger:hover {
          background: #b91c1c;
        }
      `}</style>
    </div>
  )
}