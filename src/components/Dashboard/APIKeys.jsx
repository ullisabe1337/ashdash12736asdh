import { useState } from 'react';

const APIKeys = () => {
  const [keys, setKeys] = useState([
    {
      id: 1,
      name: 'Production Key',
      key: 'sk_live_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
      createdAt: new Date().toISOString(),
      active: true
    }
  ]);

  const generateKey = () => {
    const newKey = {
      id: keys.length + 1,
      name: `API Key ${keys.length + 1}`,
      key: 'sk_live_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15),
      createdAt: new Date().toISOString(),
      active: true
    };
    setKeys([...keys, newKey]);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('API key copied to clipboard!');
  };

  const toggleKey = (id) => {
    setKeys(keys.map(k => k.id === id ? { ...k, active: !k.active } : k));
  };

  const deleteKey = (id) => {
    setKeys(keys.filter(k => k.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">API Keys</h2>
        <button onClick={generateKey} className="btn-primary">
          Generate New Key
        </button>
      </div>

      <div className="card">
        <p className="text-text/70 mb-6">
          API keys allow you to authenticate requests to the Gate2Pay API. Keep your keys secure and never share them publicly.
        </p>

        <div className="space-y-4">
          {keys.map((apiKey) => (
            <div key={apiKey.id} className="glass-dark p-4 rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold">{apiKey.name}</h3>
                  <p className="text-sm text-text/70">
                    Created {new Date(apiKey.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    apiKey.active ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {apiKey.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              
              <div className="flex gap-2 mt-4">
                <code className="flex-1 px-4 py-2 bg-black/30 rounded-lg font-mono text-sm">
                  {apiKey.key}
                </code>
                <button
                  onClick={() => copyToClipboard(apiKey.key)}
                  className="px-4 py-2 bg-secondary hover:bg-secondary-dark rounded-lg transition-colors"
                >
                  Copy
                </button>
                <button
                  onClick={() => toggleKey(apiKey.id)}
                  className="px-4 py-2 bg-yellow-500/20 hover:bg-yellow-500/30 rounded-lg transition-colors"
                >
                  {apiKey.active ? 'Disable' : 'Enable'}
                </button>
                <button
                  onClick={() => deleteKey(apiKey.id)}
                  className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default APIKeys;

