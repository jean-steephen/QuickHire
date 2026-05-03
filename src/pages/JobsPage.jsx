import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import jobs from '../data/jobs';
import JobCard from '../components/JobCard';

const FILTERS = ['All', 'Remote', 'Full-Time'];

export default function JobsPage() {
  const location = useLocation();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  // Pre-fill state from navigation (e.g., from Home search or filter)
  useEffect(() => {
    if (location.state?.query) setQuery(location.state.query);
    if (location.state?.filter) setActiveFilter(location.state.filter);
  }, [location.state]);

  const filtered = jobs.filter((job) => {
    const matchesQuery =
      query === '' ||
      job.title.toLowerCase().includes(query.toLowerCase()) ||
      job.company.toLowerCase().includes(query.toLowerCase()) ||
      job.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));

    const matchesFilter =
      activeFilter === 'All' || job.type === activeFilter;

    return matchesQuery && matchesFilter;
  });

  return (
    <main className="jobs-page">
      {/* Header */}
      <header className="page-header">
        <h1 className="page-title">Browse All Jobs</h1>
        <p className="page-subtitle">
          Discover opportunities that match your skills and lifestyle.
        </p>
      </header>

      {/* Filter Bar */}
      <div className="filter-bar" role="search">
        <div className="search-inline">
          <span style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>🔍</span>
          <input
            id="jobs-search"
            type="text"
            placeholder="Search by title, company, or skill…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search jobs"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              style={{
                background: 'none',
                color: 'var(--text-muted)',
                fontSize: '0.85rem',
                padding: 0,
              }}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        <div className="filter-group" role="group" aria-label="Filter by type">
          {FILTERS.map((f) => (
            <button
              key={f}
              id={`filter-${f.toLowerCase().replace('-', '')}`}
              className={`btn btn-ghost ${activeFilter === f ? 'active' : ''}`}
              onClick={() => setActiveFilter(f)}
              aria-pressed={activeFilter === f}
            >
              {f === 'All' ? '🗂 All' : f === 'Remote' ? '🌍 Remote' : '🏢 Full-Time'}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="results-info">
        Showing <strong>{filtered.length}</strong> {filtered.length === 1 ? 'result' : 'results'}
        {activeFilter !== 'All' && ` · ${activeFilter}`}
        {query && ` for "${query}"`}
      </p>

      {/* Job Grid */}
      {filtered.length > 0 ? (
        <div className="jobs-grid">
          {filtered.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔎</div>
          <h3>No jobs found</h3>
          <p>
            Try a different keyword or remove the active filter.
          </p>
          <button
            className="btn btn-outline"
            style={{ marginTop: '1.5rem' }}
            onClick={() => { setQuery(''); setActiveFilter('All'); }}
          >
            Clear filters
          </button>
        </div>
      )}

      <footer style={{ marginTop: '4rem' }}>
        <p>© 2025 QuickHire — Built for students, by students. 🎓</p>
      </footer>
    </main>
  );
}
