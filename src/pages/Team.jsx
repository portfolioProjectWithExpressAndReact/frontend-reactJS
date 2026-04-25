import { useEffect, useState } from 'react';
import { getMembers } from '../api';

export default function Team() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMembers().then(r => setMembers(r.data || [])).finally(() => setLoading(false));
  }, []);

  return (
    <div className="pt-24">
      <div className="container-app py-16">
        <p className="text-xs mb-2" style={{ color: 'var(--accent)', fontFamily: 'JetBrains Mono, monospace' }}>// notre équipe</p>
        <h1 className="section-title mb-2">L'équipe G2-AWS-P5</h1>
        <p className="section-subtitle">
          Cinq développeurs réunis autour de la passion du Cloud AWS et du développement Full-Stack
        </p>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="card h-56 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((member, i) => (
              <div key={member._id} className="card animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                {/* Avatar */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl flex-shrink-0 flex items-center justify-center text-2xl font-bold"
                    style={{ background: 'linear-gradient(135deg, var(--accent), #FF6600)', color: '#000', fontFamily: 'Space Grotesk, sans-serif' }}>
                    {member.avatar ? (
                      <img src={member.avatar} alt={member.name} className="w-full h-full object-cover rounded-2xl" />
                    ) : (
                      member.name[0]
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-base" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text-primary)' }}>
                      {member.name}
                    </h3>
                    <p className="text-xs" style={{ color: 'var(--accent)', fontFamily: 'JetBrains Mono, monospace' }}>
                      {member.role}
                    </p>
                    {member.specialty && (
                      <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{member.specialty}</p>
                    )}
                  </div>
                </div>

                {/* Bio */}
                {member.bio && (
                  <p className="text-sm mb-4 line-clamp-3" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    {member.bio}
                  </p>
                )}

                {/* Skills */}
                {member.skills?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {member.skills.slice(0, 5).map(s => <span key={s} className="tag">{s}</span>)}
                  </div>
                )}

                {/* Liens */}
                <div className="flex gap-3 pt-3" style={{ borderTop: '1px solid var(--border-light)' }}>
                  {member.github && (
                    <a href={member.github} target="_blank" rel="noreferrer"
                      className="text-xs transition-colors hover:text-[var(--accent)]"
                      style={{ color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace' }}>
                      GitHub →
                    </a>
                  )}
                  {member.linkedin && (
                    <a href={member.linkedin} target="_blank" rel="noreferrer"
                      className="text-xs transition-colors hover:text-[var(--accent)]"
                      style={{ color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace' }}>
                      LinkedIn →
                    </a>
                  )}
                  {member.email && (
                    <a href={`mailto:${member.email}`}
                      className="text-xs transition-colors hover:text-[var(--accent)]"
                      style={{ color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace' }}>
                      Email →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
