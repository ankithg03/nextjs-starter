import { client } from '../lib/contentful';
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';
import { Document } from '@contentful/rich-text-types';

interface HelloWorldEntry {
  internalName: string;
  projectName: string;
  projectDescription: Document;
}

// Fetch data (server component)
async function getHelloWorldEntry(): Promise<HelloWorldEntry> {
  const response = await client.getEntries({
    content_type: 'componentHelloWorld',
    limit: 1,
  });

  const entry = response.items[0]?.fields as any;

  return {
    internalName: entry.internalName,
    projectName: entry.projectName,
    projectDescription: entry.projectDescription,
  };
}

export default async function Home() {
  const hello = await getHelloWorldEntry();

  return (
    <main style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>{hello.projectName}</h1>
      <h3 style={{ color: 'gray' }}>{hello.internalName}</h3>
      <section>{documentToReactComponents(hello.projectDescription)}</section>
    </main>
  );
}
