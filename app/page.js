'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  MessageSquare, 
  Video, 
  Search, 
  Settings, 
  Send, 
  Loader2,
  Sparkles,
  User
} from 'lucide-react'

const modules = [
  { id: 'chat', name: 'Sohbet Merkezi', icon: MessageSquare },
  { id: 'video', name: 'Video Fabrikası', icon: Video },
  { id: 'tool', name: 'Araç Avcısı', icon: Search },
]

export default function App() {
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      role: 'assistant', 
      content: 'Merhaba! Ben Ajan Simit asistanınızım. Size nasıl yardımcı olabilirim?' 
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [loadingText, setLoadingText] = useState('')
  const [activeModule, setActiveModule] = useState('chat')
  const scrollRef = useRef(null)

  const loadingMessages = [
    'Ajanlar Düşünüyor...',
    'Araştırma Yapılıyor...',
    'Veriler Analiz Ediliyor...',
    'Yapay Zeka Çalışıyor...'
  ]

  useEffect(() => {
    if (isLoading) {
      let index = 0
      const interval = setInterval(() => {
        setLoadingText(loadingMessages[index])
        index = (index + 1) % loadingMessages.length
      }, 2000)
      return () => clearInterval(interval)
    }
  }, [isLoading])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isLoading])

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: input
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)
    setLoadingText(loadingMessages[0])

    try {
      // Dummy FastAPI backend call skeleton
      // Bu kısmı gerçek backend URL'iniz ile değiştireceksiniz
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: input,
          module: activeModule,
          // RunPod Serverless için gerekli diğer parametreler
        }),
      })

      // Şimdilik dummy response
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      const assistantMessage = {
        id: Date.now(),
        role: 'assistant',
        content: `Bu "${userMessage.content}" mesajınıza bir yanıt. Gerçek backend bağlantısı yapıldığında burada CrewAI ajanlarından gelen yanıt görünecek.`
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Backend iletişim hatası:', error)
      const errorMessage = {
        id: Date.now(),
        role: 'assistant',
        content: 'Üzgünüm, bir hata oluştu. Lütfen tekrar deneyin.'
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
      setLoadingText('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-gray-100">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-800 bg-gray-950/50 backdrop-blur-xl flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Ajan Simit
              </h1>
              <p className="text-xs text-gray-500">AI Agent Platform</p>
            </div>
          </div>
        </div>

        {/* Modules */}
        <div className="flex-1 p-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-3">
              Modüller
            </p>
            {modules.map((module) => {
              const Icon = module.icon
              return (
                <button
                  key={module.id}
                  onClick={() => setActiveModule(module.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                    activeModule === module.id
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                      : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{module.name}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* User Profile */}
        <div className="p-4 border-t border-gray-800">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800/50 transition-colors cursor-pointer">
            <Avatar className="w-9 h-9 ring-2 ring-gray-700">
              <AvatarImage src="" />
              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600">
                <User className="w-5 h-5" />
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Kullanıcı</p>
              <p className="text-xs text-gray-500 truncate">user@example.com</p>
            </div>
            <Button variant="ghost" size="icon" className="w-8 h-8 text-gray-400 hover:text-gray-200">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 border-b border-gray-800 bg-gray-950/50 backdrop-blur-xl px-6 flex items-center">
          <div>
            <h2 className="text-lg font-semibold">
              {modules.find(m => m.id === activeModule)?.name}
            </h2>
            <p className="text-xs text-gray-500">CrewAI ile güçlendirilmiştir</p>
          </div>
        </header>

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-6" ref={scrollRef}>
          <div className="max-w-4xl mx-auto space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-4 ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {message.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-5 py-3 ${
                    message.role === 'user'
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                      : 'bg-gray-800/80 backdrop-blur text-gray-100 border border-gray-700/50'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {message.content}
                  </p>
                </div>
                {message.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-white" />
                  </div>
                )}
              </div>
            ))}

            {/* Loading State */}
            {isLoading && (
              <div className="flex gap-4 justify-start">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div className="bg-gray-800/80 backdrop-blur rounded-2xl px-5 py-3 border border-gray-700/50">
                  <div className="flex items-center gap-3">
                    <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
                    <span className="text-sm text-gray-300">{loadingText}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="border-t border-gray-800 bg-gray-950/50 backdrop-blur-xl p-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-3 items-end">
              <div className="flex-1 relative">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Mesajınızı buraya yazın..."
                  disabled={isLoading}
                  className="h-12 bg-gray-900/50 border-gray-700 focus:border-blue-500 focus:ring-blue-500/50 pr-12 rounded-xl text-gray-100 placeholder:text-gray-500"
                />
              </div>
              <Button
                onClick={sendMessage}
                disabled={!input.trim() || isLoading}
                size="lg"
                className="h-12 px-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/50 rounded-xl"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Gönder
                  </>
                )}
              </Button>
            </div>
            <p className="text-xs text-gray-600 text-center mt-3">
              Ajan Simit, CrewAI ajanları ile güçlendirilmiştir • FastAPI Backend
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}