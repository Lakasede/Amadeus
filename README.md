# Ajan Simit - AI Agent Platform

A modern SaaS web platform powered by CrewAI artificial intelligence agents. Inspired by ChatGPT and Emergent.sh with a sleek dark-themed interface.

## 🌐 Live Demo

**URL**: https://simit-panel.preview.emergentagent.com

## ✨ Features

### 📱 User Interface
- ✅ Modern dark mode design
- ✅ Responsive and smooth animations
- ✅ Left sidebar navigation
- ✅ Real-time chat interface
- ✅ Loading state animations
- ✅ Beautiful gradient effects

### 🧩 Modules
1. **Chat Center** (Sohbet Merkezi) - Conversational AI
2. **Video Factory** (Video Fabrikası) - Video generation module
3. **Tool Hunter** (Araç Avcısı) - Research and analysis module

### 🛠️ Tech Stack
- **Frontend**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + Shadcn/UI
- **Icons**: Lucide React
- **Backend**: FastAPI (integration ready)
- **AI Engine**: CrewAI
- **Database**: MongoDB (ready)

## 🚀 Quick Start

```bash
# Install dependencies
yarn install

# Run development server
yarn dev

# Open http://localhost:3000
```

## 📦 Installation

### Prerequisites
- Node.js 18+ (recommended: Node.js 20)
- Yarn or npm
- Git

### Step-by-Step Setup

1. **Clone the repository**
```bash
git clone <repo-url>
cd app
```

2. **Install dependencies**
```bash
yarn install
```

3. **Start development server**
```bash
yarn dev
```

4. **Open in browser**
- Local: http://localhost:3000
- Network: http://0.0.0.0:3000

## 🔌 Backend Integration

### Connecting to FastAPI Backend

Currently, the app returns dummy responses. To connect your real FastAPI backend:

#### 1. Update the API call in `/app/app/page.js`:

```javascript
const sendMessage = async () => {
  // ... existing code ...
  
  try {
    // Replace with your actual FastAPI backend URL
    const response = await fetch('https://your-runpod-url.com/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer YOUR_API_KEY', // if needed
      },
      body: JSON.stringify({
        message: input,
        module: activeModule,
        // Other CrewAI parameters
      }),
    })
    
    const data = await response.json()
    
    const assistantMessage = {
      id: Date.now(),
      role: 'assistant',
      content: data.response // Response from backend
    }
    
    setMessages(prev => [...prev, assistantMessage])
  } catch (error) {
    // Error handling
  }
}
```

#### 2. Set Environment Variables

Create `.env.local` file in project root:

```env
NEXT_PUBLIC_FASTAPI_URL=https://your-runpod-url.com
NEXT_PUBLIC_API_KEY=your_api_key_here
```

Use in code:

```javascript
const response = await fetch(`${process.env.NEXT_PUBLIC_FASTAPI_URL}/api/chat`, {
  // ...
})
```

## 📁 Project Structure

```
/app
├── app/
│   ├── page.js              # Main page (Chat UI)
│   ├── layout.js            # Root layout
│   ├── globals.css          # Global styles
│   └── api/
│       └── [[...path]]/
│           └── route.js     # API route handler
├── components/
│   └── ui/                  # Shadcn/UI components
├── lib/
│   └── utils/               # Utility functions
├── public/                  # Static assets
├── package.json             # Dependencies
└── tailwind.config.js       # Tailwind config
```

## 🎨 Customization

### Change Theme Colors

Edit CSS variables in `/app/app/globals.css`:

```css
.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  /* Other colors... */
}
```

### Add New Module

Add to `modules` array in `/app/app/page.js`:

```javascript
const modules = [
  { id: 'chat', name: 'Chat Center', icon: MessageSquare },
  { id: 'video', name: 'Video Factory', icon: Video },
  { id: 'tool', name: 'Tool Hunter', icon: Search },
  { id: 'new', name: 'New Module', icon: YourIcon }, // New module
]
```

### Customize Loading Messages

Edit `loadingMessages` array in `/app/app/page.js`:

```javascript
const loadingMessages = [
  'Agents Thinking...',
  'Researching...',
  'Analyzing Data...',
  'AI Working...'
]
```

## 🚢 Production Deployment

### Build for Production

```bash
yarn build
yarn start
```

### Deploy to Vercel

1. Push your code to GitHub
2. Import project to Vercel
3. Vercel will automatically:
   - Build the project
   - Optimize assets
   - Add SSL certificate
   - Deploy to CDN

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## 🐛 Troubleshooting

### Port 3000 already in use
```bash
PORT=3001 yarn dev
```

### Dependency errors
```bash
rm -rf node_modules
yarn install
```

### Hot reload not working
```bash
rm -rf .next
yarn dev
```

### Build errors
```bash
yarn build --debug
```

## 📝 Development Notes

### API Endpoints

**Dummy Backend Endpoint**: `/api/chat`
- Method: `POST`
- Body: `{ message: string, module: string }`
- Response: `{ success: boolean, response: string, timestamp: string }`

**Health Check**: `/api/`
- Method: `GET`
- Response: `{ status: string, message: string, timestamp: string }`

### Component Library

This project uses Shadcn/UI components. Available components:
- Button, Input, ScrollArea
- Avatar, Card, Dialog
- Toast, Tooltip, and more

Import from: `@/components/ui/[component]`

## 🔒 Security Notes

When integrating real backend:
1. Never expose API keys in client-side code
2. Use environment variables (`NEXT_PUBLIC_*` for client-side)
3. Implement rate limiting
4. Add authentication/authorization
5. Validate user inputs
6. Use HTTPS in production

## 📊 Performance

- ⚡ Fast page loads with Next.js
- 🎨 Optimized CSS with Tailwind
- 🖼️ Automatic image optimization
- 📦 Code splitting
- 🚀 CDN-ready

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 📞 Support

For questions or issues:
- GitHub Issues
- Email: support@example.com

## 🎯 Roadmap

- [ ] User authentication
- [ ] Message history persistence
- [ ] File upload support
- [ ] Voice input
- [ ] Multi-language support
- [ ] Mobile app (React Native)

---

**Ajan Simit** - Powered by CrewAI 🤖✨

Made with ❤️ using Next.js and Tailwind CSS
