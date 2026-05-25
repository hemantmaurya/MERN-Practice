    import { useState } from 'react'

    function App() {
      const [count, setCount] = useState(0)

      return (
        <div style={{
          textAlign: 'center',
          padding: '50px',
          fontFamily: 'Arial, sans-serif',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          minHeight: '100vh'
        }}>
          <h1>🎓 Schulnetz MERN</h1>
          <h2>Frontend is Working! ✅</h2>
          <p>Backend is running on port 5001</p>

          <button
            onClick={() => setCount(count + 1)}
            style={{
              padding: '12px 24px',
              fontSize: '18px',
              margin: '20px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Clicked {count} times
          </button>

          <div style={{ marginTop: '30px' }}>
            <a href="http://localhost:5001" target="_blank" style={{ color: 'white' }}>
              → Test Backend API
            </a>
          </div>
        </div>
      )
    }

    export default App
