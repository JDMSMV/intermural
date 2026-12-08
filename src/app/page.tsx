import type { Metadata } from 'next'
import Link from 'next/link'
import { getFeaturedProducts } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Seasons — School spirit, season after season.',
  description: 'American sportswear through the lens of school spirit.',
}

export default function HomePage() {
  const featured = getFeaturedProducts().slice(0, 4)

  return (
    <div style={{ fontFamily: "'Libre Baskerville', Georgia, serif" }}>

      {/* HERO */}
      <section style={{
        background: '#3C1012',
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '100px 48px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/images/hero-1.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.12,
        }} />
        <div style={{ position: 'relative', maxWidth: 700 }}>
          <p style={{
            fontFamily: "'Courier Prime', monospace",
            fontSize: 10,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: '#C8963C',
            marginBottom: 24,
          }}>
            School spirit · Season after season
          </p>
          <h1 style={{
            fontFamily: "'Libre Baskerville', serif",
            fontSize: 'clamp(40px, 6vw, 80px)',
            fontStyle: 'italic',
            fontWeight: 700,
            color: '#F5EDD5',
            lineHeight: 1.1,
            marginBottom: 24,
            letterSpacing: '-0.02em',
          }}>
            School spirit,<br />season after season.
          </h1>
          <p style={{
            fontSize: 16,
            color: '#F5EDD580',
            maxWidth: 480,
            lineHeight: 1.7,
            marginBottom: 40,
          }}>
            American sportswear through the lens of school spirit.
          </p>
          <Link href="/catalog" style={{
            display: 'inline-block',
            border: '1px solid #F5EDD5',
            color: '#F5EDD5',
            padding: '14px 32px',
            fontFamily: "'Courier Prime', monospace",
            fontSize: 11,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            textDecoration: 'none',
          }}>
            Shop the Collection →
          </Link>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section id="philosophy" style={{ background: '#F0E8DB', padding: '100px 48px' }}>
        <div style={{
          maxWidth: 1100,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 80,
          alignItems: 'center',
        }}>
          <div>
            <p style={{
              fontFamily: "'Courier Prime', monospace",
              fontSize: 10,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: '#8B1A1A',
              marginBottom: 20,
            }}>
              Our Point of View
            </p>
            <h2 style={{
              fontFamily: "'Libre Baskerville', serif",
              fontSize: 'clamp(28px, 3.5vw, 46px)',
              fontWeight: 700,
              color: '#3C1012',
              lineHeight: 1.15,
              marginBottom: 0,
            }}>
              American sportswear started in the locker room.
            </h2>
          </div>
          <div>
            <p style={{ fontSize: 17, color: '#1A1008', lineHeight: 1.75, marginBottom: 20 }}>
              The track hoodie. The varsity crew. The rugby stripe. The felt numeral. Most icons of American style were school kit first.
            </p>
            <p style={{ fontSize: 17, color: '#1A100890', lineHeight: 1.75 }}>
              Seasons takes your school back to that source — apparel in line with the education and experiences you provide for your students and families.
            </p>
          </div>
        </div>
      </section>

      {/* THE IDEA */}
      <section style={{ background: '#1A2744', padding: '100px 48px', textAlign: 'center' }}>
        <p style={{
          fontFamily: "'Courier Prime', monospace",
          fontSize: 10,
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: '#C8963C',
          marginBottom: 32,
        }}>
          The Idea
        </p>
        <blockquote style={{
          fontFamily: "'Libre Baskerville', serif",
          fontSize: 'clamp(24px, 4vw, 52px)',
          fontStyle: 'italic',
          color: '#F5EDD5',
          maxWidth: 800,
          margin: '0 auto',
          lineHeight: 1.3,
          fontWeight: 400,
        }}>
          &ldquo;Make the piece a student keeps for thirty years, not the one they toss in three.&rdquo;
        </blockquote>
      </section>

      {/* FEATURED PRODUCTS */}
      <section style={{ background: '#F0E8DB', padding: '100px 48px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: 56,
          }}>
            <div>
              <p style={{
                fontFamily: "'Courier Prime', monospace",
                fontSize: 10,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: '#8B1A1A',
                marginBottom: 12,
              }}>
                The Collection
              </p>
              <h2 style={{
                fontFamily: "'Libre Baskerville', serif",
                fontSize: 36,
                fontWeight: 700,
                color: '#3C1012',
                margin: 0,
              }}>
                Varsity hits. Heritage craft.
              </h2>
            </div>
            <Link href="/catalog" style={{
              fontFamily: "'Courier Prime', monospace",
              fontSize: 11,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#3C1012',
              textDecoration: 'none',
              borderBottom: '1px solid #3C1012',
              paddingBottom: 2,
            }}>
              View All →
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
            {featured.map(p => (
              <Link
                key={p.sku}
                href={`/products/${p.slug}`}
                style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
              >
                <div style={{ background: '#1A1008', aspectRatio: '3/4', marginBottom: 16, overflow: 'hidden' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image || `https://placehold.co/600x800/1A1008/C8963C?text=${encodeURIComponent(p.shortName)}`}
                    alt={p.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <p style={{
                  fontFamily: "'Courier Prime', monospace",
                  fontSize: 11,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#1A1008',
                  marginBottom: 4,
                }}>{p.name}</p>
                <p style={{ fontSize: 13, color: '#1A100870' }}>From ${p.price.toLocaleString()}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* QUALITY */}
      <section style={{ background: '#1E3B2F', padding: '100px 48px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <p style={{
            fontFamily: "'Courier Prime', monospace",
            fontSize: 10,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: '#C8963C',
            marginBottom: 56,
            textAlign: 'center',
          }}>
            Built to Last
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 60 }}>
            {([
              { n: '01', title: 'Heritage Craft', body: 'Tackle twill, chain stitch, flock and felt numerals. True collegiate lettering.' },
              { n: '02', title: 'Premium Materials', body: 'Heavyweight fabrics. Stitched and applied graphics. Built to wash, wear and age well.' },
              { n: '03', title: 'Archival Design', body: "Each collection built from your school's own history: crests, mascots, yearbooks, old uniforms." },
            ] as { n: string; title: string; body: string }[]).map(({ n, title, body }) => (
              <div key={n}>
                <p style={{
                  fontFamily: "'Courier Prime', monospace",
                  fontSize: 28,
                  fontWeight: 700,
                  color: '#C8963C',
                  marginBottom: 20,
                }}>{n}</p>
                <div style={{ width: 48, height: 1, background: '#C8963C', marginBottom: 20 }} />
                <h3 style={{
                  fontFamily: "'Libre Baskerville', serif",
                  fontSize: 20,
                  fontWeight: 700,
                  color: '#F5EDD5',
                  marginBottom: 12,
                }}>{title}</h3>
                <p style={{ fontSize: 15, color: '#F5EDD570', lineHeight: 1.7 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
