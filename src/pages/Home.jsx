import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProjects, getMembers, sendContact } from '../api';
import ProjectCard from '../components/ProjectCard';
import { useToast } from '../context/ToastContext';

const SKILLS = [
  { category: 'Frontend', items: ['React', 'Vue.js', 'Angular', 'TypeScript', 'Tailwind CSS'] },
  { category: 'Backend', items: ['Node.js', 'Express.js', 'Spring Boot', 'Laravel', 'Python'] },
  { category: 'Mobile', items: ['Flutter', 'React Native', 'Dart'] },
  { category: 'Cloud & DevOps', items: ['AWS EC2', 'AWS S3', 'AWS Lambda', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform'] },
  { category: 'Bases de données', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis', 'DynamoDB'] },
  { category: 'Outils', items: ['Git', 'GitHub Actions', 'Nginx', 'Linux', 'Postman', 'Swagger'] },
];

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [members, setMembers] = useState([]);
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    getProjects().then(r => setProjects(r.data?.slice(0, 3) || [])).catch(() => {});
    getMembers().then(r => setMembers(r.data?.slice(0, 3) || [])).catch(() => {});
  }, []);

  const handleContact = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await sendContact(contactForm);
      addToast('Message envoyé avec succès !', 'success');
      setContactForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      addToast('Erreur lors de l\'envoi. Réessayez.', 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      {/* ─── HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center grid-bg overflow-hidden">
        {/* Glow blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(255,153,0,0.08) 0%, transparent 70%)', filter: 'blur(40px)' }} />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)', filter: 'blur(40px)' }} />

        <div className="container-app relative z-10 py-32">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 animate-fade-up"
              style={{ background: 'var(--accent-muted)', border: '1px solid var(--border)' }}>
              <span className="w-2 h-2 rounded-full bg-green-400 pulse-glow" />
              <span className="text-xs font-medium" style={{ color: 'var(--accent)', fontFamily: 'JetBrains Mono, monospace' }}>
                G2-AWS-P5 · Promotion 2026
              </span>
            </div>

            {/* Titre */}
            <h1 className="font-bold leading-tight mb-6 animate-fade-up stagger-1"
              style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
              Groupe Cloud{' '}
              <span className="glow-text" style={{ color: 'var(--accent)' }}>&</span>{' '}
              DevOps<br />
              <span style={{ color: 'var(--text-secondary)', fontSize: '75%' }}>Powered by AWS</span>
            </h1>

            <p className="text-lg mb-8 max-w-2xl animate-fade-up stagger-2" style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
              Cinq développeurs passionnés, une vision commune : concevoir, déployer et scaler des applications modernes sur le Cloud AWS. De la ligne de code à l'infrastructure, nous couvrons tout le cycle de vie des applications.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-6 mb-10 animate-fade-up stagger-3">
              {[
                { label: 'Projets réalisés', value: '5+' },
                { label: 'Services AWS', value: '12+' },
                { label: 'Membres actifs', value: '5' },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--accent)' }}>
                    {stat.value}
                  </div>
                  <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex gap-4 flex-wrap animate-fade-up stagger-4">
              <Link to="/projets" className="btn-primary">Voir nos projets →</Link>
              <Link to="/equipe" className="btn-outline">Notre équipe</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── COMPÉTENCES ──────────────────────────────────── */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container-app">
          <p className="text-xs mb-2" style={{ color: 'var(--accent)', fontFamily: 'JetBrains Mono, monospace' }}>// notre stack</p>
          <h2 className="section-title">Compétences techniques</h2>
          <p className="section-subtitle">Technologies maîtrisées par l'équipe G2-AWS-P5</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKILLS.map((skill, i) => (
              <div key={skill.category} className="card animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <h3 className="font-semibold text-sm mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--accent)' }}>
                  {skill.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map(item => <span key={item} className="tag">{item}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROJETS RÉCENTS ──────────────────────────────── */}
      <section className="section">
        <div className="container-app">
          <p className="text-xs mb-2" style={{ color: 'var(--accent)', fontFamily: 'JetBrains Mono, monospace' }}>// derniers projets</p>
          <h2 className="section-title">Projets récents</h2>
          <p className="section-subtitle">Aperçu de nos dernières réalisations</p>

          {projects.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {projects.map(p => <ProjectCard key={p._id} project={p} />)}
            </div>
          ) : (
            <div className="text-center py-16 card">
              <p className="text-4xl mb-4">📂</p>
              <p style={{ color: 'var(--text-secondary)' }}>Aucun projet pour le moment</p>
              <Link to="/projets/ajouter" className="btn-primary inline-block mt-4">Ajouter le premier projet</Link>
            </div>
          )}

          {projects.length > 0 && (
            <div className="text-center">
              <Link to="/projets" className="btn-outline">Voir tous les projets →</Link>
            </div>
          )}
        </div>
      </section>

      {/* ─── ÉQUIPE (aperçu) ──────────────────────────────── */}
      {members.length > 0 && (
        <section className="section" style={{ background: 'var(--bg-secondary)' }}>
          <div className="container-app">
            <p className="text-xs mb-2" style={{ color: 'var(--accent)', fontFamily: 'JetBrains Mono, monospace' }}>// notre équipe</p>
            <h2 className="section-title">L'équipe</h2>
            <p className="section-subtitle">Les développeurs derrière G2-AWS-P5</p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
              {members.map(member => (
                <div key={member._id} className="card flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center text-xl font-bold"
                    style={{ background: 'var(--accent)', color: '#000', fontFamily: 'Space Grotesk, sans-serif' }}>
                    {member.name[0]}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-sm truncate" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text-primary)' }}>
                      {member.name}
                    </h3>
                    <p className="text-xs mb-2" style={{ color: 'var(--accent)', fontFamily: 'JetBrains Mono, monospace' }}>{member.role}</p>
                    <div className="flex flex-wrap gap-1">
                      {member.skills?.slice(0, 3).map(s => <span key={s} className="tag" style={{ fontSize: '0.65rem' }}>{s}</span>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Link to="/equipe" className="btn-outline">Voir toute l'équipe →</Link>
            </div>
          </div>
        </section>
      )}

      {/* ─── CONTACT ──────────────────────────────────────── */}
      <section id="contact" className="section">
        <div className="container-app">
          <div className="max-w-2xl mx-auto">
            <p className="text-xs mb-2" style={{ color: 'var(--accent)', fontFamily: 'JetBrains Mono, monospace' }}>// nous contacter</p>
            <h2 className="section-title">Contact</h2>
            <p className="section-subtitle">Une question, un projet, une opportunité ? Écrivez-nous.</p>

            <form onSubmit={handleContact} className="card space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Nom *</label>
                  <input className="input-field" placeholder="Votre nom" required
                    value={contactForm.name} onChange={e => setContactForm(f => ({ ...f, name: e.target.value }))} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Email *</label>
                  <input className="input-field" type="email" placeholder="votre@email.com" required
                    value={contactForm.email} onChange={e => setContactForm(f => ({ ...f, email: e.target.value }))} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Sujet *</label>
                <input className="input-field" placeholder="Collaboration, stage, question..." required
                  value={contactForm.subject} onChange={e => setContactForm(f => ({ ...f, subject: e.target.value }))} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Message *</label>
                <textarea className="input-field resize-none" rows={5} placeholder="Votre message..." required
                  value={contactForm.message} onChange={e => setContactForm(f => ({ ...f, message: e.target.value }))} />
              </div>
              <button type="submit" className="btn-primary w-full" disabled={sending}>
                {sending ? '⏳ Envoi en cours...' : '✈️ Envoyer le message'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
