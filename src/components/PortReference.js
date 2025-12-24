import React, { useState } from 'react';
import { Home, Server } from 'lucide-react';

// Common ports data
const commonPorts = {
  21: { service: 'FTP', protocol: 'TCP', description: 'File Transfer Protocol', attack: 'Anonymous login, brute force, exploit known FTP vulnerabilities' },
  22: { service: 'SSH', protocol: 'TCP', description: 'Secure Shell', attack: 'Brute force weak credentials, exploit outdated versions' },
  23: { service: 'Telnet', protocol: 'TCP', description: 'Unencrypted remote access', attack: 'Cleartext credential sniffing, MITM attacks' },
  25: { service: 'SMTP', protocol: 'TCP', description: 'Simple Mail Transfer Protocol', attack: 'Email enumeration, open relay abuse, phishing' },
  53: { service: 'DNS', protocol: 'TCP/UDP', description: 'Domain Name System', attack: 'DNS zone transfer, cache poisoning, tunneling' },
  80: { service: 'HTTP', protocol: 'TCP', description: 'Hypertext Transfer Protocol', attack: 'Web app exploits (SQLi, XSS, etc.), unencrypted data' },
  110: { service: 'POP3', protocol: 'TCP', description: 'Post Office Protocol v3', attack: 'Brute force, cleartext credential capture' },
  143: { service: 'IMAP', protocol: 'TCP', description: 'Internet Message Access Protocol', attack: 'Brute force, exploit known vulnerabilities' },
  443: { service: 'HTTPS', protocol: 'TCP', description: 'HTTP over TLS/SSL', attack: 'Web app exploits, SSL/TLS vulnerabilities, cert issues' },
  445: { service: 'SMB', protocol: 'TCP', description: 'Server Message Block', attack: 'EternalBlue (MS17-010), null session enumeration' },
  3306: { service: 'MySQL', protocol: 'TCP', description: 'MySQL Database', attack: 'SQL injection, brute force root password' },
  3389: { service: 'RDP', protocol: 'TCP', description: 'Remote Desktop Protocol', attack: 'BlueKeep (CVE-2019-0708), brute force credentials' },
  5432: { service: 'PostgreSQL', protocol: 'TCP', description: 'PostgreSQL Database', attack: 'SQL injection, default credentials' },
  5900: { service: 'VNC', protocol: 'TCP', description: 'Virtual Network Computing', attack: 'Weak/no password, unencrypted sessions' },
  6379: { service: 'Redis', protocol: 'TCP', description: 'Redis Key-Value Store', attack: 'Unauthenticated access, command injection' },
  8080: { service: 'HTTP-Alt', protocol: 'TCP', description: 'Alternative HTTP port', attack: 'Same as port 80, often less monitored' },
  8443: { service: 'HTTPS-Alt', protocol: 'TCP', description: 'Alternative HTTPS port', attack: 'Same as port 443, less common' },
  27017: { service: 'MongoDB', protocol: 'TCP', description: 'MongoDB Database', attack: 'NoSQL injection, unauthenticated access' },
};

export default function PortReference({ setActiveView }) {
  const [portSearch, setPortSearch] = useState('');

  const filteredPorts = Object.entries(commonPorts).filter(([port, info]) => 
    port.includes(portSearch) || 
    info.service.toLowerCase().includes(portSearch.toLowerCase()) ||
    info.description.toLowerCase().includes(portSearch.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <button 
        onClick={() => setActiveView('home')}
        className="flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors"
      >
        <Home className="w-4 h-4" />
        <span>Back to Tools</span>
      </button>

      <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-3">
          <Server className="w-8 h-8 text-purple-400" />
          <h2 className="text-3xl font-bold text-purple-400">Port Reference Guide</h2>
        </div>
        <p className="text-slate-300">
          Quick reference for common network ports, services, and security considerations - essential for Security+ and penetration testing.
        </p>
      </div>

      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
        <input
          type="text"
          value={portSearch}
          onChange={(e) => setPortSearch(e.target.value)}
          placeholder="Search by port number or service name..."
          className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-slate-100 focus:border-purple-500 focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPorts.map(([port, info]) => (
          <div key={port} className="bg-slate-800/50 border border-slate-700 hover:border-purple-500/50 rounded-lg p-4 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="text-2xl font-bold text-purple-400">{port}</div>
                <div className="text-sm text-slate-500">{info.protocol}</div>
              </div>
              <div className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs font-semibold rounded">
                {info.service}
              </div>
            </div>
            <div className="text-sm text-slate-300 mb-3">{info.description}</div>
            <div className="bg-slate-900 border border-orange-500/30 rounded p-2">
              <div className="text-xs text-orange-400 font-semibold mb-1">🛡️ Security Considerations:</div>
              <div className="text-xs text-slate-400">{info.attack}</div>
            </div>
          </div>
        ))}
      </div>

      {filteredPorts.length === 0 && (
        <div className="text-center py-12 text-slate-500">
          No ports found matching "{portSearch}"
        </div>
      )}

      <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6">
        <h3 className="text-lg font-bold text-blue-400 mb-3">💡 Security+ Exam Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-300">
          <div>
            <div className="font-semibold text-emerald-400 mb-2">Must-Know Ports:</div>
            <ul className="space-y-1">
              <li>• 21 (FTP), 22 (SSH), 23 (Telnet)</li>
              <li>• 25 (SMTP), 53 (DNS), 80 (HTTP)</li>
              <li>• 110 (POP3), 143 (IMAP), 443 (HTTPS)</li>
              <li>• 445 (SMB), 3389 (RDP)</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-cyan-400 mb-2">Common Attack Vectors:</div>
            <ul className="space-y-1">
              <li>• Port scanning (reconnaissance)</li>
              <li>• Service exploitation (known CVEs)</li>
              <li>• Brute force attacks (weak credentials)</li>
              <li>• Man-in-the-middle (unencrypted protocols)</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-6">
        <h3 className="text-lg font-bold text-yellow-400 mb-3">⚠️ SOC Analyst Perspective</h3>
        <p className="text-slate-300 mb-3">
          As a blue team defender, understanding these ports helps you:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <div className="flex items-start gap-2">
            <span className="text-emerald-400 mt-1">✓</span>
            <div className="text-slate-300">Identify unusual traffic patterns in logs</div>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-cyan-400 mt-1">✓</span>
            <div className="text-slate-300">Detect port scanning attempts quickly</div>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-purple-400 mt-1">✓</span>
            <div className="text-slate-300">Configure firewall rules effectively</div>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-orange-400 mt-1">✓</span>
            <div className="text-slate-300">Prioritize alerts based on risk</div>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <h3 className="text-lg font-bold text-slate-300 mb-4">Quick nmap Reference</h3>
        <div className="space-y-3">
          <div className="bg-slate-900 border border-slate-700 rounded p-3">
            <div className="text-sm text-emerald-400 font-semibold mb-2">Scan specific port:</div>
            <code className="text-xs text-slate-300">nmap -p 80 192.168.1.1</code>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded p-3">
            <div className="text-sm text-cyan-400 font-semibold mb-2">Scan range of ports:</div>
            <code className="text-xs text-slate-300">nmap -p 1-1000 192.168.1.1</code>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded p-3">
            <div className="text-sm text-purple-400 font-semibold mb-2">Service version detection:</div>
            <code className="text-xs text-slate-300">nmap -sV -p 80,443,445 192.168.1.1</code>
          </div>
        </div>
      </div>
    </div>
  );
}
