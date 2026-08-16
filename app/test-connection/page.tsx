import { wpQuery } from '@/lib/wpgraphql';

interface GeneralSettingsResponse {
  generalSettings: {
    title: string;
    url: string;
  };
}

const GENERAL_SETTINGS_QUERY = `
  query GeneralSettings {
    generalSettings {
      title
      url
    }
  }
`;

export default async function TestConnectionPage() {
  let data: GeneralSettingsResponse | null = null;
  let error: string | null = null;

  try {
    data = await wpQuery<GeneralSettingsResponse>(GENERAL_SETTINGS_QUERY);
  } catch (err) {
    error = err instanceof Error ? err.message : String(err);
  }

  return (
    <main style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
      <h1>WPGraphQL Connection Test</h1>
      {error ? (
        <p style={{ color: 'crimson' }}>Failed to connect: {error}</p>
      ) : (
        <ul>
          <li>Title: {data?.generalSettings.title}</li>
          <li>URL: {data?.generalSettings.url}</li>
        </ul>
      )}
    </main>
  );
}
