import Link from 'next/link';

const collections = [
  { href: '/catalog', label: 'All Products' },
  { href: '/catalog', label: 'Jackets & Fleece' },
  { href: '/catalog', label: 'The Sock Program' },
  { href: '/catalog', label: 'Event Tees' },
];

const schoolLinks = [
  { href: '/schools', label: 'For Schools' },
  { href: '/schools#apply', label: 'Apply Now' },
  { href: '/schools#how-it-works', label: 'How It Works' },
];

const connectLinks = [
  { href: '#', label: 'Instagram' },
  { href: '#', label: 'Twitter / X' },
  { href: 'mailto:john@seasonsathletic.com', label: 'john@seasonsathletic.com' },
];

export default function Footer() {
  return (
    <footer style={{ background: '#3C1012', padding: '64px 48px 40px' }}>
      <div style={{
        maxWidth: 1280,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 40,
        marginBottom: 48,
      }}>
        {/* Brand */}
        <div style={{ gridColumn: 'span 1' }}>
          <p style={{
            fontFamily: "'Libre Baskerville', Georgia, serif",
            fontSize: 20,
            fontWeight: 700,
            color: '#F5EDD5',
            marginBottom: 8,
          }}>
            Seasons™
          </p>
          <p style={{
            fontFamily: "'Courier Prime', monospace",
            fontSize: 10,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#C8963C',
            marginBottom: 20,
          }}>
            School spirit, season after season.
          </p>
          <p style={{ fontSize: 13, color: 'rgba(245,237,213,0.45)', lineHeight: 1.65, maxWidth: 200 }}>
            Premium school spirit wear built for champions.
          </p>
        </div>

        {/* Collections */}
        <div>
          <p style={{
            fontFamily: "'Courier Prime', monospace",
            fontSize: 9,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#C8963C',
            marginBottom: 20,
          }}>
            Collections
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {collections.map(({ href, label }) => (
              <Link
                key={label}
                href={href}
                style={{ fontSize: 12, color: 'rgba(245,237,213,0.5)', textDecoration: 'none' }}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* Schools */}
        <div>
          <p style={{
            fontFamily: "'Courier Prime', monospace",
            fontSize: 9,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#C8963C',
            marginBottom: 20,
          }}>
            Schools
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {schoolLinks.map(({ href, label }) => (
              <Link
                key={label}
                href={href}
                style={{ fontSize: 12, color: 'rgba(245,237,213,0.5)', textDecoration: 'none' }}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* Connect */}
        <div>
          <p style={{
            fontFamily: "'Courier Prime', monospace",
            fontSize: 9,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#C8963C',
            marginBottom: 20,
          }}>
            Connect
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {connectLinks.map(({ href, label }) => (
              <a
                key={label}
                href={href}
                style={{ fontSize: 12, color: 'rgba(245,237,213,0.5)', textDecoration: 'none' }}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        maxWidth: 1280,
        margin: '0 auto',
        borderTop: '1px solid rgba(245,237,213,0.08)',
        paddingTop: 24,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 8,
      }}>
        <p style={{
          fontFamily: "'Courier Prime', monospace",
          fontSize: 10,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: 'rgba(245,237,213,0.25)',
        }}>
          © 2027 Seasons Athletic. All rights reserved.
        </p>
        <p style={{
          fontFamily: "'Courier Prime', monospace",
          fontSize: 10,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: 'rgba(245,237,213,0.25)',
        }}>
          New York
        </p>
      </div>
    </footer>
  );
}
