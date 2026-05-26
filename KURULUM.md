# Ajan Simit - Kurulum Kılavuzu

## 🚀 Proje Hakkında

**Ajan Simit**, CrewAI yapay zeka ajanları ile güçlendirilmiş modern bir SaaS web platformudur. ChatGPT ve Emergent.sh'den ilham alınarak tasarlanmış, koyu temalı şık bir arayüze sahiptir.

## ✨ Özellikler

### 📱 Kullanıcı Arayüzü
- ✅ Modern koyu tema (Dark Mode) tasarım
- ✅ Responsive ve akıcı animasyonlar
- ✅ Sol sidebar menü sistemi
- ✅ Gerçek zamanlı chat arayüzü
- ✅ Yükleme durumu animasyonları

### 🧩 Modüller
1. **Sohbet Merkezi** - AI ajanları ile konuşma
2. **Video Fabrikası** - Video üretim modülü
3. **Araç Avcısı** - Araştırma ve analiz modülü

### 🛠️ Teknolojiler
- **Frontend**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + Shadcn/UI
- **Icons**: Lucide React
- **Backend**: FastAPI (entegrasyon hazır)
- **AI Engine**: CrewAI

## 📦 Kurulum Adımları

### 1. Gereksinimler
- Node.js 18+ (önerilen: Node.js 20)
- npm veya yarn paket yöneticisi
- Git

### 2. Projeyi İndirin
```bash
git clone <repo-url>
cd app
```

### 3. Bağımlılıkları Yükleyin
```bash
yarn install
# veya
npm install
```

### 4. Geliştirme Sunucusunu Başlatın
```bash
yarn dev
# veya
npm run dev
```

Uygulama otomatik olarak şu adreste açılacaktır:
- **Yerel**: http://localhost:3000
- **Network**: http://0.0.0.0:3000

### 5. Tarayıcıda Açın
Tarayıcınızda `http://localhost:3000` adresine giderek uygulamayı görüntüleyebilirsiniz.

## 🔧 FastAPI Backend Entegrasyonu

### Backend Bağlantısı İçin Düzenlemeler

Şu anda uygulama dummy (sahte) yanıtlar veriyor. Gerçek FastAPI backend'inizi bağlamak için:

#### 1. `/app/app/page.js` dosyasında `sendMessage` fonksiyonunu düzenleyin:

```javascript
const sendMessage = async () => {
  // ... mevcut kod ...
  
  try {
    // Gerçek FastAPI backend URL'inizi buraya ekleyin
    const response = await fetch('https://your-runpod-url.com/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer YOUR_API_KEY', // Gerekirse
      },
      body: JSON.stringify({
        message: input,
        module: activeModule,
        // CrewAI için gerekli diğer parametreler
      }),
    })
    
    const data = await response.json()
    
    const assistantMessage = {
      id: Date.now(),
      role: 'assistant',
      content: data.response // Backend'den gelen yanıt
    }
    
    setMessages(prev => [...prev, assistantMessage])
  } catch (error) {
    // ... hata yönetimi ...
  }
}
```

#### 2. Ortam Değişkenlerini Ayarlayın

`.env.local` dosyası oluşturun (proje kök dizininde):

```env
NEXT_PUBLIC_FASTAPI_URL=https://your-runpod-url.com
NEXT_PUBLIC_API_KEY=your_api_key_here
```

Sonra kodunuzda kullanın:

```javascript
const response = await fetch(`${process.env.NEXT_PUBLIC_FASTAPI_URL}/api/chat`, {
  // ...
})
```

## 📁 Proje Yapısı

```
/app
├── app/
│   ├── page.js              # Ana sayfa (Chat arayüzü)
│   ├── layout.js            # Root layout
│   ├── globals.css          # Global stiller
│   └── api/
│       └── [[...path]]/
│           └── route.js     # API route handler (dummy backend)
├── components/
│   └── ui/                  # Shadcn/UI bileşenleri
├── lib/
│   └── utils/               # Yardımcı fonksiyonlar
├── public/                  # Statik dosyalar
├── package.json             # Proje bağımlılıkları
└── tailwind.config.js       # Tailwind yapılandırması
```

## 🎨 Özelleştirme

### Renk Temasını Değiştirme

`/app/app/globals.css` dosyasındaki CSS değişkenlerini düzenleyin:

```css
.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  /* Diğer renkler... */
}
```

### Yeni Modül Ekleme

`/app/app/page.js` dosyasındaki `modules` dizisine yeni modül ekleyin:

```javascript
const modules = [
  { id: 'chat', name: 'Sohbet Merkezi', icon: MessageSquare },
  { id: 'video', name: 'Video Fabrikası', icon: Video },
  { id: 'tool', name: 'Araç Avcısı', icon: Search },
  { id: 'yeni', name: 'Yeni Modül', icon: YourIcon }, // Yeni modül
]
```

## 🚢 Production Build

Production için build almak:

```bash
yarn build
yarn start
```

## 🌐 Vercel'e Deploy Etme

1. Vercel hesabınıza giriş yapın
2. "New Project" butonuna tıklayın
3. GitHub repository'nizi bağlayın
4. Deploy butonuna basın

Vercel otomatik olarak:
- Projeyi build edecek
- Optimize edecek
- SSL sertifikası ekleyecek
- CDN üzerinden sunacak

## 📝 Geliştirme Notları

### Loading State Mesajları

Yükleme sırasında dönen mesajlar:
- "Ajanlar Düşünüyor..."
- "Araştırma Yapılıyor..."
- "Veriler Analiz Ediliyor..."
- "Yapay Zeka Çalışıyor..."

Bu mesajları değiştirmek için `/app/app/page.js` içindeki `loadingMessages` dizisini düzenleyin.

### API Endpoint

Dummy backend endpoint: `/api/chat`
- Method: POST
- Body: `{ message: string, module: string }`
- Response: `{ success: boolean, response: string }`

## 🐛 Sorun Giderme

### Port 3000 kullanımda hatası
```bash
# Farklı bir port kullanın
PORT=3001 yarn dev
```

### Bağımlılık hataları
```bash
# node_modules'ü silip yeniden yükleyin
rm -rf node_modules
yarn install
```

### Hot reload çalışmıyor
```bash
# .next klasörünü temizleyin
rm -rf .next
yarn dev
```

## 📞 Destek

Sorularınız için:
- GitHub Issues
- E-posta: support@example.com

## 📄 Lisans

MIT License

---

**Ajan Simit** - CrewAI ile güçlendirilmiş modern AI platformu 🤖✨
