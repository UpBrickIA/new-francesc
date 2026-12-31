import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'
export const alt = 'Francesc — IA aplicada, de la idea al producto que funciona'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          backgroundColor: '#2a2a2a',
          color: '#ebd6a3',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundImage: 'linear-gradient(135deg, #c99456, #6d4a2f)',
              color: '#1c1c1c',
              fontSize: 40,
              fontWeight: 800,
              fontStyle: 'italic',
            }}
          >
            F
          </div>
          <div style={{ marginLeft: 22, fontSize: 32, fontWeight: 700, letterSpacing: 6 }}>
            FRANCESC
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 80, fontWeight: 800, letterSpacing: -2.5, lineHeight: 1.02 }}>
            IA aplicada,
          </div>
          <div
            style={{
              fontSize: 80,
              fontWeight: 700,
              fontStyle: 'italic',
              letterSpacing: -2,
              lineHeight: 1.02,
              color: '#d9b678',
            }}
          >
            de la idea al producto que funciona.
          </div>
        </div>

        <div style={{ display: 'flex', fontSize: 26, color: '#b8a078' }}>
          {'Estrategia de producto con IA  ·  Implementación y MLOps  ·  Asesoría inmobiliaria'}
        </div>
      </div>
    ),
    size,
  )
}
