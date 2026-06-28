import { Star, GitFork, ExternalLink } from 'lucide-react'

const LANG_COLORS = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5',
  Java: '#b07219', 'C++': '#f34b7d', Go: '#00ADD8', Rust: '#dea584',
  Vue: '#41b883', CSS: '#563d7c', HTML: '#e34c26', PHP: '#4F5D95',
  Ruby: '#701516', Swift: '#ffac45', Kotlin: '#A97BFF', Dart: '#00B4AB',
}

const TOPIC_COLORS = {
  nextjs: '#000000', react: '#61dafb', typescript: '#3178c6',
  javascript: '#f1e05a', tailwindcss: '#06b6d4', 'vue': '#41b883',
  python: '#3572A5', java: '#b07219', spring: '#6db33f',
  docker: '#2496ed', kubernetes: '#326ce5', aws: '#ff9900',
  leaflet: '#199900', 'public-data': '#8b5cf6', nodejs: '#339933',
}

export default function RepoCard({ repo }) {
  const updatedAt = new Date(repo.updated_at).toLocaleDateString('ko-KR', { year: 'numeric', month: 'short' })
  const topics = repo.topics || []

  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
      className="block bg-[#161b22] border border-[#30363d] rounded-xl p-5 hover:border-blue-500 transition-all hover:shadow-lg hover:shadow-blue-900/20 group"
      style={{ display: 'flex', flexDirection: 'column' }}
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-blue-400 font-semibold group-hover:underline truncate pr-2">{repo.name}</h3>
        <ExternalLink size={14} className="text-gray-500 shrink-0 mt-1" />
      </div>

      {repo.description && (
        <p className="text-gray-400 text-sm mb-3 line-clamp-2">{repo.description}</p>
      )}

      {/* Topics 뱃지 */}
      {topics.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 10 }}>
          {topics.slice(0, 6).map(t => (
            <span key={t} style={{
              fontSize: 10, fontWeight: 600, padding: '2px 7px', borderRadius: 20,
              background: TOPIC_COLORS[t] ? `${TOPIC_COLORS[t]}22` : 'rgba(255,255,255,0.07)',
              color: TOPIC_COLORS[t] || '#94a3b8',
              border: `1px solid ${TOPIC_COLORS[t] ? `${TOPIC_COLORS[t]}44` : 'rgba(255,255,255,0.1)'}`,
            }}>
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-4 text-xs text-gray-500 mt-auto">
        {repo.language && (
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: LANG_COLORS[repo.language] || '#888' }} />
            {repo.language}
          </span>
        )}
        <span className="flex items-center gap-1"><Star size={12} />{repo.stargazers_count}</span>
        <span className="flex items-center gap-1"><GitFork size={12} />{repo.forks_count}</span>
        <span className="ml-auto">{updatedAt}</span>
      </div>
    </a>
  )
}
