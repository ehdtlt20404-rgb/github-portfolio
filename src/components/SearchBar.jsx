import { useState } from 'react'
import { Search, Zap, BarChart2, FileText } from 'lucide-react'

const FEATURES = [
  { icon: <Zap size={18} className="text-yellow-400" />, title: '5초 만에 완성', desc: '아이디 하나로 자동 분석' },
  { icon: <BarChart2 size={18} className="text-blue-400" />, title: '기술 스택 시각화', desc: '언어별 차트로 한눈에' },
  { icon: <FileText size={18} className="text-green-400" />, title: 'PDF 저장', desc: '포트폴리오를 파일로 보관' },
]

export default function SearchBar({ onSearch, loading }) {
  const [input, setInput] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (input.trim()) onSearch(input.trim())
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* 배경 장식 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-lg text-center">
        {/* 로고 */}
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="bg-white/10 rounded-2xl p-3">
            <svg height="32" viewBox="0 0 16 16" width="32" fill="white">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
            </svg>
          </div>
          <h1 className="text-5xl font-bold text-white tracking-tight">GitFolio</h1>
        </div>
        <p className="text-gray-400 text-lg mb-10">GitHub 아이디 하나로 포트폴리오 완성</p>

        {/* 검색 폼 */}
        <form onSubmit={handleSubmit} className="mb-4">
          <div className="flex gap-2 bg-[#161b22] border border-[#30363d] rounded-xl p-1.5 focus-within:border-blue-500 transition-colors">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="GitHub 아이디를 입력하세요"
                className="w-full bg-transparent pl-10 pr-4 py-2.5 text-white placeholder-gray-500 focus:outline-none"
                autoFocus
              />
            </div>
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white px-6 py-2.5 rounded-lg font-medium transition-colors text-sm shrink-0"
            >
              {loading ? '분석 중...' : '포트폴리오 생성'}
            </button>
          </div>
        </form>

        <p className="text-gray-600 text-sm mb-12">
          예시: <button onClick={() => onSearch('torvalds')} className="text-gray-500 hover:text-gray-300 transition-colors">torvalds</button>
          {' · '}
          <button onClick={() => onSearch('gaearon')} className="text-gray-500 hover:text-gray-300 transition-colors">gaearon</button>
          {' · '}
          <button onClick={() => onSearch('ehdtlt20404-rgb')} className="text-gray-500 hover:text-gray-300 transition-colors">ehdtlt20404-rgb</button>
        </p>

        {/* 기능 소개 카드 */}
        <div className="grid grid-cols-3 gap-3">
          {FEATURES.map(f => (
            <div key={f.title} className="bg-[#161b22]/80 border border-[#30363d] rounded-xl p-4 text-left">
              <div className="mb-2">{f.icon}</div>
              <div className="text-white text-sm font-semibold mb-0.5">{f.title}</div>
              <div className="text-gray-500 text-xs">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
