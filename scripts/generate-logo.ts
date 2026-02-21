import { GoogleGenAI } from '@google/genai'
import * as fs from 'fs'
import * as path from 'path'

const GEMINI_API_KEY = 'AIzaSyDYG-cxmrQA-gJwMpo7iEkJXg_7clDNdos'
const CF_AI_GATEWAY_URL = 'https://gateway.ai.cloudflare.com/v1/ff1dfe20db3018a1883f08d1174be09d/virtual-fit/google-ai-studio'

async function generateLogo() {
  console.log('🎨 경기금속 철거 회사 로고 생성 중...')

  const genAI = new GoogleGenAI({
    apiKey: GEMINI_API_KEY,
    httpOptions: {
      baseUrl: CF_AI_GATEWAY_URL
    }
  })

  const prompt = `
Create a professional company logo for "경기금속" (Gyeonggi Metal), a demolition and metal scrap company.

Design requirements:
- Modern, bold, and professional design
- Incorporate metal/demolition imagery (building silhouette, crane, metal beams, or wrecking ball)
- Color scheme: Orange (#f97316) as primary color, dark gray/black as secondary
- Include Korean text "경기금속" in bold sans-serif font
- Include English subtitle "DEMOLITION & METAL" in smaller font
- Clean, memorable design that works well on both light and dark backgrounds
- Square aspect ratio suitable for website header
- Professional and trustworthy appearance
- Industrial aesthetic

Style: Modern, minimalist, professional corporate logo
  `.trim()

  try {
    const response = await genAI.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: prompt,
      config: {
        imageConfig: {
          aspectRatio: '1:1',
          imageSize: '2K',
        },
      },
    })

    const parts = response.candidates?.[0]?.content?.parts || []

    for (const part of parts) {
      if (part.inlineData?.data) {
        const imageData = part.inlineData.data

        // Save logo to public directory
        const publicDir = path.join(process.cwd(), 'public')
        if (!fs.existsSync(publicDir)) {
          fs.mkdirSync(publicDir, { recursive: true })
        }

        const logoPath = path.join(publicDir, 'logo.png')
        const imageBuffer = Buffer.from(imageData, 'base64')
        fs.writeFileSync(logoPath, imageBuffer)

        console.log('✅ 로고 이미지가 생성되었습니다!')
        console.log('📁 저장 위치: public/logo.png')
        console.log('🌐 웹에서 접근: /logo.png')
        return
      }
    }

    console.error('❌ 이미지 생성 실패: 응답에 이미지가 없습니다.')
    process.exit(1)
  } catch (error) {
    console.error('❌ 에러 발생:', error)
    process.exit(1)
  }
}

generateLogo()
