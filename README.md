# Zaki Security Toolkit

Interactive web-based security tools for penetration testing, CTF challenges, and Security+ exam preparation.

**Built by:** Dominic Metz (Zuciya Zaki)  
**Live Demo:** https://tools.zuciyazaki.com

---

## 🛡️ Features

### Hash Identifier
- Automatically identify hash types (MD5, SHA-1, SHA-256, SHA-512, NTLM)
- Get ready-to-use John the Ripper commands
- Get ready-to-use Hashcat commands
- Pro tips and examples included

### Base64 Encoder/Decoder
- Instant encoding and decoding
- Two-way conversion
- Essential for CTF challenges and web security

### Port Reference Guide
- Common network ports and services
- Attack vectors for each service
- Security+ exam focused
- Searchable database

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Clone or download this project**
```bash
cd zaki-tools
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm start
```

4. **Open browser**
```
http://localhost:3000
```

The app will automatically reload when you make changes!

---

## 📦 Build for Production

```bash
npm run build
```

Creates optimized production build in `build/` folder.

---

## 🌐 Deployment

### Option 1: GitHub Pages (Free)
1. Push code to GitHub repository
2. Enable GitHub Pages in repository settings
3. Point custom domain if desired

### Option 2: VPS Deployment (Recommended)
1. Build the production version: `npm run build`
2. Copy `build/` folder to VPS
3. Configure Nginx to serve static files
4. Add SSL with Let's Encrypt

**Full deployment guide:** See project documentation

---

## 🛠️ Tech Stack

- **React** 18.2.0 - UI framework
- **Tailwind CSS** - Styling (via CDN)
- **Lucide React** - Icons
- **Deployed on:** DigitalOcean VPS with Nginx

---

## 📝 Project Structure

```
zaki-tools/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── App.js             # Main application component
│   ├── index.js           # React entry point
│   └── index.css          # Global styles
├── package.json           # Dependencies
└── README.md             # This file
```

---

## 🎨 Customization

### Adding New Tools

1. Create new tool component in `App.js`
2. Add tool to `tools` array with metadata
3. Add route in main render logic
4. Create tool interface with your logic

### Styling

- Uses Tailwind CSS classes
- Custom colors defined in component
- Dark mode cybersecurity theme
- Responsive design included

---

## 🔒 Security Note

**⚠️ Educational purposes only**

These tools are designed for:
- Learning cybersecurity concepts
- Practicing on your own systems
- CTF competitions
- Authorized penetration testing

**Never use these tools on systems you don't own or have explicit permission to test.**

---

## 📚 Learn More

- **Main Site:** https://zuciyazaki.com
- **Professional Portfolio:** https://dominicmetz.com
- **GitHub:** https://github.com/yourusername

---

## 🦁 About

This toolkit represents my practical approach to cybersecurity learning. Instead of just consuming training material, I build solutions to problems I encounter during CTF challenges and penetration testing practice.

Each tool started as a Python CLI script, then evolved into these web interfaces for easier demonstration and sharing.

**Philosophy:**
- Build > Consume
- Consistent > Perfect
- Honest > Impressive
- Action > Talk

---

## 📄 License

MIT License - Feel free to learn from this code!

---

## 🙏 Acknowledgments

- Professor Messer (Security+ training)
- TryHackMe community
- HackTheBox platform
- Claude AI (development assistance)

---

**Built with 🔥 by Zuciya Zaki**

*"I never go back on my word - that's my ninja way!" 🦁*
