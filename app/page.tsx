import { client } from '../lib/contentful';
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import { Document } from '@contentful/rich-text-types';

interface HelloWorldEntry {
  internalName: string;
  projectName: string;
  projectDescription: Document;
}

async function getHelloWorldEntries(): Promise<HelloWorldEntry[]> {
  const response = await client.getEntries({
    content_type: 'componentHelloWorld',
  });

  return response.items.map((item: any) => {
    const entry = item.fields;
    return {
      internalName: entry.internalName,
      projectName: entry.projectName,
      projectDescription: entry.projectDescription,
    };
  });
}

export default async function Home() {
  const projects = await getHelloWorldEntries();

  return (
    <main style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>Projects</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
        {projects.map((project, idx) => (
          <div
            key={idx}
            style={{
              border: '1px solid #eee',
              borderRadius: 8,
              padding: 16,
              width: 300,
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              background: '#fff',
            }}
          >
            <h2>{project.projectName}</h2>
            <h4 style={{ color: 'gray' }}>{project.internalName}</h4>
            <section>{documentToReactComponents(project.projectDescription)}</section>
          </div>
        ))}
      </div>
    </main>
  );
}
