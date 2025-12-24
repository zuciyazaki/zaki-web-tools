import React, { useState } from 'react';
import { Home, Hash, Copy } from 'lucide-react';

export default function HashIdentifier({ setActiveView }) {
  const [hashInput, setHashInput] = useState('');
  const [hashResult, setHashResult] = useState(null);

  // Hash identification logic
  const identifyHash = (hash) => {
    const cleaned = hash.trim();
    const length = cleaned.length;
    
    const hashTypes = {
      32: { type: 'MD5', john: 'md5', hashcat: '0', description: 'Message Digest 5' },
      40: { type: 'SHA-1', john: 'sha1', hashcat: '100', description: 'Secure Hash Algorithm 1' },
      64: { type: 'SHA-256', john: 'sha256', hashcat: '1400', description: 'SHA-2 256-bit' },
      96: { type: 'SHA-384', john: 'sha384', hashcat: '10800', description: 'SHA-2 384-bit' },
      128: { type: 'SHA-512', john: 'sha512', hashcat: '1700', description: 'SHA-2 512-bit' },
    };

    // NTLM check (32 chars, often from Windows)
    if (length === 32 && /^[a-fA-F0-9]{32}$/.test(cleaned)) {
      return {
        type: 'MD5 or NTLM',
        possibilities: [
          { type: 'MD5', john: 'md5', hashcat: '0' },
          { type: 'NTLM', john: 'nt', hashcat: '1000' }
        ],
        description: 'Could be MD5 hash or Windows NTLM hash',
        johnCommand: 'john --format=nt hash.txt --wordlist=rockyou.txt',
        hashcatCommand: 'hashcat -m 1000 hash.txt rockyou.txt'
      };
    }

    if (hashTypes[length]) {
      const info = hashTypes[length];
      return {
        type: info.type,
        description: info.description,
        johnCommand: `john --format=${info.john} hash.txt --wordlist=rockyou.txt`,
        hashcatCommand: `hashcat -m ${info.hashcat} hash.txt rockyou.txt`,
        length: length
      };
    }

    return {
      type: 'Unknown',
      description: 'Hash type not recognized. Try checking the length and format.',
      length: length
    };
  };

  const handleIdentify = () => {
    if (hashInput.trim()) {
      const result = identifyHash(hashInput);
      setHashResult(result);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button 
        onClick={() => setActiveView('home')}
        className="flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors"
      >
        <Home className="w-4 h-4" />
        <span>Back to Tools</span>
      </button>

      <div className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/30 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-3">
          <Hash className="w-8 h-8 text-emerald-400" />
          <h2 className="text-3xl font-bold text-emerald-400">Hash Identifier</h2>
        </div>
        <p className="text-slate-300 mb-3">
          Paste any hash and get instant identification with ready-to-use John the Ripper and Hashcat commands.
        </p>
        <p className="text-slate-400 text-sm">
          After cracking hundreds of hashes in TryHackMe, I built this to speed up the "what type is this?" step.
        </p>
      </div>

      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <label className="block text-sm font-semibold text-slate-300 mb-3">Paste Hash:</label>
        <textarea
          value={hashInput}
          onChange={(e) => setHashInput(e.target.value)}
          placeholder="5f4dcc3b5aa765d61d8327deb882cf99"
          className="w-full bg-slate-900 border border-slate-600 rounded-lg p-4 text-slate-100 focus:border-emerald-500 focus:outline-none font-mono text-sm resize-none"
          rows="3"
        />
        <button
          onClick={handleIdentify}
          className="mt-4 w-full px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg font-semibold hover:opacity-90 transition-opacity"
        >
          Identify Hash Type
        </button>
      </div>

      {hashResult && (
        <>
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-emerald-400">Identification Result</h3>
              <div className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-sm font-semibold rounded">
                {hashResult.type}
              </div>
            </div>
            <p className="text-slate-300 mb-2">{hashResult.description}</p>
            <p className="text-slate-500 text-sm">Hash Length: {hashResult.length} characters</p>
          </div>

          {hashResult.johnCommand && (
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-slate-300">John the Ripper Command:</h3>
                <button
                  onClick={() => navigator.clipboard.writeText(hashResult.johnCommand)}
                  className="flex items-center gap-2 px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded text-sm transition-colors"
                >
                  <Copy className="w-4 h-4" />
                  <span>Copy</span>
                </button>
              </div>
              <code className="block bg-slate-900 border border-slate-700 rounded p-4 text-emerald-400 font-mono text-sm overflow-x-auto">
                {hashResult.johnCommand}
              </code>
            </div>
          )}

          {hashResult.hashcatCommand && (
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-slate-300">Hashcat Command:</h3>
                <button
                  onClick={() => navigator.clipboard.writeText(hashResult.hashcatCommand)}
                  className="flex items-center gap-2 px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded text-sm transition-colors"
                >
                  <Copy className="w-4 h-4" />
                  <span>Copy</span>
                </button>
              </div>
              <code className="block bg-slate-900 border border-slate-700 rounded p-4 text-cyan-400 font-mono text-sm overflow-x-auto">
                {hashResult.hashcatCommand}
              </code>
            </div>
          )}

          {hashResult.possibilities && (
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-6">
              <h3 className="text-lg font-bold text-yellow-400 mb-3">⚠️ Multiple Possibilities Detected</h3>
              <p className="text-slate-300 mb-4">This hash could be multiple types. Try each until one cracks successfully:</p>
              <div className="space-y-3">
                {hashResult.possibilities.map((poss, idx) => (
                  <div key={idx} className="bg-slate-800 border border-slate-700 rounded p-3">
                    <div className="font-semibold text-slate-200 mb-2">{poss.type}</div>
                    <div className="text-xs text-slate-400 font-mono">
                      John: --format={poss.john} | Hashcat: -m {poss.hashcat}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6">
            <h3 className="text-lg font-bold text-blue-400 mb-3">💡 Next Steps</h3>
            <ol className="space-y-2 text-sm text-slate-300">
              <li>1. Save the hash to a file (e.g., <code className="text-emerald-400">hash.txt</code>)</li>
              <li>2. Copy the command above and run it in your terminal</li>
              <li>3. Make sure you have <code className="text-cyan-400">rockyou.txt</code> wordlist available</li>
              <li>4. Wait for the crack (time varies based on hash complexity)</li>
            </ol>
          </div>
        </>
      )}

      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <h3 className="text-lg font-bold text-slate-300 mb-4">Common Hash Examples</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900 border border-slate-700 rounded p-4">
            <div className="text-emerald-400 font-semibold mb-2">MD5 (32 chars)</div>
            <code className="text-xs text-slate-400 break-all">5f4dcc3b5aa765d61d8327deb882cf99</code>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded p-4">
            <div className="text-cyan-400 font-semibold mb-2">SHA-1 (40 chars)</div>
            <code className="text-xs text-slate-400 break-all">5baa61e4c9b93f3f0682250b6cf8331b7ee68fd8</code>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded p-4">
            <div className="text-purple-400 font-semibold mb-2">SHA-256 (64 chars)</div>
            <code className="text-xs text-slate-400 break-all">5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8</code>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded p-4">
            <div className="text-orange-400 font-semibold mb-2">NTLM (32 chars)</div>
            <code className="text-xs text-slate-400 break-all">8846f7eaee8fb117ad06bdd830b7586c</code>
          </div>
        </div>
      </div>
    </div>
  );
}
