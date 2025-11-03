import { useState } from 'react';

const PaymentLinks = () => {
  const [links, setLinks] = useState([
    {
      id: 1,
      name: 'Monthly Subscription',
      url: `https://gate2pay.com/pay/${Math.random().toString(36).substring(2, 15)}`,
      amount: 99.99,
      createdAt: new Date().toISOString(),
      active: true
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [newLink, setNewLink] = useState({ name: '', amount: '' });

  const createLink = () => {
    if (!newLink.name || !newLink.amount) return;
    
    const link = {
      id: links.length + 1,
      name: newLink.name,
      url: `https://gate2pay.com/pay/${Math.random().toString(36).substring(2, 15)}`,
      amount: parseFloat(newLink.amount),
      createdAt: new Date().toISOString(),
      active: true
    };
    
    setLinks([...links, link]);
    setNewLink({ name: '', amount: '' });
    setShowModal(false);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Payment link copied to clipboard!');
  };

  const toggleLink = (id) => {
    setLinks(links.map(l => l.id === id ? { ...l, active: !l.active } : l));
  };

  const deleteLink = (id) => {
    setLinks(links.filter(l => l.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Payment Links</h2>
        <button onClick={() => setShowModal(true)} className="btn-primary">
          Create New Link
        </button>
      </div>

      <div className="card">
        <p className="text-text/70 mb-6">
          Create payment links to accept payments without embedding our checkout form. Share these links with your customers.
        </p>

        <div className="space-y-4">
          {links.map((link) => (
            <div key={link.id} className="glass-dark p-4 rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold">{link.name}</h3>
                  <p className="text-sm text-text/70">
                    Created {new Date(link.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    link.active ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {link.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              
              <div className="mt-4">
                <div className="flex gap-2 mb-2">
                  <code className="flex-1 px-4 py-2 bg-black/30 rounded-lg font-mono text-sm break-all">
                    {link.url}
                  </code>
                  <button
                    onClick={() => copyToClipboard(link.url)}
                    className="px-4 py-2 bg-secondary hover:bg-secondary-dark rounded-lg transition-colors"
                  >
                    Copy
                  </button>
                </div>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-accent/20 text-accent rounded-lg">
                    Amount: ${link.amount}
                  </span>
                  <button
                    onClick={() => toggleLink(link.id)}
                    className="px-4 py-2 bg-yellow-500/20 hover:bg-yellow-500/30 rounded-lg transition-colors"
                  >
                    {link.active ? 'Disable' : 'Enable'}
                  </button>
                  <button
                    onClick={() => deleteLink(link.id)}
                    className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="card max-w-md w-full mx-4">
            <h3 className="text-xl font-semibold mb-4">Create Payment Link</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Link Name</label>
                <input
                  type="text"
                  value={newLink.name}
                  onChange={(e) => setNewLink({ ...newLink, name: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-accent"
                  placeholder="e.g., Monthly Subscription"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Amount</label>
                <input
                  type="number"
                  value={newLink.amount}
                  onChange={(e) => setNewLink({ ...newLink, amount: e.target.value })}
                  className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg focus:outline-none focus:border-accent"
                  placeholder="99.99"
                />
              </div>
              <div className="flex gap-2">
                <button onClick={createLink} className="flex-1 btn-primary">
                  Create
                </button>
                <button onClick={() => setShowModal(false)} className="flex-1 btn-secondary">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentLinks;

