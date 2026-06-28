import { useState } from 'react'
import SearchBar from './components/SearchBar'
import Portfolio from './components/Portfolio'
import { useGithub } from './hooks/useGithub'

export default function App() {
  const { data, loading, error, load } = useGithub()
  const [searched, setSearched] = useState(false)

  function handleSearch(username) {
    setSearched(true)
    load(username)
  }

  if (!searched || (!data && !loading && !error)) {
    return (
      <div>
        {error && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-red-900 border border-red-700 text-red-200 px-4 py-2 rounded-lg text-sm z-50">
            {error}
          </div>
        )}
        <SearchBar onSearch={handleSearch} loading={loading} />
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-gray-400">GitHub 데이터 분석 중...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-red-400">{error}</p>
        <button
          onClick={() => setSearched(false)}
          className="text-blue-400 hover:underline"
        >
          다시 검색
        </button>
      </div>
    )
  }

  return <Portfolio data={data} onBack={() => setSearched(false)} />
}
