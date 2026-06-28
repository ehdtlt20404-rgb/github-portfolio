import { MapPin, Link2, Users, BookOpen, ExternalLink } from 'lucide-react'

export default function Profile({ user, totalStars, totalForks }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 20 }}>
      {/* 아바타 */}
      <div style={{ position: 'relative' }}>
        <div style={{ padding: 3, background: 'linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899)', borderRadius: '50%' }}>
          <img
            src={user.avatar_url}
            alt={user.login}
            style={{ width: 100, height: 100, borderRadius: '50%', border: '3px solid #0d1117', display: 'block' }}
          />
        </div>
        <a
          href={user.html_url}
          target="_blank"
          rel="noreferrer"
          style={{
            position: 'absolute', bottom: 2, right: 2,
            background: '#238636', borderRadius: '50%', padding: 5,
            display: 'flex', border: '2px solid #0d1117',
          }}
        >
          <ExternalLink size={11} color="white" />
        </a>
      </div>

      {/* 이름 */}
      <div>
        <h1 style={{ fontSize: 28, fontWeight: 900, color: 'white', letterSpacing: '-0.5px', marginBottom: 4 }}>
          {user.name || user.login}
        </h1>
        <span style={{ fontSize: 13, color: '#475569', background: 'rgba(255,255,255,0.05)', borderRadius: 20, padding: '3px 12px', border: '1px solid rgba(255,255,255,0.07)' }}>
          @{user.login}
        </span>
      </div>

      {user.bio && (
        <p style={{ color: '#94a3b8', fontSize: 14, maxWidth: 380, lineHeight: 1.65 }}>{user.bio}</p>
      )}

      {/* 메타 정보 */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, fontSize: 12, color: '#64748b' }}>
        {user.location && (
          <span style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(255,255,255,0.04)', borderRadius: 20, padding: '4px 10px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <MapPin size={12} color="#60a5fa" />{user.location}
          </span>
        )}
        {user.blog && (
          <a href={user.blog} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#60a5fa', textDecoration: 'none', background: 'rgba(59,130,246,0.08)', borderRadius: 20, padding: '4px 10px', border: '1px solid rgba(59,130,246,0.15)' }}>
            <Link2 size={12} />{user.blog.replace(/^https?:\/\//, '')}
          </a>
        )}
        <span style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(255,255,255,0.04)', borderRadius: 20, padding: '4px 10px', border: '1px solid rgba(255,255,255,0.06)' }}>
          <Users size={12} color="#c084fc" />{user.followers} followers
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(255,255,255,0.04)', borderRadius: 20, padding: '4px 10px', border: '1px solid rgba(255,255,255,0.06)' }}>
          <BookOpen size={12} color="#4ade80" />{user.public_repos} repos
        </span>
      </div>

      {/* 통계 카드 */}
      <div style={{ display: 'flex', gap: 10 }}>
        {[
          { label: '총 스타', value: totalStars, icon: '⭐', grad: 'linear-gradient(135deg, rgba(234,179,8,0.15), rgba(234,179,8,0.05))', border: 'rgba(234,179,8,0.2)', color: '#fbbf24' },
          { label: '총 포크', value: totalForks, icon: '🍴', grad: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(59,130,246,0.05))', border: 'rgba(59,130,246,0.2)', color: '#60a5fa' },
          { label: '공개 레포', value: user.public_repos, icon: '📦', grad: 'linear-gradient(135deg, rgba(34,197,94,0.15), rgba(34,197,94,0.05))', border: 'rgba(34,197,94,0.2)', color: '#4ade80' },
        ].map(({ label, value, icon, grad, border, color }) => (
          <div key={label} style={{ background: grad, border: `1px solid ${border}`, borderRadius: 16, padding: '14px 20px', textAlign: 'center', minWidth: 90 }}>
            <div style={{ fontSize: 20, marginBottom: 4 }}>{icon}</div>
            <div style={{ fontSize: 24, fontWeight: 900, color, letterSpacing: '-0.5px' }}>{value}</div>
            <div style={{ fontSize: 11, color: '#64748b', marginTop: 2, fontWeight: 600 }}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
