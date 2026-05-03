import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import jobs from '../data/jobs';
import JobCard from '../components/JobCard';

export default function HomePage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/jobs', { state: { query } });
  };

  const featuredJobs = jobs.slice(0, 3);

  return (
    <main className="home-page">
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-eyebrow">
          ⚡ 200+ Jobs Available Right Now
        </div>

        <h1 className="hero-title">
          Find Your <span className="gradient-text">Dream Job</span>
          <br />
          Today.
        </h1>

        <p className="hero-subtitle">
          QuickHire connects students and fresh graduates with the best
          companies — in just three clicks.
        </p>

        {/* Search Bar */}
        <div className="search-wrapper">
          <form className="search-bar" onSubmit={handleSearch}>
            <span className="search-icon">🔍</span>
            <input
              id="home-search"
              type="text"
              placeholder='Try "Designer", "Developer", "Analyst"…'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search for a job title"
            />
            <button type="submit" className="search-btn">Search</button>
          </form>
        </div>

        {/* CTA Buttons */}
        <div className="hero-actions">
          <button
            id="browse-all-btn"
            className="btn btn-primary"
            onClick={() => navigate('/jobs')}
          >
            Browse All Jobs 🚀
          </button>
          <button
            className="btn btn-outline"
            onClick={() => navigate('/jobs', { state: { filter: 'Remote' } })}
          >
            Remote Only
          </button>
        </div>

        {/* Stats */}
        <div className="stats-row">
          <div className="stat-item">
            <div className="stat-number">200+</div>
            <div className="stat-label">Open Positions</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">80+</div>
            <div className="stat-label">Top Companies</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">3</div>
            <div className="stat-label">Clicks to Apply</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">100%</div>
            <div className="stat-label">Free for Students</div>
          </div>
        </div>
      </section>

      {/* ── FEATURED JOBS ── */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Featured Opportunities</h2>
          <button
            className="btn btn-ghost"
            onClick={() => navigate('/jobs')}
          >
            View all →
          </button>
        </div>

        <div className="jobs-grid">
          {featuredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>

      <footer>
        <p>© 2025 QuickHire — Built for students, by students. 🎓</p>
      </footer>
    </main>
  );
}
