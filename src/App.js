import React, { useState } from 'react';
import { Shield, Hash, Terminal, Code, Server, Lock, Zap, ChevronRight, Home, Github, ExternalLink } from 'lucide-react';

export default function ZakiToolsShowcase() {
  const [activeView, setActiveView] = useState('home');
  const [hashInput, setHashInput] = useState('');
  const [hashResult, setHashResult] = useState(null);
  const [base64Input, setBase64Input] = useState('');
  const [base64Output, setBase64Output] = useState('');
  const [portSearch, setPortSearch] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [passwordFeedback, setPasswordFeedback] = useState([]);
  const [crackTime, setCrackTime] = useState('');
  const [inRockyou, setInRockyou] = useState(false);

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

const PasswordAnalyzerTool = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button 
        onClick={() => setActiveView('home')}
        className="flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors"
      >
        <Home className="w-4 h-4" />
        <span>Back to Tools</span>
      </button>

      <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/30 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-3">
          <Lock className="w-8 h-8 text-orange-400" />
          <h2 className="text-3xl font-bold text-orange-400">Password Strength Analyzer</h2>
        </div>
        <p className="text-slate-300 mb-3">
          After weeks of cracking passwords in TryHackMe using John the Ripper and rockyou.txt wordlists, 
          one thing became crystal clear: <strong className="text-orange-400">weak passwords fall INSTANTLY</strong>.
        </p>
        <p className="text-slate-400 text-sm">
          This tool analyzes your password the same way an attacker would - checking against known wordlists, 
          testing for common patterns, and calculating crack time using modern GPU hardware.
        </p>
      </div>

      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <label className="block text-sm font-semibold text-slate-300 mb-3">Enter Password to Analyze:</label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              analyzePassword(e.target.value);
            }}
            placeholder="Type or paste password here..."
            className="w-full bg-slate-900 border border-slate-600 rounded-lg p-4 pr-24 text-slate-100 focus:border-orange-500 focus:outline-none font-mono"
          />
          <button
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded text-xs text-slate-300 transition-colors"
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
      </div>

      {password && (
        <>
          {/* Strength Meter */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-slate-300">Strength Score:</span>
                <span className={`text-2xl font-bold ${
                  passwordStrength >= 80 ? 'text-green-400' :
                  passwordStrength >= 60 ? 'text-yellow-400' :
                  passwordStrength >= 40 ? 'text-orange-400' :
                  'text-red-400'
                }`}>
                  {passwordStrength}/100
                </span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-4 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${
                    passwordStrength >= 80 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                    passwordStrength >= 60 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                    passwordStrength >= 40 ? 'bg-gradient-to-r from-orange-500 to-red-500' :
                    'bg-gradient-to-r from-red-600 to-red-700'
                  }`}
                  style={{ width: `${passwordStrength}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700">
              <div>
                <div className="text-xs text-slate-500 mb-1">Estimated Crack Time:</div>
                <div className={`text-lg font-bold ${
                  crackTime.includes('year') || crackTime.includes('days') ? 'text-green-400' :
                  crackTime.includes('hour') ? 'text-yellow-400' :
                  'text-red-400'
                }`}>
                  {crackTime}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-1">Password Length:</div>
                <div className="text-lg font-bold text-slate-300">{password.length} characters</div>
              </div>
            </div>

            {inRockyou && (
              <div className="mt-4 bg-red-500/20 border border-red-500 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-red-400 font-bold text-lg">🚨 CRITICAL SECURITY ALERT</span>
                </div>
                <p className="text-sm text-slate-300">
                  This password appears in the rockyou.txt wordlist - one of the most common password lists 
                  used by attackers. It will be cracked <strong className="text-red-400">INSTANTLY</strong> in any attack.
                </p>
              </div>
            )}
          </div>

          {/* Feedback */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
            <h3 className="text-lg font-bold text-slate-300 mb-4">Analysis Results:</h3>
            <div className="space-y-2">
              {passwordFeedback.map((feedback, idx) => (
                <div 
                  key={idx} 
                  className={`p-3 rounded ${
                    feedback.startsWith('✅') ? 'bg-green-500/10 border border-green-500/30 text-green-400' :
                    feedback.startsWith('🚨') || feedback.startsWith('❌') ? 'bg-red-500/10 border border-red-500/30 text-red-400' :
                    feedback.startsWith('⚠️') ? 'bg-yellow-500/10 border border-yellow-500/30 text-yellow-400' :
                    'bg-slate-700/50 border border-slate-600 text-slate-300'
                  }`}
                >
                  {feedback}
                </div>
              ))}
            </div>
          </div>

          {/* Character Breakdown */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
            <h3 className="text-lg font-bold text-slate-300 mb-4">Character Analysis:</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-slate-900 border border-slate-700 rounded p-3">
                <div className="text-xs text-slate-500 mb-1">Lowercase</div>
                <div className={`text-2xl font-bold ${/[a-z]/.test(password) ? 'text-emerald-400' : 'text-slate-600'}`}>
                  {(password.match(/[a-z]/g) || []).length}
                </div>
              </div>
              <div className="bg-slate-900 border border-slate-700 rounded p-3">
                <div className="text-xs text-slate-500 mb-1">Uppercase</div>
                <div className={`text-2xl font-bold ${/[A-Z]/.test(password) ? 'text-cyan-400' : 'text-slate-600'}`}>
                  {(password.match(/[A-Z]/g) || []).length}
                </div>
              </div>
              <div className="bg-slate-900 border border-slate-700 rounded p-3">
                <div className="text-xs text-slate-500 mb-1">Numbers</div>
                <div className={`text-2xl font-bold ${/[0-9]/.test(password) ? 'text-purple-400' : 'text-slate-600'}`}>
                  {(password.match(/[0-9]/g) || []).length}
                </div>
              </div>
              <div className="bg-slate-900 border border-slate-700 rounded p-3">
                <div className="text-xs text-slate-500 mb-1">Special</div>
                <div className={`text-2xl font-bold ${/[^a-zA-Z0-9]/.test(password) ? 'text-orange-400' : 'text-slate-600'}`}>
                  {(password.match(/[^a-zA-Z0-9]/g) || []).length}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Educational Content */}
      <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6">
        <h3 className="text-lg font-bold text-blue-400 mb-4">💡 How Attackers Crack Passwords</h3>
        <div className="space-y-4 text-sm text-slate-300">
          <div className="bg-slate-900 border border-slate-700 rounded p-4">
            <div className="font-semibold text-emerald-400 mb-2">1. Dictionary Attack (rockyou.txt)</div>
            <p className="text-slate-400">
              Tries every word from common password lists. Speed: <strong>1 billion+ passwords/second</strong>. 
              Common passwords crack instantly.
            </p>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded p-4">
            <div className="font-semibold text-cyan-400 mb-2">2. Brute Force Attack</div>
            <p className="text-slate-400">
              Tries every possible combination. Modern GPUs test <strong>100 billion passwords/second</strong>. 
              Short passwords (12 chars or less) crack in hours to days.
            </p>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded p-4">
            <div className="font-semibold text-purple-400 mb-2">3. Pattern-Based Attacks</div>
            <p className="text-slate-400">
              Targets common patterns like "Summer2024!" or "P@ssw0rd". Predictable substitutions (@=a, 0=o) 
              don't add real security.
            </p>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded p-4">
            <div className="font-semibold text-orange-400 mb-2">4. Credential Stuffing</div>
            <p className="text-slate-400">
              Reuses passwords from breached databases across multiple sites. If you reuse passwords, 
              one breach compromises all your accounts.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-6">
        <h3 className="text-lg font-bold text-green-400 mb-4">🛡️ Best Practices</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <div className="font-semibold text-emerald-400 mb-2">✅ DO:</div>
            <ul className="space-y-1 text-slate-300">
              <li>• Use 16+ character passwords</li>
              <li>• Use a password manager (Bitwarden, 1Password)</li>
              <li>• Enable 2FA/MFA everywhere</li>
              <li>• Use unique passwords per site</li>
              <li>• Try passphrases: "correct-horse-battery-staple"</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-red-400 mb-2">❌ DON'T:</div>
            <ul className="space-y-1 text-slate-300">
              <li>• Use personal info (birthday, pet names)</li>
              <li>• Reuse passwords across sites</li>
              <li>• Use simple substitutions (P@ssw0rd)</li>
              <li>• Use keyboard patterns (qwerty123)</li>
              <li>• Use common words + numbers (Summer2024)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

  // Common ports database
  const commonPorts = {
    '21': { service: 'FTP', protocol: 'TCP', description: 'File Transfer Protocol', attack: 'Anonymous login, brute force' },
    '22': { service: 'SSH', protocol: 'TCP', description: 'Secure Shell', attack: 'Brute force, key exposure' },
    '23': { service: 'Telnet', protocol: 'TCP', description: 'Unencrypted remote access', attack: 'Cleartext credentials' },
    '25': { service: 'SMTP', protocol: 'TCP', description: 'Simple Mail Transfer Protocol', attack: 'Email enumeration, relay' },
    '53': { service: 'DNS', protocol: 'TCP/UDP', description: 'Domain Name System', attack: 'Zone transfer, cache poisoning' },
    '80': { service: 'HTTP', protocol: 'TCP', description: 'Hypertext Transfer Protocol', attack: 'Web vulnerabilities' },
    '110': { service: 'POP3', protocol: 'TCP', description: 'Post Office Protocol v3', attack: 'Password sniffing' },
    '143': { service: 'IMAP', protocol: 'TCP', description: 'Internet Message Access Protocol', attack: 'Credential theft' },
    '443': { service: 'HTTPS', protocol: 'TCP', description: 'HTTP Secure', attack: 'SSL/TLS vulnerabilities' },
    '445': { service: 'SMB', protocol: 'TCP', description: 'Server Message Block', attack: 'EternalBlue, relay attacks' },
    '3306': { service: 'MySQL', protocol: 'TCP', description: 'MySQL Database', attack: 'SQL injection, weak credentials' },
    '3389': { service: 'RDP', protocol: 'TCP', description: 'Remote Desktop Protocol', attack: 'BlueKeep, brute force' },
    '5432': { service: 'PostgreSQL', protocol: 'TCP', description: 'PostgreSQL Database', attack: 'SQL injection' },
    '8080': { service: 'HTTP-Proxy', protocol: 'TCP', description: 'HTTP Alternate/Proxy', attack: 'Web vulnerabilities' },
  };

  // Top 100 most common passwords from rockyou.txt
const commonPasswords = [
  '123456', 'password', '12345678', 'qwerty', '123456789', '12345', '1234', '111111',
  '1234567', 'dragon', '123123', 'baseball', 'iloveyou', 'trustno1', '1234567890',
  'sunshine', 'master', '123321', '666666', 'photoshop', '111111', '1qaz2wsx',
  'admin', 'abc123', 'letmein', 'monkey', '1234', 'shadow', 'sunshine', 'princess',
  'azerty', 'trustno1', '000000', 'qwertyuiop', 'lovely', '7777777', '!@#$%^&*',
  '654321', 'joshua', 'superman', 'passw0rd', 'starwars', 'klaster', 'cheese',
  'computer', 'maverick', 'mustang', 'michael', 'football', 'shadow', 'master',
  'jennifer', 'jordan', 'pepper', 'test', 'jesus', 'hockey', 'killer', 'harley',
  'ranger', 'jennifer', 'test123', 'secret', 'dragon', 'andrew', 'buster', 'thomas',
  'robert', 'silver', 'access', 'whatever', 'mercury', 'wizard', 'soccer', 'passw0rd',
  'password1', 'internet', 'service', 'canada', 'hello', 'ranger', 'shadow', 'baseball',
  'donald', 'harley', 'hockey', 'letmein', 'maggie', 'mike', 'mustang', 'snoopy',
  'batman', 'butthead', 'pepper', 'sunshine', 'welcome', 'zxcvbnm', 'freedom', 'whatever'
];

// Password analysis function
const analyzePassword = (pwd) => {
  let score = 0;
  let issues = [];
  let suggestions = [];

  // Reset state
  setInRockyou(false);

  // Empty password
  if (!pwd) {
    setPasswordStrength(0);
    setPasswordFeedback(['Enter a password to analyze']);
    setCrackTime('N/A');
    return;
  }

  // Length scoring
  if (pwd.length < 8) {
    issues.push('❌ Too short - minimum 8 characters required');
    suggestions.push('Add ' + (8 - pwd.length) + ' more characters');
  } else if (pwd.length < 12) {
    score += 10;
    issues.push('⚠️ Should be at least 12 characters');
    suggestions.push('Add ' + (12 - pwd.length) + ' more characters for better security');
  } else if (pwd.length >= 16) {
    score += 30;
  } else {
    score += 20;
  }

  // Character variety
  const hasLower = /[a-z]/.test(pwd);
  const hasUpper = /[A-Z]/.test(pwd);
  const hasNumber = /[0-9]/.test(pwd);
  const hasSpecial = /[^a-zA-Z0-9]/.test(pwd);

  if (hasLower) score += 10;
  if (hasUpper) score += 15;
  if (hasNumber) score += 15;
  if (hasSpecial) score += 20;

  if (!hasUpper && !hasNumber && !hasSpecial) {
    issues.push('❌ Only lowercase letters - very weak!');
    suggestions.push('Add uppercase letters, numbers, and special characters');
  } else if (!hasSpecial) {
    issues.push('⚠️ No special characters (!@#$%^&*)');
    suggestions.push('Add special characters for stronger security');
  }

  // Check rockyou.txt
  if (commonPasswords.includes(pwd.toLowerCase())) {
    setInRockyou(true);
    issues.push('🚨 CRITICAL: Found in rockyou.txt wordlist!');
    issues.push('⚡ Attackers will crack this INSTANTLY');
    suggestions.push('Use a completely different password immediately');
    score = Math.min(score, 20); // Cap score at 20 if in rockyou
  }

  // Pattern detection
  if (/(.)\1{2,}/.test(pwd)) {
    issues.push('⚠️ Repeating characters detected (aaa, 111)');
    suggestions.push('Avoid repeating the same character');
  }

  if (/123|234|345|456|567|678|789|890/.test(pwd)) {
    issues.push('⚠️ Sequential numbers detected');
    suggestions.push('Avoid predictable number sequences');
  }

  if (/abc|bcd|cde|def|efg|fgh|ghi/i.test(pwd)) {
    issues.push('⚠️ Sequential letters detected');
    suggestions.push('Avoid alphabetical sequences');
  }

  if (/qwerty|asdfgh|zxcvbn/i.test(pwd)) {
    issues.push('⚠️ Keyboard pattern detected');
    suggestions.push('Avoid keyboard walk patterns');
  }

  if (/password|passw0rd|p@ssw0rd/i.test(pwd)) {
    issues.push('❌ Contains "password" - extremely common!');
    suggestions.push('Never use variations of "password"');
  }

  // Calculate crack time
  const crackTimeResult = estimateCrackTime(pwd);
  setCrackTime(crackTimeResult);

  // Add positive feedback if strong
  if (score >= 80 && !inRockyou) {
    issues = ['✅ Excellent password strength!', '✅ Good character variety', '✅ Adequate length'];
  } else if (score >= 60 && !inRockyou) {
    issues.unshift('✅ Moderate password strength');
  }

  setPasswordStrength(score);
  setPasswordFeedback([...issues, ...suggestions]);
};

// Crack time estimation
const estimateCrackTime = (pwd) => {
  let charSet = 0;
  
  if (/[a-z]/.test(pwd)) charSet += 26;
  if (/[A-Z]/.test(pwd)) charSet += 26;
  if (/[0-9]/.test(pwd)) charSet += 10;
  if (/[^a-zA-Z0-9]/.test(pwd)) charSet += 32;

  if (charSet === 0) return 'Instant';

  const combinations = Math.pow(charSet, pwd.length);
  const guessesPerSecond = 100_000_000_000; // 100 billion (GPU attack)
  const seconds = combinations / guessesPerSecond;

  if (seconds < 0.001) return 'Instant';
  if (seconds < 1) return `${(seconds * 1000).toFixed(0)} milliseconds`;
  if (seconds < 60) return `${seconds.toFixed(2)} seconds`;
  if (seconds < 3600) return `${(seconds / 60).toFixed(2)} minutes`;
  if (seconds < 86400) return `${(seconds / 3600).toFixed(2)} hours`;
  if (seconds < 31536000) return `${(seconds / 86400).toFixed(0)} days`;
  if (seconds < 31536000000) return `${(seconds / 31536000).toFixed(0)} years`;
  return `${(seconds / 31536000).toExponential(2)} years`;
};

  const tools = [
    {
      id: 'hash-identifier',
      name: 'Hash Identifier',
      icon: Hash,
      description: 'Identify hash types and get cracking commands',
      color: 'from-emerald-500 to-teal-500',
      features: ['MD5, SHA-1, SHA-256, SHA-512', 'NTLM detection', 'John/Hashcat commands']
    },
    {
      id: 'base64-tool',
      name: 'Base64 Encoder/Decoder',
      icon: Code,
      description: 'Encode and decode Base64 strings instantly',
      color: 'from-cyan-500 to-blue-500',
      features: ['Fast encoding', 'Instant decoding', 'CTF essential']
    },
    {
      id: 'port-reference',
      name: 'Port Reference',
      icon: Server,
      description: 'Quick lookup for common ports and services',
      color: 'from-purple-500 to-pink-500',
      features: ['Common services', 'Attack vectors', 'Security+ ports']
    },
      {
    id: 'password-analyzer',
    name: 'Password Strength Analyzer',
    icon: Lock,
    description: 'Test password strength against real attack methods',
    color: 'from-orange-500 to-red-500',
    features: ['Rockyou.txt check', 'Crack time estimate', 'Pattern detection']
    }
  ];

  const ToolCard = ({ tool }) => (
    <div 
      onClick={() => setActiveView(tool.id)}
      className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-emerald-500/50 transition-all cursor-pointer group"
    >
      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${tool.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        <tool.icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-xl font-bold text-emerald-400 mb-2 group-hover:text-emerald-300">{tool.name}</h3>
      <p className="text-slate-300 text-sm mb-4">{tool.description}</p>
      <div className="space-y-1">
        {tool.features.map((feature, idx) => (
          <div key={idx} className="flex items-center gap-2 text-xs text-slate-400">
            <ChevronRight className="w-3 h-3 text-emerald-500" />
            <span>{feature}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 text-emerald-400 text-sm font-semibold">
        <span>Launch Tool</span>
        <ChevronRight className="w-4 h-4" />
      </div>
    </div>
  );

  const HomePage = () => (
    <div className="space-y-12">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-400 text-sm mb-6">
          <Zap className="w-4 h-4" />
          <span>Live Security Tools</span>
        </div>
        <h1 className="text-5xl font-bold mb-4">
          <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Zaki Security Toolkit
          </span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-6">
          Custom-built security tools for penetration testing, CTF challenges, and Security+ exam preparation.
        </p>
        <p className="text-sm text-slate-500 max-w-xl mx-auto">
          Built with Python and deployed as interactive web tools. All tools are based on my CLI utilities used in real-world pentesting scenarios.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map(tool => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>

      <div className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-emerald-400 mb-4">About These Tools</h2>
        <div className="space-y-4 text-slate-300">
          <p>
            These tools represent my <strong>practical approach to cybersecurity learning</strong>. Instead of just consuming training material, I build solutions to problems I encounter during CTF challenges and penetration testing practice.
          </p>
          <p>
            Each tool started as a Python CLI script in my personal toolkit, then evolved into these web interfaces for easier demonstration and sharing.
          </p>
          <div className="flex flex-wrap gap-4 mt-6">
            <a href="https://github.com/yourusername" className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm transition-colors">
              <Github className="w-4 h-4" />
              <span>View Source Code</span>
            </a>
            <a href="https://zuciyazaki.com" className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-sm transition-colors">
              <ExternalLink className="w-4 h-4" />
              <span>Read Methodology</span>
            </a>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-slate-500">
        <p>⚠️ Educational purposes only. Only use on systems you own or have explicit permission to test.</p>
        <p className="mt-2">Built with React • Deployed on DigitalOcean VPS • Secured with Let's Encrypt SSL</p>
      </div>
    </div>
  );

  const HashIdentifierTool = () => (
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
        <p className="text-slate-300">
          Paste a hash to identify its type and get ready-to-use cracking commands for John the Ripper and Hashcat.
        </p>
      </div>

      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <label className="block text-sm font-semibold text-slate-300 mb-2">
          Enter Hash
        </label>
        <textarea
          value={hashInput}
          onChange={(e) => setHashInput(e.target.value)}
          placeholder="5f4dcc3b5aa765d61d8327deb882cf99"
          className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-slate-100 font-mono text-sm focus:border-emerald-500 focus:outline-none"
          rows="3"
        />
        <button
          onClick={() => setHashResult(identifyHash(hashInput))}
          className="mt-4 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 rounded-lg font-semibold transition-colors"
        >
          Identify Hash Type
        </button>
      </div>

      {hashResult && (
        <div className="bg-slate-800/50 border border-emerald-500/30 rounded-lg p-6 space-y-4">
          <div>
            <h3 className="text-lg font-bold text-emerald-400 mb-2">Hash Type Identified</h3>
            <div className="bg-slate-900 border border-slate-700 rounded p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-400">Type:</span>
                <span className="text-emerald-400 font-bold text-lg">{hashResult.type}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-400">Length:</span>
                <span className="text-slate-300">{hashResult.length} characters</span>
              </div>
              <div className="mt-2 pt-2 border-t border-slate-700">
                <span className="text-slate-400 text-sm">{hashResult.description}</span>
              </div>
            </div>
          </div>

          {hashResult.johnCommand && (
            <div>
              <h4 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                John the Ripper Command
              </h4>
              <div className="bg-slate-900 border border-slate-700 rounded p-3 font-mono text-sm text-emerald-400 overflow-x-auto">
                {hashResult.johnCommand}
              </div>
            </div>
          )}

          {hashResult.hashcatCommand && (
            <div>
              <h4 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                Hashcat Command
              </h4>
              <div className="bg-slate-900 border border-slate-700 rounded p-3 font-mono text-sm text-cyan-400 overflow-x-auto">
                {hashResult.hashcatCommand}
              </div>
            </div>
          )}

          {hashResult.possibilities && (
            <div>
              <h4 className="text-sm font-semibold text-yellow-400 mb-2">⚠️ Multiple Possibilities</h4>
              <p className="text-slate-400 text-sm mb-3">This hash length matches multiple types. Try both commands:</p>
              <div className="space-y-2">
                {hashResult.possibilities.map((poss, idx) => (
                  <div key={idx} className="bg-slate-900 border border-slate-700 rounded p-3">
                    <div className="text-emerald-400 font-semibold mb-1">{poss.type}</div>
                    <div className="font-mono text-xs text-slate-400">
                      john --format={poss.john} hash.txt --wordlist=rockyou.txt
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-blue-500/10 border border-blue-500/30 rounded p-4">
            <h4 className="text-sm font-semibold text-blue-400 mb-2">💡 Pro Tips</h4>
            <ul className="text-sm text-slate-300 space-y-1">
              <li>• Save hash to file: <code className="text-emerald-400">echo "hash" &gt; hash.txt</code></li>
              <li>• Use rockyou.txt wordlist from Kali: <code className="text-emerald-400">/usr/share/wordlists/rockyou.txt</code></li>
              <li>• Check format list: <code className="text-emerald-400">john --list=formats</code></li>
              <li>• Show cracked passwords: <code className="text-emerald-400">john --show hash.txt</code></li>
            </ul>
          </div>
        </div>
      )}

      <div className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-6">
        <h3 className="text-lg font-bold text-slate-300 mb-4">Common Hash Examples</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { type: 'MD5', example: '5f4dcc3b5aa765d61d8327deb882cf99', plain: 'password' },
            { type: 'SHA-1', example: '5baa61e4c9b93f3f0682250b6cf8331b7ee68fd8', plain: 'password' },
            { type: 'NTLM', example: '8846f7eaee8fb117ad06bdd830b7586c', plain: 'password' },
            { type: 'SHA-256', example: '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8', plain: 'password' }
          ].map((hash, idx) => (
            <div 
              key={idx}
              onClick={() => {
                setHashInput(hash.example);
                setHashResult(identifyHash(hash.example));
              }}
              className="bg-slate-900 border border-slate-700 hover:border-emerald-500/50 rounded p-3 cursor-pointer transition-colors"
            >
              <div className="text-emerald-400 font-semibold text-sm mb-1">{hash.type}</div>
              <div className="text-slate-500 font-mono text-xs break-all mb-1">{hash.example}</div>
              <div className="text-slate-600 text-xs">Plaintext: {hash.plain}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const Base64Tool = () => (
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
        <p className="text-slate-300">
          Quickly encode or decode Base64 strings - essential for CTF challenges, web security, and data analysis.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
          <h3 className="text-lg font-bold text-emerald-400 mb-4">Encode to Base64</h3>
          <textarea
            value={base64Input}
            onChange={(e) => {
              setBase64Input(e.target.value);
              setBase64Output(encodeBase64(e.target.value));
            }}
            placeholder="Enter text to encode..."
            className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-slate-100 text-sm focus:border-emerald-500 focus:outline-none mb-3"
            rows="6"
          />
          <button
            onClick={() => setBase64Output(encodeBase64(base64Input))}
            className="w-full px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-lg font-semibold transition-colors"
          >
            Encode
          </button>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
          <h3 className="text-lg font-bold text-cyan-400 mb-4">Decode from Base64</h3>
          <textarea
            value={base64Output}
            onChange={(e) => {
              setBase64Output(e.target.value);
              setBase64Input(decodeBase64(e.target.value));
            }}
            placeholder="Enter Base64 to decode..."
            className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-slate-100 font-mono text-sm focus:border-cyan-500 focus:outline-none mb-3"
            rows="6"
          />
          <button
            onClick={() => setBase64Input(decodeBase64(base64Output))}
            className="w-full px-4 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg font-semibold transition-colors"
          >
            Decode
          </button>
        </div>
      </div>

      <div className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-6">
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
    </div>
  );

  const PortReferenceTool = () => {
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
            Quick reference for common network ports, services, and attack vectors - essential for Security+ and penetration testing.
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
              <div className="bg-slate-900 border border-red-500/30 rounded p-2">
                <div className="text-xs text-red-400 font-semibold mb-1">⚠️ Attack Vector:</div>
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
              <div className="font-semibold text-cyan-400 mb-2">Common Attacks:</div>
              <ul className="space-y-1">
                <li>• Port scanning (reconnaissance)</li>
                <li>• Service exploitation (known CVEs)</li>
                <li>• Brute force attacks (weak credentials)</li>
                <li>• Man-in-the-middle (unencrypted protocols)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div 
            onClick={() => setActiveView('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <Shield className="w-8 h-8 text-emerald-400 group-hover:text-emerald-300 transition-colors" />
            <div>
              <div className="font-bold text-lg bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Zaki Tools
              </div>
              <div className="text-xs text-slate-500">Security Toolkit by Zuciya Zaki</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href="https://zuciyazaki.com" 
              className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
            >
              Blog
            </a>
            <a 
              href="https://dominicmetz.com" 
              className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
            >
              Portfolio
            </a>
            <a 
              href="https://github.com/yourusername" 
              className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {activeView === 'home' && <HomePage />}
        {activeView === 'hash-identifier' && <HashIdentifierTool />}
        {activeView === 'base64-tool' && <Base64Tool />}
        {activeView === 'port-reference' && <PortReferenceTool />}
        {activeView === 'password-analyzer' && <PasswordAnalyzerTool />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 px-6 mt-20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Shield className="w-5 h-5 text-emerald-400" />
            <span className="font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Zuciya Zaki
            </span>
          </div>
          <p className="text-slate-500 text-sm mb-2">
            Built with React • Deployed on DigitalOcean VPS • Secured with SSL
          </p>
          <p className="text-slate-600 text-xs">
            © 2024-2025 Dominic Metz • Educational purposes only • Use responsibly
          </p>
        </div>
      </footer>
    </div>
  );
}
