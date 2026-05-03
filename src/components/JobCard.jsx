import { useNavigate } from 'react-router-dom';

export default function JobCard({ job }) {
  const navigate = useNavigate();

  return (
    <article
      className="job-card"
      style={{ '--card-color': job.color }}
      onClick={() => navigate(`/jobs/${job.id}`)}
      role="button"
      aria-label={`View ${job.title} at ${job.company}`}
    >
      <div className="card-top">
        <div
          className="company-logo"
          style={{ background: job.color }}
          aria-hidden="true"
        >
          {job.logo}
        </div>
        <span className={`type-badge ${job.type}`}>{job.type}</span>
      </div>

      <div className="card-body">
        <p className="card-company">{job.company}</p>
        <h3 className="card-title">{job.title}</h3>
        <p className="card-location">
          <span>📍</span> {job.location}
        </p>
      </div>

      <div className="card-tags">
        {job.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>

      <div className="card-footer">
        <span className="card-salary">{job.salary}</span>
        <span className="card-posted">{job.posted}</span>
      </div>
    </article>
  );
}
