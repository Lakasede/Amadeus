import { NextResponse } from 'next/server'

// Dummy backend endpoint - gerçek FastAPI backend'e bağlanacak
export async function POST(request) {
  try {
    const body = await request.json()
    const { message, module } = body

    console.log('Received message:', message)
    console.log('Active module:', module)

    // Burada gerçek FastAPI backend'e istek atılacak
    // Örnek: const response = await fetch('YOUR_FASTAPI_URL/chat', { ... })
    
    // Şimdilik dummy response
    await new Promise(resolve => setTimeout(resolve, 2000))

    return NextResponse.json({
      success: true,
      response: `Backend yanıtı: "${message}" mesajınız alındı. CrewAI ajanları çalışıyor...`,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { success: false, error: 'Sunucu hatası' },
      { status: 500 }
    )
  }
}

// Health check endpoint
export async function GET() {
  return NextResponse.json({ 
    status: 'ok', 
    message: 'Ajan Simit Backend is running',
    timestamp: new Date().toISOString()
  })
}