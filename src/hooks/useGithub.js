import { useState } from 'react'

const BASE = 'https://api.github.com'

async function fetchAll(url) {
  const results = []
  let page = 1
  while (true) {
    const res = await fetch(`${url}?per_page=100&page=${page}`)
    if (!res.ok) throw new Error(res.statusText)
    const data = await res.json()
    results.push(...data)
    if (data.length < 100) break
    page++
  }
  return results
}

export function useGithub() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function load(username) {
    setLoading(true)
    setError(null)
    setData(null)
    try {
      const [user, repos] = await Promise.all([
        fetch(`${BASE}/users/${username}`).then(r => {
          if (!r.ok) throw new Error('사용자를 찾을 수 없어요')
          return r.json()
        }),
        fetchAll(`${BASE}/users/${username}/repos`),
      ])

      const nonForkRepos = repos.filter(r => !r.fork)

      // 레포별 언어 바이트 + topics 병렬 조회
      const [langResults, topicsResults] = await Promise.all([
        Promise.all(
          nonForkRepos.map(r =>
            fetch(`${BASE}/repos/${username}/${r.name}/languages`)
              .then(res => res.ok ? res.json() : {})
              .catch(() => ({}))
          )
        ),
        Promise.all(
          nonForkRepos.map(r =>
            fetch(`${BASE}/repos/${username}/${r.name}/topics`, {
              headers: { Accept: 'application/vnd.github.mercy-preview+json' }
            })
              .then(res => res.ok ? res.json() : { names: [] })
              .then(d => d.names || [])
              .catch(() => [])
          )
        ),
      ])

      // topics를 레포에 주입
      nonForkRepos.forEach((r, i) => { r.topics = topicsResults[i] })

      // 전체 바이트 합산
      const langBytes = {}
      langResults.forEach(langObj => {
        Object.entries(langObj).forEach(([lang, bytes]) => {
          langBytes[lang] = (langBytes[lang] || 0) + bytes
        })
      })

      // 마크업/스타일 언어 제외 (실질적 로직 언어 위주로)
      const EXCLUDE = new Set(['HTML', 'CSS', 'SCSS', 'Shell', 'Makefile', 'Dockerfile'])
      const filtered = Object.entries(langBytes).filter(([lang]) => !EXCLUDE.has(lang))

      // 필터 후 아무것도 없으면 전체 사용
      const source = filtered.length > 0 ? filtered : Object.entries(langBytes)
      const total = source.reduce((s, [, b]) => s + b, 0)
      const languages = source
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8)
        .map(([name, bytes]) => ({ name, count: bytes, pct: Math.round((bytes / total) * 100) }))

      // 주요 프로젝트
      const topRepos = nonForkRepos
        .sort((a, b) => {
          const score = r => r.stargazers_count * 3 + (r.watchers_count || 0)
          return score(b) - score(a) || new Date(b.updated_at) - new Date(a.updated_at)
        })
        .slice(0, 6)

      const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0)
      const totalForks = repos.reduce((s, r) => s + r.forks_count, 0)

      setData({ user, repos, topRepos, languages, totalStars, totalForks })
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return { data, loading, error, load }
}
