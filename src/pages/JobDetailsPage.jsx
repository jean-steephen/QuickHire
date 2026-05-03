import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import jobs from '../data/jobs';

export default function JobDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [applied, setApplied] = useState(false);
  const [loading, setLoading] = useState(false);

  const job = jobs.find((j) => j.id === parseInt(id));

  if (!job) {
    return (
      <div className="details-page" style={{ textAlign: 'center', paddingTop: '6rem' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>😕</div>
        <h2 style={{ marginBottom: '0.5rem' }}>Job Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          This position may have been filled or removed.
        </p>
        <button className="btn btn-primary" onClick={() => navigate('/jobs')}>
          ← Back to Jobs
        </button>
      </div>
    );
  }

  const handleApply = () => {
    if (applied) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setApplied(true);
      // Auto-hide toast after 4 seconds
      setTimeout(() => setApplied(false), 4000);
    }, 1200);
  };

  return (
    <main className="details-page">
      {/* Back */}
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back to results
      </button>

      <article className="details-card">
        {/* Header */}
        <div
          className="details-header"
          style={{ background: `linear-gradient(135deg, ${job.color}18, transparent)` }}
        >
          <div
            className="company-logo"
            style={{ background: job.color, width: 60, height: 60, fontSize: '1rem', borderRadius: 14 }}
          >
            {job.logo}
          </div>
          <div className="details-info">
            <p className="details-company">{job.company}</p>
            <h1 className="details-title">{job.title}</h1>
            <div className="details-meta">
              <span>📍 {job.location}</span>
              <span className={`type-badge ${job.type}`}>{job.type}</span>
              <span>🕐 {job.posted}</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="details-body">
          <div className="details-salary">{job.salary}</div>

          <div className="details-tags">
            {job.tags.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>

          <div className="details-section">
            <h3>About the Role</h3>
            <p>{job.description}</p>
          </div>

          <div className="details-section">
            <h3>Responsibilities</h3>
            <ul>
              {job.responsibilities.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>

          <div className="details-section">
            <h3>Requirements</h3>
            <ul>
              {job.requirements.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Apply Area */}
        <div className="apply-area">
          <p className="apply-note">
            🔒 Your data is secure. QuickHire never shares your info without consent.
          </p>
          <button
            id="apply-now-btn"
            className="btn btn-primary"
            onClick={handleApply}
            disabled={loading || applied}
            style={{
              minWidth: 160,
              opacity: applied ? 0.7 : 1,
              background: applied
                ? 'linear-gradient(135deg, #00c896, #00a87a)'
                : undefined,
            }}
          >
            {loading ? '⏳ Submitting…' : applied ? '✅ Applied!' : 'Apply Now →'}
          </button>
        </div>
      </article>

      {/* Success Toast */}
      {applied && (
        <div className="success-toast" role="alert" aria-live="polite">
          <div className="toast-icon">🎉</div>
          <div>
            <div className="toast-text">Application Sent! 🎊</div>
            <div className="toast-sub">
              {job.company} will review your profile soon. Good luck!
            </div>
          </div>
        </div>
      )}

      <footer style={{ marginTop: '3rem' }}>
        <p>© 2025 QuickHire — Built for students, by students. 🎓</p>
      </footer>
    </main>
  );
}
