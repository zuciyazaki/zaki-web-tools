import React, { useState } from 'react';
import HashIdentifier from './components/HashIdentifier';
import Base64Tool from './components/Base64Tool';
import PortReference from './components/PortReference';
import PasswordAnalyzer from './components/PasswordAnalyzer';
import { Shield, Hash, Code, Server, Lock, Zap, ChevronRight, Github, ExternalLink } from 'lucide-react';

export default function ZakiToolsShowcase() {
  const [activeView, setActiveView] = useState('home');

  const tools = [
    {
      id: 'hash-identifier',
      name: 'Hash Identifier',
      icon: Hash,
      description: 'Identify hash types and get defensive guidance',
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
      features: ['Common services', 'Security considerations', 'Security+ ports']
    },
    {
      id: 'password-analyzer',
      name: 'Password Strength Analyzer',
      icon: Lock,
      description: 'Test password strength against real attack methods',
      color: 'from-orange-500 to-red-500',
      features: ['rockyou.txt password list check (sample)', 'Crack time estimate', 'Pattern detection']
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
          Built with React and deployed as interactive web tools. All tools demonstrate real-world security concepts used in pentesting scenarios.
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
            <a href="https://github.com/zuciyazaki/zaki-web-tools" className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm transition-colors">
              <Github className="w-4 h-4" />
              <span>View Source Code</span>
            </a>
            <a href="https://zuciyazaki.com" className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-sm transition-colors">
              <ExternalLink className="w-4 h-4" />
              <span>Visit Portfolio</span>
            </a>
          </div>
        </div>
      </div>

      <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6 mb-8">
        <h3 className="text-lg font-bold text-blue-400 mb-3">🎯 Why These Tools?</h3>
        <p className="text-slate-300 mb-3">
          As a SOC Analyst in training, I need to understand how attackers think to defend against them. 
          These tools mirror the reference materials I use daily in TryHackMe labs and Security+ preparation.
        </p>
        <p className="text-slate-400 text-sm">
          <strong className="text-emerald-400">Blue Team Mindset:</strong> You can't defend what you don't understand. 
          Knowing hash types, common ports, and password weaknesses helps me identify threats faster as a defender.
        </p>
      </div>

      <div className="mt-6 max-w-3xl mx-auto bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
        <h4 className="text-yellow-400 font-bold text-sm mb-2">⚠️ Educational & Authorized Use Only</h4>
        <p className="text-slate-400 text-xs leading-relaxed">
          These tools are designed for <strong>educational purposes</strong>, <strong>authorized penetration testing</strong>, 
          and <strong>cybersecurity research with explicit permission</strong>. They demonstrate security concepts 
          taught in Security+ certification and TryHackMe labs. Unauthorized access to computer systems is illegal. 
          By using these tools, you agree to use them only on systems you own or have written authorization to test. 
          The creator assumes no liability for misuse.
        </p>
      </div>
    </div>
  );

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
              Portfolio
            </a>
            <a 
              href="https://github.com/zuciyazaki" 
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
        {activeView === 'hash-identifier' && <HashIdentifier setActiveView={setActiveView} />}
        {activeView === 'base64-tool' && <Base64Tool setActiveView={setActiveView} />}
        {activeView === 'port-reference' && <PortReference setActiveView={setActiveView} />}
        {activeView === 'password-analyzer' && <PasswordAnalyzer setActiveView={setActiveView} />}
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
            © 2025 Dominic Metz • Educational purposes only • Use responsibly
          </p>
        </div>
      </footer>
    </div>
  );
}
