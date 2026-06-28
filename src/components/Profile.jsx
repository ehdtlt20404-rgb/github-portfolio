import { MapPin, Link2, Users, BookOpen, ExternalLink } from 'lucide-react'

export default function Profile({ user, totalStars, totalForks }) {
  return (
    <div className="flex flex-col items-center text-center gap-5">
      {/* 아바타 */}
      <div className="relative">
        <img
          src={user.avatar_url}
          alt={user.login}
          className="w-32 h-32 rounded-full border-4 border-[#30363d] shadow-xl shadow-black/40"
        />
        <a
          href={user.html_url}
          target="_blank"
          rel="noreferrer"
          className="absolute -bottom-1 -right-1 bg-[#238636] rounded-full p-1.5 hover:bg-[#2ea043] transition-colors"
        >
          <ExternalLink size={14} className="text-white" />
        </a>
      </div>

      {/* 이름 */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-1">{user.name || user.login}</h1>
        <p className="text-gray-400">@{user.login}</p>
      </div>

      {/* bio */}
      {user.bio && (
        <p className="text-gray-300 max-w-md leading-relaxed">{user.bio}</p>
      )}

      {/* 메타 정보 */}
      <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
        {user.location && (
          <span className="flex items-center gap-1.5"><MapPin size={14} className="text-blue-400" />{user.location}</span>
        )}
        {user.blog && (
          <a href={user.blog} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-blue-400 hover:text-blue-300 transition-colors">
            <Link2 size={14} />{user.blog.replace(/^https?:\/\//, '')}
          </a>
        )}
        <span className="flex items-center gap-1.5">
          <Users size={14} className="text-purple-400" />
          {user.followers} followers · {user.following} following
        </span>
        <span className="flex items-center gap-1.5">
          <BookOpen size={14} className="text-green-400" />
          {user.public_repos} repos
        </span>
      </div>

      {/* 통계 카드 */}
      <div className="flex gap-4 mt-2">
        {[
          { label: '총 스타', value: totalStars, icon: '⭐', color: 'from-yellow-500/20 to-yellow-600/10 border-yellow-500/30' },
          { label: '총 포크', value: totalForks, icon: '🍴', color: 'from-blue-500/20 to-blue-600/10 border-blue-500/30' },
          { label: '공개 레포', value: user.public_repos, icon: '📦', color: 'from-green-500/20 to-green-600/10 border-green-500/30' },
        ].map(({ label, value, icon, color }) => (
          <div key={label} className={`bg-gradient-to-b ${color} border rounded-xl px-5 py-3 text-center min-w-[90px]`}>
            <div className="text-lg mb-0.5">{icon}</div>
            <div className="text-2xl font-bold text-white">{value}</div>
            <div className="text-xs text-gray-400 mt-0.5">{label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
