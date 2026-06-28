import { Star, GitFork, ExternalLink } from 'lucide-react'

const LANG_COLORS = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5',
  Java: '#b07219', 'C++': '#f34b7d', Go: '#00ADD8', Rust: '#dea584',
  Vue: '#41b883', CSS: '#563d7c', HTML: '#e34c26', PHP: '#4F5D95',
  Ruby: '#701516', Swift: '#ffac45', Kotlin: '#A97BFF', Dart: '#00B4AB',
}

export default function RepoCard({ repo }) {
  const updatedAt = new Date(repo.updated_at).toLocaleDateString('ko-KR', { year: 'numeric', month: 'short' })

  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
      className="block bg-[#161b22] border border-[#30363d] rounded-xl p-5 hover:border-blue-500 transition-all hover:shadow-lg hover:shadow-blue-900/20 group"
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-blue-400 font-semibold group-hover:underline truncate pr-2">{repo.name}</h3>
        <ExternalLink size={14} className="text-gray-500 shrink-0 mt-1" />
      </div>

      {repo.description && (
        <p className="text-gray-400 text-sm mb-3 line-clamp-2">{repo.description}</p>
      )}

      <div className="flex items-center gap-4 text-xs text-gray-500 mt-auto">
        {repo.language && (
          <span className="flex items-center gap-1">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: LANG_COLORS[repo.language] || '#888' }}
            />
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
