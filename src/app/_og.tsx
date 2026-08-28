import { personal } from '@/data/portfolio';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function buildOgElement() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '80px',
        backgroundColor: '#0b1326',
        backgroundImage:
          'radial-gradient(circle at 15% 25%, rgba(137, 206, 255, 0.22) 0%, rgba(11, 19, 38, 0) 55%), radial-gradient(circle at 85% 80%, rgba(60, 221, 199, 0.18) 0%, rgba(11, 19, 38, 0) 55%)',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          marginBottom: '36px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '72px',
            height: '72px',
            borderRadius: '16px',
            backgroundImage: 'linear-gradient(135deg, #89ceff 0%, #0089c3 100%)',
            color: '#00344d',
            fontSize: '28px',
            fontWeight: 700,
          }}
        >
          {personal.initials}
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: '22px',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#3cddc7',
          }}
        >
          The Precise Architect
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          fontSize: '64px',
          fontWeight: 700,
          color: '#dae2fd',
          letterSpacing: '-0.02em',
          lineHeight: 1.1,
        }}
      >
        {personal.name}
      </div>
      <div
        style={{
          display: 'flex',
          fontSize: '32px',
          fontWeight: 500,
          color: '#89ceff',
          marginTop: '20px',
        }}
      >
        {personal.title}
      </div>
      <div
        style={{
          display: 'flex',
          fontSize: '24px',
          color: '#c6c6cd',
          marginTop: '28px',
          maxWidth: '900px',
        }}
      >
        {personal.tagline}
      </div>
    </div>
  );
}
