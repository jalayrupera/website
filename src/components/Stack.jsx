import '../styles/stack.css';

const groups = [
  {
    name: 'Languages',
    icon: 'M7 6 1.5 12 7 18M17 6l5.5 6-5.5 6M14.5 3l-5 18',
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL'],
  },
  {
    name: 'Distributed systems',
    icon: 'M12 2.5 22 8l-10 5.5L2 8zM2 12l10 5.5L22 12M2 16l10 5.5L22 16',
    items: [
      'Message queues',
      'task scheduling',
      'caching',
      'horizontal scaling',
      'async programming',
      'system design',
    ],
  },
  {
    name: 'Infrastructure',
    icon: 'M6.5 18.5a5 5 0 0 1-.6-10 6.5 6.5 0 0 1 12.6 2 4 4 0 0 1 0 8H6.5ZM5.9 8.5q2-.2 3.4 1.2',
    items: ['Kubernetes', 'Docker', 'Azure', 'AWS', 'CI/CD', 'observability'],
  },
  {
    name: 'AI & LLMs',
    icon: 'M10 4Q11 13 19 13Q11 14 10 22Q9 14 1 13Q9 12 10 4ZM19 1v7M15.5 4.5h7',
    items: ['Azure OpenAI', 'LLM orchestration', 'structured extraction', 'prompt engineering'],
  },
];

function StackIcon({ path }) {
  return (
    <svg className="stack-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

export default function Stack() {
  return (
    <section id="stack" className="section">
      <div className="container">
        <h2 className="section-title">Stack</h2>
        <ul className="stack-grid">
          {groups.map(({ name, icon, items }) => (
            <li key={name} className="stack-group">
              <StackIcon path={icon} />
              <div>
                <h3>{name}</h3>
                <p>{items.join(', ')}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="stack-education">
          <StackIcon path="M1 9l11-5 11 5-11 5zM5 11v6q7 5 14 0v-6M22 10v6" />
          <p>
            <strong>B.Tech, Computer Science</strong>
            <span>REVA University, Bangalore</span>
          </p>
          <span>2017–2021</span>
        </div>
      </div>
    </section>
  );
}
