import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get('title') ?? 'AgrCalcIndia';
  const subtitle = searchParams.get('subtitle') ?? 'Free Agriculture Calculators for Indian Farmers';
  const type = searchParams.get('type') ?? 'default'; // tool | state | article | default

  const bgColor = type === 'tool' ? '#1B4D3E' : type === 'state' ? '#2E5827' : type === 'article' ? '#1A3A5C' : '#1B4D3E';

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          backgroundColor: bgColor,
          padding: '64px',
          fontFamily: 'system-ui, sans-serif',
          position: 'relative',
        }}
      >
        {/* Grid background */}
        <div
          style={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
        {/* Logo row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '48px' }}>
          <div style={{
            width: '56px', height: '56px', borderRadius: '12px',
            backgroundColor: '#4CAF50', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ fontSize: '28px' }}>🌱</div>
          </div>
          <div style={{ color: 'white', fontSize: '28px', fontWeight: '700' }}>
            AgrCalcIndia
          </div>
        </div>

        {/* Type badge */}
        <div style={{
          display: 'flex', alignItems: 'center', marginBottom: '24px',
          backgroundColor: 'rgba(255,255,255,0.15)',
          borderRadius: '999px', padding: '8px 20px', width: 'fit-content',
        }}>
          <div style={{ color: '#C8F7C5', fontSize: '16px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>
            {type === 'tool' ? '🔧 Calculator Tool' : type === 'state' ? '📍 State Guide' : type === 'article' ? '📝 Article' : '🌾 Agriculture Platform'}
          </div>
        </div>

        {/* Title */}
        <div style={{
          color: 'white', fontSize: '52px', fontWeight: '800',
          lineHeight: '1.15', flex: 1, marginBottom: '32px',
          textShadow: '0 2px 8px rgba(0,0,0,0.3)',
        }}>
          {title.length > 70 ? title.substring(0, 67) + '...' : title}
        </div>

        {/* Subtitle */}
        <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '24px', lineHeight: '1.4', marginBottom: '48px' }}>
          {subtitle.length > 100 ? subtitle.substring(0, 97) + '...' : subtitle}
        </div>

        {/* Footer bar */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '24px',
        }}>
          <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '18px' }}>AgrCalcIndia.com</div>
          <div style={{
            display: 'flex', gap: '12px', color: 'rgba(255,255,255,0.7)', fontSize: '16px',
          }}>
            <span>🌾 100+ Tools</span>
            <span>•</span>
            <span>🗺️ 20 States</span>
            <span>•</span>
            <span>🌐 9 Languages</span>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
