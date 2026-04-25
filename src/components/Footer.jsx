import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-light)' }}>
      <div className="container-app py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-black text-xs"
                style={{ background: 'linear-gradient(135deg, #FF9900, #FF6600)', fontFamily: 'JetBrains Mono, monospace' }}>
                G2
              </div>
              <span className="font-semibold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text-primary)' }}>
                G2-AWS-P5
              </span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Groupe de développeurs passionnés par le Cloud AWS, le DevOps et le développement Full-Stack.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-sm mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text-primary)' }}>
              Navigation
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { to: '/', label: 'Accueil' },
                { to: '/projets', label: 'Projets' },
                { to: '/equipe', label: 'Notre équipe' },
                { to: '/projets/ajouter', label: 'Ajouter un projet' },
              ].map(link => (
                <Link key={link.to} to={link.to}
                  className="text-sm transition-colors hover:text-[var(--accent)]"
                  style={{ color: 'var(--text-secondary)', fontFamily: 'DM Sans, sans-serif' }}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Stack */}
          <div>
            <h4 className="font-semibold text-sm mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text-primary)' }}>
              Stack technique
            </h4>
            <div className="flex flex-wrap gap-2">
              {['React', 'Node.js', 'MongoDB', 'AWS', 'Docker', 'Kubernetes'].map(tech => (
                <span key={tech} className="tag text-xs">{tech}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2"
          style={{ borderTop: '1px solid var(--border-light)' }}>
          <p className="text-xs" style={{ color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace' }}>
            © 2026 G2-AWS-P5 · Dakar, Sénégal
          </p>
          <p className="text-xs" style={{ color: 'var(--text-secondary)', fontFamily: 'JetBrains Mono, monospace' }}>
            Built with <span style={{ color: 'var(--accent)' }}>React</span> + <span style={{ color: 'var(--accent)' }}>Express</span> + <span style={{ color: 'var(--accent)' }}>MongoDB</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
