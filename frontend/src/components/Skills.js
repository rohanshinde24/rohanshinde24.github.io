const categories = [
  {
    name: 'Languages',
    tools: ['Java', 'Go', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'C++'],
  },
  {
    name: 'Frameworks and APIs',
    tools: ['Spring Boot', 'FastAPI', 'React', 'Next.js', 'REST', 'gRPC'],
  },
  {
    name: 'Data and messaging',
    tools: [
      'PostgreSQL',
      'DynamoDB',
      'Redis',
      'Kafka',
      'SQS',
      'S3',
      'etcd',
      'Elasticsearch',
    ],
  },
  {
    name: 'Cloud and infrastructure',
    tools: [
      'AWS',
      'Lambda',
      'API Gateway',
      'CDK',
      'Docker',
      'Kubernetes',
      'Terraform',
    ],
  },
  {
    name: 'Testing and observability',
    tools: [
      'JUnit',
      'Mockito',
      'pytest',
      'Testcontainers',
      'GitHub Actions',
      'OpenTelemetry',
    ],
  },
  {
    name: 'AI integration',
    tools: [
      'MCP',
      'Tool calling',
      'LangGraph',
      'Retrieval',
      'Model evaluation',
    ],
  },
];

export default function Skills() {
  return (
    <div className="page-width section-space skills-layout">
      <div className="section-heading">
        <p className="eyebrow">Technical toolkit</p>
        <h2 id="skills-heading">Skills</h2>
        <p className="skills-intro">
          Languages and tools I’ve used in my work and projects.
        </p>
      </div>
      <div className="skills-list">
        {categories.map(({ name, tools }) => (
          <article key={name}>
            <h3>{name}</h3>
            <p>{tools.join(', ')}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
