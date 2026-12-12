import '../styles/experience.css';

const jobs = [
  {
    company: 'Mantys',
    role: 'Software Development Engineer · Founding team',
    dates: 'Apr 2025 – Present',
    summary: 'Mantys automates insurance eligibility checks for hospitals and clinics across the UAE.',
    bullets: [
      'Rebuilt the eligibility pipeline by partitioning Celery queues, caching results in Redis and tuning worker concurrency.',
      'Build and operate Azure OpenAI workflows that turn unstructured HTML into JSON for real-time verification with 95%+ accuracy.',
      'Cut manual patient data lookups by 80% with Python and Playwright pipelines that retrieve records from hospital and insurer portals.',
      'Reduced user-reported issues by 90% in the Chrome extension I maintain for hospital staff. It checks Emirates, Member and DHA IDs, fills forms and uploads documents.',
      'Work with the CTO on backend architecture, reliability and observability.',
    ],
    stack: [
      'Python',
      'FastAPI',
      'Celery',
      'Redis',
      'RabbitMQ',
      'Kubernetes',
      'Azure OpenAI',
      'Playwright',
      'TypeScript',
      'Chrome Manifest V3',
    ],
  },
  {
    company: 'Vigilare Technologies',
    role: 'Founder & Lead Backend Engineer',
    dates: 'Jan 2024 – Feb 2025',
    summary:
      'At Vigilare, I worked on Drishti, an autonomous drone system for mapping and inspection without GPS.',
    bullets: [
      'Designed FastAPI services and REST APIs for real-time telemetry and mission control between the drone and its ground station.',
      'Built ROS 2 packages for sensor fusion and visual-inertial odometry, with MQTT for telemetry.',
      'Containerized the stack with Docker and deployed it on K3s so we could release components independently on edge hardware.',
    ],
    stack: ['Python', 'FastAPI', 'ROS 2', 'MQTT', 'Docker', 'K3s'],
  },
  {
    company: 'Zu Technologies',
    role: 'Backend Developer',
    dates: 'May 2022 – Sep 2023',
    summary: 'Zu Technologies built engagement and gamification platforms for businesses.',
    bullets: [
      'Led backend development for Stock Wars, a real-time virtual trading platform. Redis caching and message queues kept latency stable for 10,000+ concurrent users.',
      'Built REST APIs and microservices with FastAPI and MongoDB for time-sensitive trades.',
      'Integrated Celery, Redis and RabbitMQ to schedule background tasks.',
      'Made releases 40% faster and more reliable by deploying services with Docker and Kubernetes.',
    ],
    stack: ['Python', 'FastAPI', 'MongoDB', 'Celery', 'Redis', 'RabbitMQ', 'Docker', 'Kubernetes'],
  },
  {
    company: 'Mindtree Limited',
    role: 'Software Developer',
    dates: 'Jul 2021 – Feb 2022',
    summary: 'Mindtree provided technology consulting and services worldwide.',
    bullets: ['Built Python APIs and designed database schemas for internal enterprise applications.'],
    stack: ['Python', 'SQL'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        {jobs.map((job, index) => (
          <details className="job" key={job.company} open={index === 0}>
            <summary className="job-heading">
              <span className="job-dates">{job.dates}</span>
              <span>
                <span className="job-company">{job.company}</span>
                <span className="job-role">{job.role}</span>
              </span>
              <span className="job-toggle" aria-hidden="true" />
            </summary>
            <div className="job-body">
              <p>{job.summary}</p>
              <ul className="job-highlights">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <ul className="job-tools" aria-label="Technologies">
                {job.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
