import React, { useState } from 'react';
import { Home, Code } from 'lucide-react';

export default function Base64Tool({ setActiveView }) {
  const [base64Input, setBase64Input] = useState('');
  const [base64Output, setBase64Output] = useState('');

  // Base64 encode/decode
  const encodeBase64 = (text) => {
    try {
      return btoa(text);
    } catch (e) {
      return 'Error encoding';
    }
  };

  const decodeBase64 = (text) => {
    try {
      return atob(text);
    } catch (e) {
      return 'Error decoding - invalid Base64';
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

      <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-3">
          <Code className="w-8 h-8 text-cyan-400" />
          <h2 className="text-3xl font-bold text-cyan-400">Base64 Encoder/Decoder</h2>
        </div>
        <p className="text-slate-300 mb-3">
          Fast two-way Base64 conversion - essential for CTF challenges, web security analysis, and decoding obfuscated data.
        </p>
        <p className="text-slate-400 text-sm">
          One of the most common encoding schemes you'll encounter in web apps, cookies, tokens, and capture-the-flag challenges.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Encode */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
          <h3 className="text-lg font-bold text-emerald-400 mb-4">Encode (Text → Base64)</h3>
          <textarea
            value={base64Input}
            onChange={(e) => {
              setBase64Input(e.target.value);
              setBase64Output(encodeBase64(e.target.value));
            }}
            placeholder="Enter text to encode..."
            className="w-full bg-slate-900 border border-slate-600 rounded-lg p-4 text-slate-100 focus:border-cyan-500 focus:outline-none font-mono text-sm resize-none mb-4"
            rows="6"
          />
          <div className="bg-slate-900 border border-emerald-500/30 rounded-lg p-4">
            <div className="text-xs text-emerald-400 font-semibold mb-2">Encoded Output:</div>
            <div className="text-sm text-slate-300 font-mono break-all">
              {base64Output || 'Output will appear here...'}
            </div>
          </div>
        </div>

        {/* Decode */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
          <h3 className="text-lg font-bold text-cyan-400 mb-4">Decode (Base64 → Text)</h3>
          <textarea
            value={base64Input}
            onChange={(e) => {
              setBase64Input(e.target.value);
              setBase64Output(decodeBase64(e.target.value));
            }}
            placeholder="Enter Base64 to decode..."
            className="w-full bg-slate-900 border border-slate-600 rounded-lg p-4 text-slate-100 focus:border-cyan-500 focus:outline-none font-mono text-sm resize-none mb-4"
            rows="6"
          />
          <div className="bg-slate-900 border border-cyan-500/30 rounded-lg p-4">
            <div className="text-xs text-cyan-400 font-semibold mb-2">Decoded Output:</div>
            <div className="text-sm text-slate-300 font-mono break-all">
              {base64Output || 'Output will appear here...'}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-6">
        <h3 className="text-lg font-bold text-purple-400 mb-3">💡 Pro Tips</h3>
        <div className="space-y-2 text-sm text-slate-300">
          <div className="flex items-start gap-3">
            <span className="text-emerald-400 mt-1">•</span>
            <div>
              <strong className="text-emerald-400">CTF Flags:</strong> Often encoded in Base64 - if you see a string ending in "=" or "==", try decoding it!
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-cyan-400 mt-1">•</span>
            <div>
              <strong className="text-cyan-400">Web Tokens:</strong> JWT tokens are Base64-encoded JSON - decode the payload to see user data
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-purple-400 mt-1">•</span>
            <div>
              <strong className="text-purple-400">Cookies:</strong> Some applications Base64-encode cookie values for safe transport
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-orange-400 mt-1">•</span>
            <div>
              <strong className="text-orange-400">Basic Auth:</strong> HTTP Basic Authentication uses Base64 encoding for credentials
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <h3 className="text-lg font-bold text-slate-300 mb-4">Common Use Cases</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-slate-700 rounded p-4">
            <div className="text-emerald-400 font-semibold mb-2">CTF Challenges</div>
            <p className="text-slate-400 text-sm">Decode hidden flags and messages in capture-the-flag competitions</p>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded p-4">
            <div className="text-cyan-400 font-semibold mb-2">Web Security</div>
            <p className="text-slate-400 text-sm">Analyze cookies, tokens, and encoded parameters in web applications</p>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded p-4">
            <div className="text-purple-400 font-semibold mb-2">Data Transfer</div>
            <p className="text-slate-400 text-sm">Encode binary data for safe transmission in text-based protocols</p>
          </div>
        </div>
      </div>

      <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-6">
        <h3 className="text-lg font-bold text-yellow-400 mb-3">⚠️ Security Note</h3>
        <p className="text-slate-300 text-sm">
          Base64 is <strong className="text-yellow-400">encoding, NOT encryption</strong>. It provides zero security - anyone can decode it instantly. 
          Never use Base64 alone to protect sensitive data. It's for data transport, not data protection.
        </p>
      </div>

      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <h3 className="text-lg font-bold text-slate-300 mb-4">Example Base64 Strings</h3>
        <div className="space-y-3">
          <div className="bg-slate-900 border border-slate-700 rounded p-3">
            <div className="text-xs text-slate-500 mb-1">Simple Text:</div>
            <code className="text-sm text-emerald-400">SGVsbG8gV29ybGQh</code>
            <div className="text-xs text-slate-400 mt-1">→ Decodes to: "Hello World!"</div>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded p-3">
            <div className="text-xs text-slate-500 mb-1">CTF Flag Format:</div>
            <code className="text-sm text-cyan-400">ZmxhZ3tCYXNlNjRfaXNfZWFzeX0=</code>
            <div className="text-xs text-slate-400 mt-1">→ Decodes to: "flag&#123;Base64_is_easy&#125;"</div>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded p-3">
            <div className="text-xs text-slate-500 mb-1">Basic Auth Header:</div>
            <code className="text-sm text-purple-400">dXNlcjpwYXNzd29yZA==</code>
            <div className="text-xs text-slate-400 mt-1">→ Decodes to: "user:password"</div>
          </div>
        </div>
      </div>
    </div>
  );
}
