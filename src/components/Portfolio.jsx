import { useRef } from 'react'
import { ArrowLeft, FileText, Download } from 'lucide-react'
import Profile from './Profile'
import LangChart from './LangChart'
import RepoCard from './RepoCard'

const LANG_COLORS = ['#58a6ff','#3fb950','#f78166','#d2a8ff','#ffa657','#79c0ff','#56d364']

export default function Portfolio({ data, onBack }) {
  const { user, topRepos, languages, totalStars, totalForks } = data

  return (
    <div style={{ minHeight: '100vh', paddingBottom: 60 }}>
      {/* 상단 네비 */}
      <div className="no-print" style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(13,17,23,0.85)', backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '0 24px', height: 52,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        maxWidth: '100%',
      }}>
        <button
          onClick={onBack}
          style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#64748b', background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 500 }}
          onMouseEnter={e => e.currentTarget.style.color = 'white'}
          onMouseLeave={e => e.currentTarget.style.color = '#64748b'}
        >
          <ArrowLeft size={14} /> 다른 아이디 검색
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 800, color: '#94a3b8', letterSpacing: '-0.3px' }}>
            <span style={{ color: 'white' }}>Git</span>Folio
          </span>
          <button
            onClick={() => window.print()}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
              color: 'white', border: 'none', borderRadius: 8,
              padding: '7px 14px', fontWeight: 700, fontSize: 12,
              cursor: 'pointer',
            }}
          >
            <Download size={13} /> PDF 저장
          </button>
        </div>
      </div>

      <div className="print-area" style={{ maxWidth: 860, margin: '0 auto', padding: '32px 20px' }}>

        {/* 히어로 배너 */}
        <div style={{
          position: 'relative', overflow: 'hidden', borderRadius: 24,
          background: 'linear-gradient(135deg, #0d1117 0%, #161b22 50%, #0d1117 100%)',
          border: '1px solid rgba(255,255,255,0.07)', padding: '44px 32px', marginBottom: 28,
        }}>
          {/* 배경 장식 */}
          <div style={{ position: 'absolute', top: -60, right: -60, width: 220, height: 220, background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: -40, left: -40, width: 180, height: 180, background: 'radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
          {/* 그리드 패턴 */}
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '28px 28px', pointerEvents: 'none' }} />
          <Profile user={user} totalStars={totalStars} totalForks={totalForks} />
        </div>

        {/* 기술스택 섹션 */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 3, height: 20, background: 'linear-gradient(to bottom, #3b82f6, #8b5cf6)', borderRadius: 2 }} />
            <h2 style={{ fontSize: 18, fontWeight: 800, color: 'white', letterSpacing: '-0.3px' }}>기술 스택</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {/* 도넛 차트 */}
            <div style={{ background: '#161b22', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, padding: 24 }}>
              <LangChart languages={languages} />
            </div>

            {/* 바 차트 */}
            <div style={{ background: '#161b22', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, padding: 24 }}>
              <p style={{ color: '#64748b', fontSize: 12, fontWeight: 700, marginBottom: 18, letterSpacing: '0.05em', textTransform: 'uppercase' }}>언어별 사용량</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {languages.slice(0, 6).map((lang, i) => {
                  const max = languages[0].count
                  const pct = Math.round((lang.count / max) * 100)
                  return (
                    <div key={lang.name}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                        <span style={{ color: '#e2e8f0', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 7 }}>
                          <span style={{ width: 8, height: 8, borderRadius: '50%', background: LANG_COLORS[i % 7], display: 'inline-block', flexShrink: 0 }} />
                          {lang.name}
                        </span>
                        <span style={{ color: '#475569', fontSize: 12, fontWeight: 600 }}>{lang.pct ?? pct}%</span>
                      </div>
                      <div style={{ height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 4, overflow: 'hidden' }}>
                        <div style={{ height: '100%', borderRadius: 4, background: LANG_COLORS[i % 7], width: `${pct}%`, transition: 'width 0.6s ease' }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 주요 프로젝트 */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 3, height: 20, background: 'linear-gradient(to bottom, #22c55e, #16a34a)', borderRadius: 2 }} />
            <h2 style={{ fontSize: 18, fontWeight: 800, color: 'white', letterSpacing: '-0.3px' }}>주요 프로젝트</h2>
            <span style={{ fontSize: 11, color: '#475569', background: 'rgba(255,255,255,0.05)', borderRadius: 20, padding: '2px 10px', border: '1px solid rgba(255,255,255,0.06)', fontWeight: 600 }}>{topRepos.length}개</span>
          </div>
          {topRepos.length === 0 ? (
            <div style={{ background: '#161b22', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, padding: 48, textAlign: 'center', color: '#475569' }}>
              레포가 없어요
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {topRepos.map(repo => <RepoCard key={repo.id} repo={repo} />)}
            </div>
          )}
        </div>

        <p style={{ textAlign: 'center', color: '#1e293b', fontSize: 11, marginTop: 40, letterSpacing: '0.05em' }}>
          Generated by GitFolio
        </p>
      </div>
    </div>
  )
}
