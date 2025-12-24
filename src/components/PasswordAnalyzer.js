import React, { useState } from 'react';
import { Home, Lock } from 'lucide-react';

// Top 100 most common passwords from rockyou.txt
const commonPasswords = [
  '123456', 'password', '12345678', 'qwerty', '123456789', '12345', '1234', '111111',
  '1234567', 'dragon', '123123', 'baseball', 'iloveyou', 'trustno1', '1234567890',
  'sunshine', 'master', '123321', '666666', 'photoshop', '1qaz2wsx',
  'admin', 'abc123', 'letmein', 'monkey', 'shadow', 'princess',
  'azerty', '000000', 'qwertyuiop', 'lovely', '7777777', '!@#$%^&*',
  '654321', 'joshua', 'superman', 'passw0rd', 'starwars', 'klaster', 'cheese',
  'computer', 'maverick', 'mustang', 'michael', 'football', 'master',
  'jennifer', 'jordan', 'pepper', 'test', 'jesus', 'hockey', 'killer', 'harley',
  'ranger', 'test123', 'secret', 'andrew', 'buster', 'thomas',
  'robert', 'silver', 'access', 'whatever', 'mercury', 'wizard', 'soccer',
  'password1', 'internet', 'service', 'canada', 'hello', 'maggie', 'mike', 'snoopy',
  'batman', 'butthead', 'welcome', 'zxcvbnm', 'freedom'
];

export default function PasswordAnalyzer({ setActiveView }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [passwordFeedback, setPasswordFeedback] = useState([]);
  const [crackTime, setCrackTime] = useState('');
  const [inRockyou, setInRockyou] = useState(false);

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
}
