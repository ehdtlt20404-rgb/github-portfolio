import { useState } from 'react'
import { Search, Zap, BarChart2, FileText, ArrowRight } from 'lucide-react'

const FEATURES = [
  { icon: <Zap size={16} className="text-yellow-400" />, title: '5초 완성', desc: '아이디 하나로 자동 분석', color: 'rgba(234,179,8,0.08)', border: 'rgba(234,179,8,0.15)' },
  { icon: <BarChart2 size={16} className="text-blue-400" />, title: '기술 스택 시각화', desc: '언어별 차트로 한눈에', color: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.15)' },
  { icon: <FileText size={16} className="text-green-400" />, title: 'PDF 저장', desc: '포트폴리오를 파일로 보관', color: 'rgba(34,197,94,0.08)', border: 'rgba(34,197,94,0.15)' },
]

const EXAMPLES = ['torvalds', 'gaearon', 'ehdtlt20404-rgb']

export default function SearchBar({ onSearch, loading }) {
  const [input, setInput] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (input.trim()) onSearch(input.trim())
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 16px', position: 'relative', overflow: 'hidden' }}>
      {/* 배경 그라디언트 */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '15%', left: '10%', width: 500, height: 500, background: 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '15%', right: '10%', width: 400, height: 400, background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 800, height: 800, background: 'radial-gradient(circle, rgba(30,41,59,0.4) 0%, transparent 60%)', borderRadius: '50%' }} />
      </div>

      <div style={{ position: 'relative', width: '100%', maxWidth: 520, textAlign: 'center' }}>
        {/* 로고 배지 */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 20, padding: '5px 14px', marginBottom: 24 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#3b82f6', boxShadow: '0 0 6px #3b82f6' }} />
          <span style={{ fontSize: 12, color: '#60a5fa', fontWeight: 600 }}>GitHub Portfolio Generator</span>
        </div>

        {/* 타이틀 */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginBottom: 12 }}>
          <div style={{ background: 'linear-gradient(135deg, #1e293b, #0f172a)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 16, padding: '10px 11px' }}>
            <svg height="28" viewBox="0 0 16 16" width="28" fill="white">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
            </svg>
          </div>
          <h1 style={{ fontSize: 52, fontWeight: 900, color: 'white', letterSpacing: '-2px', lineHeight: 1 }}>GitFolio</h1>
        </div>

        <p style={{ color: '#64748b', fontSize: 16, marginBottom: 36, lineHeight: 1.6 }}>
          GitHub 아이디 하나로<br />
          <span style={{ color: '#94a3b8' }}>나만의 포트폴리오를 5초 만에 완성하세요</span>
        </p>

        {/* 검색 폼 */}
        <form onSubmit={handleSubmit} style={{ marginBottom: 16 }}>
          <div style={{
            display: 'flex', gap: 8, background: 'rgba(15,23,42,0.8)', backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.1)', borderRadius: 16, padding: 6,
            boxShadow: '0 0 0 1px rgba(59,130,246,0)', transition: 'box-shadow 0.2s',
          }}
            onFocus={() => {}}
          >
            <div style={{ position: 'relative', flex: 1 }}>
              <Search style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#475569', pointerEvents: 'none' }} size={16} />
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="GitHub 아이디를 입력하세요"
                style={{
                  width: '100%', background: 'transparent', paddingLeft: 42, paddingRight: 16,
                  paddingTop: 12, paddingBottom: 12, color: 'white', fontSize: 15,
                  border: 'none', outline: 'none',
                }}
                autoFocus
              />
            </div>
            <button
              type="submit"
              disabled={loading || !input.trim()}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                background: loading ? 'rgba(59,130,246,0.5)' : 'linear-gradient(135deg, #3b82f6, #6366f1)',
                color: 'white', border: 'none', borderRadius: 11, padding: '12px 20px',
                fontWeight: 700, fontSize: 14, cursor: input.trim() ? 'pointer' : 'not-allowed',
                opacity: !input.trim() ? 0.4 : 1, transition: 'all 0.15s', whiteSpace: 'nowrap',
              }}
            >
              {loading ? '분석 중...' : <><span>생성하기</span><ArrowRight size={14} /></>}
            </button>
          </div>
        </form>

        {/* 예시 */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 40 }}>
          <span style={{ fontSize: 12, color: '#334155' }}>예시:</span>
          {EXAMPLES.map((ex, i) => (
            <span key={ex}>
              <button
                onClick={() => onSearch(ex)}
                style={{ fontSize: 12, color: '#475569', background: 'none', border: 'none', cursor: 'pointer', padding: '2px 4px', borderRadius: 4, transition: 'color 0.15s' }}
                onMouseEnter={e => e.target.style.color = '#94a3b8'}
                onMouseLeave={e => e.target.style.color = '#475569'}
              >{ex}</button>
              {i < EXAMPLES.length - 1 && <span style={{ color: '#1e293b' }}> · </span>}
            </span>
          ))}
        </div>

        {/* 기능 카드 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          {FEATURES.map(f => (
            <div key={f.title} style={{
              background: f.color, border: `1px solid ${f.border}`,
              borderRadius: 14, padding: '14px 12px', textAlign: 'left',
            }}>
              <div style={{ marginBottom: 8 }}>{f.icon}</div>
              <div style={{ color: 'white', fontSize: 12, fontWeight: 700, marginBottom: 3 }}>{f.title}</div>
              <div style={{ color: '#64748b', fontSize: 11, lineHeight: 1.4 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
