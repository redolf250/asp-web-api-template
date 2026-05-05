import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Moon, Sun, ArrowRight } from 'lucide-react'
import { useTheme } from '@/context/theme-provider'

// ── hooks ─────────────────────────────────────────────────────────────────────
function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, visible }
}

function useCounter(end: number, active: boolean, duration = 1600) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!active) return
    const startTime = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setVal(Math.floor(ease * end))
      if (progress < 1) requestAnimationFrame(tick)
      else setVal(end)
    }
    requestAnimationFrame(tick)
  }, [active, end, duration])
  return val
}

// ── theme tokens ──────────────────────────────────────────────────────────────
function getTokens(dark: boolean) {
  return dark ? {
    // Dark: deep navy / blue-black theme (from old code)
    bg: '#0b0f17',
    bgAlt: '#111827',
    bgCard: '#161d2b',
    bgGlass: 'rgba(255,255,255,0.03)',
    border: 'rgba(255,255,255,0.08)',
    borderStrong: 'rgba(255,255,255,0.14)',
    borderAccent: 'rgba(255,255,255,0.14)',
    text: '#f1f5f9',
    textSub: 'rgba(255,255,255,0.5)',
    textMuted: 'rgba(255,255,255,0.3)',
    navBg: 'rgba(11,15,23,0.92)',
    accent: '#ffffff',
    accentDark: '#d4d4d4',
    accentText: '#0b0f17',
    accentBg: 'rgba(255,255,255,0.07)',
    accentBgStrong: 'rgba(255,255,255,0.12)',
    danger: '#f87171',
    dangerBg: 'rgba(248,113,113,0.1)',
    warning: '#fbbf24',
    pillBg: 'rgba(255,255,255,0.07)',
    pillBorder: 'rgba(255,255,255,0.14)',
    pillText: 'rgba(241,245,249,0.7)',
    mockShadow: '0 40px 120px rgba(0,0,0,0.5)',
    sectionGradient: 'linear-gradient(180deg, #0b0f17 0%, #111827 100%)',
    heroGlow: 'radial-gradient(ellipse 60% 50% at 20% 40%, rgba(15,23,42,0.4) 0%, transparent 70%)',
    footerBg: '#070a10',
    scrolledNav: 'rgba(11,15,23,0.95)',
    gridLine: 'rgba(255,255,255,0.025)',
    tagBg: 'rgba(255,255,255,0.05)',
    tagBorder: 'rgba(255,255,255,0.08)',
    tagText: 'rgba(241,245,249,0.45)',
    cardHoverBg: '#1e2840',
    cardHoverBorder: 'rgba(255,255,255,0.2)',
    statNumColor: '#f1f5f9',
    ctaBg: '#0f172a',
    ctaText: '#fff',
    ctaTextSub: 'rgba(255,255,255,0.7)',
    ctaEyebrow: 'rgba(255,255,255,0.4)',
    ctaEyebrowBg: 'rgba(255,255,255,0.08)',
    ctaBtnPrimary: '#fff',
    ctaBtnPrimaryText: '#0f172a',
    ctaBtnOutlineBorder: 'rgba(255,255,255,0.3)',
    ctaBtnOutlineText: 'rgba(255,255,255,0.8)',
    ctaBtnOutlineBorderHov: 'rgba(255,255,255,0.6)',
    ctaBtnOutlineTextHov: '#fff',
  } : {
    // Light mode stays the same
    bg: '#fafafa',
    bgAlt: '#ffffff',
    bgCard: '#ffffff',
    bgGlass: 'rgba(255,255,255,0.85)',
    border: '#e8e8e8',
    borderStrong: '#c4c4c4',
    borderAccent: 'rgba(15,15,15,0.3)',
    text: '#0f0f0f',
    textSub: '#525252',
    textMuted: '#a3a3a3',
    navBg: 'rgba(250,250,250,0.92)',
    accent: '#0f0f0f',
    accentDark: '#2a2a2a',
    accentText: '#ffffff',
    accentBg: 'rgba(15,15,15,0.06)',
    accentBgStrong: 'rgba(15,15,15,0.1)',
    danger: '#dc2626',
    dangerBg: 'rgba(220,38,38,0.07)',
    warning: '#d97706',
    pillBg: 'rgba(15,15,15,0.05)',
    pillBorder: 'rgba(15,15,15,0.12)',
    pillText: '#525252',
    mockShadow: '0 40px 100px rgba(0,0,0,0.08)',
    sectionGradient: 'linear-gradient(180deg, #fafafa 0%, #ffffff 100%)',
    heroGlow: 'radial-gradient(ellipse 70% 45% at 50% 0%, rgba(0,0,0,0.03) 0%, transparent 65%)',
    footerBg: '#f4f4f4',
    scrolledNav: 'rgba(250,250,250,0.96)',
    gridLine: 'rgba(0,0,0,0.03)',
    tagBg: '#f4f4f4',
    tagBorder: '#e8e8e8',
    tagText: '#737373',
    cardHoverBg: 'rgba(15,15,15,0.02)',
    cardHoverBorder: 'rgba(15,15,15,0.22)',
    statNumColor: '#0f0f0f',
    ctaBg: '#f1f5f9',
    ctaText: '#0f172a',
    ctaTextSub: '#475569',
    ctaEyebrow: '#64748b',
    ctaEyebrowBg: '#e2e8f0',
    ctaBtnPrimary: '#0f172a',
    ctaBtnPrimaryText: '#fff',
    ctaBtnOutlineBorder: '#cbd5e1',
    ctaBtnOutlineText: '#475569',
    ctaBtnOutlineBorderHov: '#94a3b8',
    ctaBtnOutlineTextHov: '#0f172a',
  }
}

// ── sparkline ─────────────────────────────────────────────────────────────────
function Sparkline({ data, color, fill }: { data: number[]; color: string; fill?: string }) {
  const w = 90, h = 32
  const min = Math.min(...data), max = Math.max(...data)
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - ((v - min) / (max - min || 1)) * (h - 6) - 3
    return `${x},${y}`
  })
  const areaPath = `M${pts[0]} ${pts.slice(1).map(p => `L${p}`).join(' ')} L${w},${h} L0,${h} Z`
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill='none' style={{ overflow: 'visible' }}>
      {fill && <path d={areaPath} fill={fill} opacity='0.12' />}
      <polyline points={pts.join(' ')} stroke={color} strokeWidth='1.8' strokeLinejoin='round' strokeLinecap='round' />
    </svg>
  )
}

// ── dashboard mockup ──────────────────────────────────────────────────────────
function DashboardMockup({ dark }: { dark: boolean }) {
  const rev = [30, 45, 38, 60, 48, 72, 55, 80, 62, 88, 74, 98]
  const exp = [22, 28, 26, 35, 30, 40, 33, 45, 36, 50, 42, 54]
  const [show, setShow] = useState(false)
  const [activeBar, setActiveBar] = useState(11)
  useEffect(() => { const t = setTimeout(() => setShow(true), 500); return () => clearTimeout(t) }, [])

const c = {
    bg: dark ? '#161d2b' : '#ffffff',
    bgAlt: dark ? '#1e2840' : '#f8f8f8',
    border: dark ? 'rgba(255,255,255,0.08)' : '#e8e8e8',
    text: dark ? '#f1f5f9' : '#0f0f0f',
    textSub: dark ? 'rgba(255,255,255,0.5)' : '#525252',
    textMuted: dark ? 'rgba(255,255,255,0.3)' : '#a3a3a3',
    accent: dark ? '#ffffff' : '#0f0f0f',
    accentBg: dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,15,15,0.06)',
    danger: dark ? '#f87171' : '#dc2626',
    rowEven: dark ? '#161d2b' : '#ffffff',
    rowOdd: dark ? '#1e2840' : '#f8f8f8',
    rowBorder: dark ? 'rgba(255,255,255,0.05)' : '#f0f0f0',
    barDefault: dark ? 'rgba(255,255,255,0.12)' : '#ebebeb',
    barActive: dark ? '#ffffff' : '#0f0f0f',
    tagBg: dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,15,15,0.07)',
    tagText: dark ? 'rgba(241,245,249,0.7)' : '#525252',
  }

  const rows = [
    { name: 'Paracetamol 500mg', qty: 240, status: 'In Stock', color: dark ? '#a3a3a3' : '#525252', pct: 100 },
    { name: 'Amoxicillin 250mg', qty: 18, status: 'Low Stock', color: '#d97706', pct: 8 },
    { name: 'Metformin 850mg', qty: 0, status: 'Out of Stock', color: '#dc2626', pct: 0 },
    { name: 'Lisinopril 10mg', qty: 156, status: 'In Stock', color: dark ? '#a3a3a3' : '#525252', pct: 65 },
  ]

  const metrics = [
    { label: 'Revenue', val: 'GHS 42,800', chg: '+18.4%', up: true, data: rev, color: c.accent },
    { label: 'Expenses', val: 'GHS 11,200', chg: '-3.1%', up: false, data: exp, color: c.danger },
    { label: 'Net Profit', val: 'GHS 31,600', chg: '+22.7%', up: true, data: rev.map(v => v * 0.7), color: dark ? '#d4d4d4' : '#404040' },
  ]

  return (
    <div style={{
      background: c.bg, border: `1px solid ${c.border}`, borderRadius: 18,
      overflow: 'hidden', width: '100%', maxWidth: 500,
      boxShadow: dark ? '0 40px 120px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.05)' : '0 40px 100px rgba(0,0,0,0.09)',
    }}>
      {/* chrome bar */}
      <div style={{ background: '#0a0a0a', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
        {['#ff5f57', '#ffbd2e', '#28c840'].map(cl => (
          <div key={cl} style={{ width: 10, height: 10, borderRadius: '50%', background: cl }} />
        ))}
        <div style={{ flex: 1, background: 'rgba(255,255,255,0.07)', borderRadius: 6, height: 20, marginLeft: 8, display: 'flex', alignItems: 'center', paddingLeft: 10, gap: 4 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#28c840', flexShrink: 0 }} />
          <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', letterSpacing: 0.5 }}>bizboard.gh/dashboard</span>
        </div>
      </div>

      {/* sidebar + content */}
      <div style={{ display: 'flex', height: 440 }}>
        {/* mini sidebar */}
        <div style={{ width: 44, background: dark ? '#0d0d0d' : '#f4f4f4', borderRight: `1px solid ${c.border}`, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 16, gap: 16 }}>
          {['📊', '💊', '🧾', '⚙️'].map((ic, i) => (
            <div key={i} style={{ width: 28, height: 28, borderRadius: 8, background: i === 0 ? c.accentBg : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, cursor: 'pointer', opacity: i === 0 ? 1 : 0.4 }}>
              {ic}
            </div>
          ))}
        </div>

        <div style={{ flex: 1, overflow: 'hidden', padding: '14px 14px 10px' }}>
          {/* header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: c.text }}>Dashboard</div>
              <div style={{ fontSize: 10, color: c.textMuted }}>November 2024</div>
            </div>
            <div style={{ fontSize: 9, background: c.tagBg, color: c.tagText, padding: '3px 9px', borderRadius: 20, fontWeight: 700, letterSpacing: 0.5 }}>● LIVE</div>
          </div>

          {/* metric cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 12 }}>
            {metrics.map((m, i) => (
              <div key={i} style={{
                background: c.bgAlt, border: `1px solid ${c.border}`, borderRadius: 10, padding: '10px 10px 8px',
                transition: `opacity 0.5s ${i * 100}ms, transform 0.5s ${i * 100}ms`,
                opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(8px)',
              }}>
                <div style={{ fontSize: 8.5, color: c.textMuted, letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 4 }}>{m.label}</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: c.text, marginBottom: 6 }}>{m.val}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                  <span style={{ fontSize: 9, color: m.up ? '#16a34a' : c.danger, fontWeight: 700 }}>{m.chg}</span>
                  <Sparkline data={m.data} color={m.color} fill={m.color} />
                </div>
              </div>
            ))}
          </div>

          {/* inventory */}
          <div style={{ border: `1px solid ${c.border}`, borderRadius: 10, overflow: 'hidden', marginBottom: 10 }}>
            <div style={{ padding: '8px 12px', borderBottom: `1px solid ${c.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: c.bgAlt }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: c.text }}>Inventory Status</span>
              <span style={{ fontSize: 8.5, color: c.textMuted }}>4 items shown</span>
            </div>
            {rows.map((row, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '7px 12px', borderBottom: i < rows.length - 1 ? `1px solid ${c.rowBorder}` : 'none',
                background: i % 2 === 0 ? c.rowEven : c.rowOdd,
                transition: `opacity 0.5s ${200 + i * 70}ms, transform 0.5s ${200 + i * 70}ms`,
                opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(6px)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <div style={{ width: 5, height: 5, borderRadius: '50%', background: row.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 10.5, color: c.text }}>{row.name}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 40, height: 3, background: c.barDefault, borderRadius: 2 }}>
                    <div style={{ width: `${row.pct}%`, height: '100%', background: row.color, borderRadius: 2 }} />
                  </div>
                  <span style={{ fontSize: 9, padding: '2px 7px', borderRadius: 20, background: `${row.color}18`, color: row.color, fontWeight: 700 }}>{row.status}</span>
                </div>
              </div>
            ))}
          </div>

          {/* bar chart */}
          <div style={{ background: c.bgAlt, border: `1px solid ${c.border}`, borderRadius: 10, padding: '10px 12px' }}>
            <div style={{ fontSize: 8.5, color: c.textMuted, marginBottom: 8, letterSpacing: 0.8, textTransform: 'uppercase' }}>Monthly Sales (GHS '000)</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 32 }}>
              {[45, 62, 38, 70, 55, 80, 65, 90, 72, 85, 78, 95].map((v, i) => (
                <div
                  key={i}
                  onMouseEnter={() => setActiveBar(i)}
                  style={{
                    flex: 1, height: `${(v / 95) * 100}%`,
                    background: i === activeBar ? c.barActive : c.barDefault,
                    borderRadius: '3px 3px 0 0',
                    cursor: 'pointer',
                    transition: 'background 0.15s, height 0.15s',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── feature card ──────────────────────────────────────────────────────────────
function FeatureCard({ icon, title, desc, delay, t }: {
  icon: string; title: string; desc: string; delay: number; t: ReturnType<typeof getTokens>
}) {
  const { ref, visible } = useInView()
  const [hov, setHov] = useState(false)
  return (
    <div
      ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? t.cardHoverBg : t.bgCard,
        border: `1px solid ${hov ? t.cardHoverBorder : t.border}`,
        borderRadius: 16, padding: '28px 24px',
        transition: `opacity 0.6s ${delay}ms, transform 0.6s ${delay}ms, background 0.2s, border-color 0.2s, box-shadow 0.2s`,
        opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(28px)',
        boxShadow: hov ? `0 12px 40px ${t.accentBgStrong}` : 'none',
        cursor: 'default', position: 'relative', overflow: 'hidden',
      }}
    >
      {hov && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 2,
          background: `linear-gradient(90deg, transparent, ${t.accent}, transparent)`,
          borderRadius: '16px 16px 0 0',
        }} />
      )}
      <div style={{
        width: 48, height: 48, borderRadius: 14,
        background: t.accentBg, display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        fontSize: 24, marginBottom: 18, border: `1px solid ${t.pillBorder}`,
      }}>{icon}</div>
      <div style={{ fontSize: 15, fontWeight: 700, color: t.text, marginBottom: 8, letterSpacing: -0.2 }}>{title}</div>
      <div style={{ fontSize: 13.5, color: t.textSub, lineHeight: 1.75 }}>{desc}</div>
    </div>
  )
}

// ── stat card ─────────────────────────────────────────────────────────────────
function StatCard({ label, end, suffix, desc, delay, t }: {
  label: string; end: number; suffix: string; desc: string; delay: number; t: ReturnType<typeof getTokens>
}) {
  const { ref, visible } = useInView(0.2)
  const val = useCounter(end, visible)
  return (
    <div ref={ref} style={{
      padding: '40px 24px', textAlign: 'center',
      borderRight: `1px solid ${t.border}`,
      transition: `opacity 0.6s ${delay}ms, transform 0.6s ${delay}ms`,
      opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)',
    }}>
      <div style={{
        fontSize: 44, fontWeight: 800, letterSpacing: -2,
        fontFamily: "'Plus Jakarta Sans', 'Syne', sans-serif",
        color: t.statNumColor, lineHeight: 1,
      }}>
        {val.toLocaleString()}{suffix}
      </div>
      <div style={{ fontSize: 14, fontWeight: 700, color: t.text, marginTop: 12, marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 12.5, color: t.textMuted, lineHeight: 1.5 }}>{desc}</div>
    </div>
  )
}

// ── testimonial ───────────────────────────────────────────────────────────────
function Testimonial({ quote, name, role, initials, delay, t }: {
  quote: string; name: string; role: string; initials: string; delay: number; t: ReturnType<typeof getTokens>
}) {
  const { ref, visible } = useInView()
  return (
    <div ref={ref} style={{
      background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 18, padding: '32px 28px',
      transition: `opacity 0.6s ${delay}ms, transform 0.6s ${delay}ms`,
      opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(24px)',
      position: 'relative',
    }}>
      <div style={{
        position: 'absolute', top: 20, right: 24, fontSize: 64,
        color: t.accentBg, fontFamily: 'Georgia, serif', lineHeight: 1, userSelect: 'none',
      }}>"</div>
      <div style={{ display: 'flex', gap: 2, marginBottom: 20 }}>
        {[1,2,3,4,5].map(s => <span key={s} style={{ fontSize: 13, color: '#f59e0b' }}>★</span>)}
      </div>
      <p style={{ fontSize: 14.5, color: t.text, lineHeight: 1.8, marginBottom: 24, fontStyle: 'normal', position: 'relative', zIndex: 1 }}>
        "{quote}"
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          background: t.accent,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11.5, fontWeight: 700, color: t.accentText, flexShrink: 0,
        }}>{initials}</div>
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: t.text }}>{name}</div>
          <div style={{ fontSize: 12, color: t.textMuted }}>{role}</div>
        </div>
      </div>
    </div>
  )
}

// ── section head ──────────────────────────────────────────────────────────────
function SectionHead({ eyebrow, title, sub, t, center = true }: {
  eyebrow: string; title: React.ReactNode; sub: string; t: ReturnType<typeof getTokens>; center?: boolean
}) {
  const { ref, visible } = useInView()
  return (
    <div ref={ref} style={{
      textAlign: center ? 'center' : 'left', marginBottom: 64,
      transition: 'opacity 0.6s, transform 0.6s',
      opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)',
    }}>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        fontSize: 11, letterSpacing: 2, color: t.pillText, fontWeight: 700,
        background: t.pillBg, padding: '5px 14px', borderRadius: 20, marginBottom: 18,
        textTransform: 'uppercase', border: `1px solid ${t.pillBorder}`,
      }}>{eyebrow}</div>
      <h2 style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800,
        letterSpacing: -1, color: t.text, lineHeight: 1.15, marginBottom: 18,
      }}>{title}</h2>
      <p style={{
        fontSize: 16, color: t.textSub, maxWidth: center ? 520 : 480,
        margin: center ? '0 auto' : '0', lineHeight: 1.8,
      }}>{sub}</p>
    </div>
  )
}

// ── how-it-works step ─────────────────────────────────────────────────────────
function Step({ num, title, desc, delay, t, isLast }: {
  num: string; title: string; desc: string; delay: number; t: ReturnType<typeof getTokens>; isLast?: boolean
}) {
  const { ref, visible } = useInView()
  return (
    <div ref={ref} style={{
      display: 'flex', gap: 20, position: 'relative',
      transition: `opacity 0.6s ${delay}ms, transform 0.6s ${delay}ms`,
      opacity: visible ? 1 : 0, transform: visible ? 'translateX(0)' : 'translateX(-20px)',
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
        <div style={{
          width: 46, height: 46, borderRadius: '50%',
          background: t.accent,
          color: t.accentText, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 16,
          boxShadow: `0 8px 24px ${t.accentBgStrong}`,
        }}>{num}</div>
        {!isLast && <div style={{ width: 1, flex: 1, marginTop: 8, background: `linear-gradient(${t.borderAccent}, transparent)`, minHeight: 32 }} />}
      </div>
      <div style={{ paddingTop: 10, paddingBottom: isLast ? 0 : 32 }}>
        <div style={{ fontSize: 15.5, fontWeight: 700, color: t.text, marginBottom: 7 }}>{title}</div>
        <div style={{ fontSize: 13.5, color: t.textSub, lineHeight: 1.7 }}>{desc}</div>
      </div>
    </div>
  )
}

function PricingCard({ plan, price, period, features, cta, highlighted, delay, t }: {
  plan: string; price: string; period: string; features: string[]; cta: string;
  highlighted: boolean; delay: number; t: ReturnType<typeof getTokens>
}) {
  const { ref, visible } = useInView()
  const [hov, setHov] = useState(false)

  // ← FIX: use deep navy for highlighted card instead of t.accent (which is white in dark mode)
  const highlightBg = '#0f172a'
  const highlightText = '#ffffff'
  const highlightTextSub = 'rgba(255,255,255,0.75)'
  const highlightMuted = 'rgba(255,255,255,0.45)'
  const highlightDivider = 'rgba(255,255,255,0.12)'
  const highlightCheckBg = 'rgba(255,255,255,0.12)'
  const highlightBtn = '#ffffff'
  const highlightBtnText = '#0f172a'

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: highlighted ? highlightBg : t.bgCard,
        border: highlighted ? `1px solid rgba(255,255,255,0.15)` : `1px solid ${hov ? t.cardHoverBorder : t.border}`,
        borderRadius: 20, padding: '36px 30px', position: 'relative',
        boxShadow: highlighted
          ? `0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.1)`
          : hov ? `0 12px 40px ${t.accentBgStrong}` : 'none',
        transform: highlighted ? 'scale(1.04)' : hov ? 'scale(1.01)' : 'scale(1)',
        transition: `opacity 0.6s ${delay}ms, transform 0.3s, background 0.2s, border-color 0.2s, box-shadow 0.2s`,
        opacity: visible ? 1 : 0,
      }}
    >
      {highlighted && (
        <div style={{
          position: 'absolute', top: -13, left: '50%', transform: 'translateX(-50%)',
          background: t.bg, color: t.text, fontSize: 10, fontWeight: 800,
          padding: '4px 16px', borderRadius: 20, letterSpacing: 1.5, whiteSpace: 'nowrap',
          border: `1px solid ${t.pillBorder}`,
        }}>MOST POPULAR</div>
      )}
      <div style={{
        fontSize: 11, fontWeight: 700,
        color: highlighted ? highlightMuted : t.textMuted,
        marginBottom: 14, letterSpacing: 1.5, textTransform: 'uppercase',
      }}>{plan}</div>
      <div style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 42, fontWeight: 800,
        color: highlighted ? highlightText : t.text,
        letterSpacing: -2, marginBottom: 2, lineHeight: 1,
      }}>{price}</div>
      <div style={{
        fontSize: 12.5,
        color: highlighted ? highlightMuted : t.textMuted,
        marginBottom: 28,
      }}>{period}</div>
      <div style={{
        height: 1,
        background: highlighted ? highlightDivider : t.border,
        marginBottom: 22,
      }} />
      {features.map(f => (
        <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 13 }}>
          <div style={{
            width: 18, height: 18, borderRadius: '50%', flexShrink: 0, marginTop: 1,
            background: highlighted ? highlightCheckBg : t.accentBg,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 9, fontWeight: 800,
            color: highlighted ? highlightText : t.text,
          }}>✓</div>
          <span style={{
            fontSize: 13.5,
            color: highlighted ? highlightTextSub : t.textSub,
          }}>{f}</span>
        </div>
      ))}
      <Link
        to='/sign-up'
        style={{
          display: 'block', textAlign: 'center', marginTop: 28,
          background: highlighted ? highlightBtn : t.accent,
          color: highlighted ? highlightBtnText : t.accentText,
          borderRadius: 11, padding: '13px', fontSize: 14, fontWeight: 700,
          textDecoration: 'none', transition: 'opacity 0.2s, transform 0.15s',
        }}
        onMouseEnter={e => { e.currentTarget.style.opacity = '0.9'; e.currentTarget.style.transform = 'translateY(-1px)' }}
        onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'none' }}
      >{cta}</Link>
    </div>
  )
}

// ── report card ───────────────────────────────────────────────────────────────
function ReportCard({ t, dark }: { t: ReturnType<typeof getTokens>; dark: boolean }) {
  const { ref, visible } = useInView()
  const rows = [
    { label: 'Gross Revenue', val: 'GHS 42,800', bar: 100, color: t.accent },
    { label: 'Cost of Goods', val: 'GHS 24,500', bar: 57, color: '#64748b' },
    { label: 'Operating Expenses', val: 'GHS 6,700', bar: 16, color: '#94a3b8' },
    { label: 'Net Profit', val: 'GHS 11,600', bar: 27, color: '#16a34a' },
  ]
  return (
    <div ref={ref} style={{
      background: t.bgCard, border: `1px solid ${t.border}`,
      borderRadius: 20, padding: 28, width: 340,
      boxShadow: dark ? '0 24px 80px rgba(0,0,0,0.5)' : '0 20px 60px rgba(13,21,38,0.09)',
      transition: 'opacity 0.7s, transform 0.7s',
      opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(24px)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 22 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: t.text }}>Monthly Summary</div>
          <div style={{ fontSize: 11, color: t.textMuted, marginTop: 2 }}>November 2024</div>
        </div>
        <div style={{ fontSize: 10, background: t.tagBg, color: t.textSub, padding: '3px 10px', borderRadius: 20, fontWeight: 700, border: `1px solid ${t.border}` }}>+27.1%</div>
      </div>
      {rows.map((row, i) => (
        <div key={i} style={{ marginBottom: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
            <span style={{ fontSize: 12.5, color: t.textSub }}>{row.label}</span>
            <span style={{ fontSize: 12.5, fontWeight: 700, color: row.color }}>{row.val}</span>
          </div>
          <div style={{ height: 4, background: t.border, borderRadius: 4, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${row.bar}%`, background: row.color, borderRadius: 4, transition: 'width 0.8s ease' }} />
          </div>
        </div>
      ))}
      <div style={{
        marginTop: 22, padding: '12px 14px', background: t.accentBg,
        border: `1px solid ${t.border}`, borderRadius: 12,
        display: 'flex', alignItems: 'center', gap: 9,
      }}>
        <span style={{ fontSize: 16 }}>📈</span>
        <span style={{ fontSize: 12, color: t.text, fontWeight: 600 }}>Net margin 27.1% — up 4.2% vs last month</span>
      </div>
    </div>
  )
}

// ── CTA banner ────────────────────────────────────────────────────────────────
// Component definition
function CTABanner({ dark }: { dark: boolean }) {
  const { ref, visible } = useInView()

  const bg = dark ? '#0f172a' : '#f1f5f9'
  const text = dark ? '#ffffff' : '#0f172a'
  const textSub = dark ? 'rgba(255,255,255,0.6)' : '#475569'
  const eyebrow = dark ? 'rgba(255,255,255,0.4)' : '#64748b'
  const eyebrowBg = dark ? 'rgba(255,255,255,0.07)' : '#e2e8f0'
  const eyebrowBorder = dark ? 'rgba(255,255,255,0.1)' : '#cbd5e1'
  const border = dark ? 'rgba(255,255,255,0.1)' : '#e2e8f0'
  const gridLine = dark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.03)'
  const btnPrimary = dark ? '#ffffff' : '#0f172a'
  const btnPrimaryText = dark ? '#0f172a' : '#ffffff'
  const btnOutlineBorder = dark ? 'rgba(255,255,255,0.25)' : '#cbd5e1'
  const btnOutlineText = dark ? 'rgba(255,255,255,0.8)' : '#475569'
  const btnOutlineBorderHov = dark ? 'rgba(255,255,255,0.6)' : '#94a3b8'
  const btnOutlineTextHov = dark ? '#ffffff' : '#0f172a'

  return (
    <section
      ref={ref}
      style={{
        margin: '0 5% 80px',
        background: bg,
        border: `1px solid ${border}`,
        borderRadius: 20,
        padding: '72px 5%',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        transition: 'opacity 0.8s, transform 0.8s, background 0.3s',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
      }}
    >
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `linear-gradient(${gridLine} 1px, transparent 1px), linear-gradient(90deg, ${gridLine} 1px, transparent 1px)`,
        backgroundSize: '48px 48px',
      }} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'inline-block', fontSize: 10, letterSpacing: 2.5,
          color: eyebrow, fontWeight: 700, background: eyebrowBg,
          padding: '5px 14px', borderRadius: 20, marginBottom: 20,
          textTransform: 'uppercase', border: `1px solid ${eyebrowBorder}`,
        }}>
          Get started today
        </div>
        <h2 style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: 'clamp(26px,4vw,42px)', fontWeight: 800,
          color: text, letterSpacing: -0.6, marginBottom: 16, lineHeight: 1.2,
        }}>
          Ready to modernise your<br />pharmacy finances?
        </h2>
        <p style={{
          fontSize: 15, color: textSub, lineHeight: 1.75,
          maxWidth: 480, margin: '0 auto 36px',
        }}>
          Join hundreds of pharmacies across Ghana already using BizBoard to
          manage their finances with confidence.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            to='/sign-up'
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: btnPrimary, color: btnPrimaryText,
              border: 'none', borderRadius: 9, padding: '13px 32px',
              fontSize: 14.5, fontWeight: 700, textDecoration: 'none',
              transition: 'transform 0.15s, opacity 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.opacity = '0.9' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.opacity = '1' }}
          >
            Request a demo →
          </Link>
          <Link
            to='/sign-in'
            style={{
              display: 'inline-flex', alignItems: 'center',
              background: 'transparent', color: btnOutlineText,
              border: `1px solid ${btnOutlineBorder}`,
              borderRadius: 9, padding: '13px 32px',
              fontSize: 14.5, fontWeight: 600, textDecoration: 'none',
              transition: 'border-color 0.2s, color 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = btnOutlineBorderHov; e.currentTarget.style.color = btnOutlineTextHov }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = btnOutlineBorder; e.currentTarget.style.color = btnOutlineText }}
          >
            Sign in
          </Link>
        </div>
      </div>
    </section>
  )
}

// ── trust badge ───────────────────────────────────────────────────────────────
function TrustBadge({ icon, text, t }: { icon: string; text: string; t: ReturnType<typeof getTokens> }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <span style={{ fontSize: 14 }}>{icon}</span>
      <span style={{ fontSize: 12.5, color: t.textSub }}>{text}</span>
    </div>
  )
}

// ── main ──────────────────────────────────────────────────────────────────────
export default function LandingPage() {
  const { theme, setTheme } = useTheme()
  const dark = theme === 'dark'
  const [scrolled, setScrolled] = useState(false)
  const [heroIn, setHeroIn] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setHeroIn(true), 60)
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll) }
  }, [])

  const tk = getTokens(dark)

  const slideUp = (delay: number): React.CSSProperties => ({
    opacity: heroIn ? 1 : 0,
    transform: heroIn ? 'translateY(0)' : 'translateY(36px)',
    transition: `opacity 0.8s ${delay}ms ease, transform 0.8s ${delay}ms ease`,
  })

  const features = [
    { icon: '💊', title: 'Inventory Management', desc: 'Track every drug, dosage, and batch in real time. Automatic low-stock alerts before you run out.' },
    { icon: '🧾', title: 'Sales & Invoicing', desc: 'Issue professional receipts instantly. Track outstanding payments and send automatic reminders.' },
    { icon: '📊', title: 'Financial Reports', desc: 'Daily, weekly, and monthly P&L reports. Know your margins, top sellers, and slow movers.' },
    { icon: '💰', title: 'Expense Tracking', desc: 'Log supplier payments, utilities, and overhead. Every cedi accounted for automatically.' },
    { icon: '🏦', title: 'Supplier Management', desc: 'Manage supplier accounts, purchase orders, and credit terms from one central dashboard.' },
    { icon: '📋', title: 'GRA-Ready Reports', desc: 'Export VAT and income tax summaries formatted exactly for your accountant or the GRA portal.' },
  ]

  const testimonials = [
    { quote: "BizBoard completely replaced our manual stock books. We now know exactly what's on the shelf before the day ends.", name: 'Kofi Mensah', role: 'Pharmacist, Accra', initials: 'KM', delay: 0 },
    { quote: 'The financial reports save us 3 hours every week. Our accountant loves the GRA-ready exports at year end.', name: 'Abena Asante', role: 'Owner, MedPlus Pharmacy', initials: 'AA', delay: 100 },
    { quote: 'We caught a GHS 4,200 stock discrepancy in the first week. BizBoard paid for itself immediately.', name: 'Yaw Darko', role: 'Manager, CityHealth Drugs', initials: 'YD', delay: 200 },
  ]

  const plans = [
    { plan: 'Starter', price: 'Free', period: 'forever', cta: 'Get started free', highlighted: false, features: ['1 branch', 'Up to 200 SKUs', 'Sales tracking', 'Basic reports'] },
    { plan: 'Growth', price: 'GHS 299', period: 'per month', cta: 'Request a demo', highlighted: true, features: ['3 branches', 'Unlimited SKUs', 'Full P&L reports', 'Supplier management', 'GRA exports'] },
    { plan: 'Enterprise', price: 'Custom', period: 'contact us', cta: 'Contact sales', highlighted: false, features: ['Unlimited branches', 'API access', 'Dedicated support', 'Custom integrations'] },
  ]

  const marqueeItems = ['HealthPlus GH', 'MedCity Pharmacy', 'GoldenCare Drugs', 'UniPharm GH', 'CityHealth', 'RxConnect Ghana', 'PharmaCare GH', 'Medtech Accra', 'SwiftRx Ghana']

  return (
    <div style={{
      minHeight: '100vh', background: tk.bg, color: tk.text,
      fontFamily: "'Plus Jakarta Sans', 'DM Sans', 'Segoe UI', sans-serif",
      overflowX: 'hidden', transition: 'background 0.3s, color 0.3s',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        @keyframes bb-float{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-14px) rotate(0deg)}}
        @keyframes bb-pulse{0%,100%{opacity:0.6;transform:scale(1)}50%{opacity:1;transform:scale(1.15)}}
        @keyframes bb-marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
        @keyframes bb-shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
        @keyframes bb-glow{0%,100%{opacity:0.4}50%{opacity:0.8}}
        .bb-nav-link{font-size:13.5px;text-decoration:none;letter-spacing:0.1px;transition:color 0.2s;font-weight:500;position:relative}
        .bb-nav-link::after{content:'';position:absolute;bottom:-4px;left:0;right:0;height:1.5px;background:currentColor;transform:scaleX(0);transition:transform 0.2s;transform-origin:center}
        .bb-nav-link:hover::after{transform:scaleX(1)}
        .bb-toggle{display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:9px;cursor:pointer;border:1px solid;transition:all 0.2s}
        .bb-toggle:hover{transform:scale(1.05)}
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:rgba(128,128,128,0.3);border-radius:10px}
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 5%', height: 64,
        background: scrolled ? tk.scrolledNav : 'transparent',
        backdropFilter: scrolled ? 'blur(16px) saturate(180%)' : 'none',
        borderBottom: scrolled ? `1px solid ${tk.border}` : '1px solid transparent',
        transition: 'background 0.4s, border-color 0.4s',
      }}>
        {/* logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: tk.accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16, fontWeight: 800, color: tk.accentText,
          }}>B</div>
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 17.5, letterSpacing: -0.4, color: tk.text }}>
            BizBoard
          </span>
        </div>

        {/* nav links */}
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          {['Features', 'How it Works', 'Pricing', 'Support'].map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/ /g, '-')}`} className='bb-nav-link' style={{ color: tk.textSub }}>{l}</a>
          ))}
        </div>

        {/* actions */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button
            className='bb-toggle'
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            style={{ background: dark ? 'rgba(255,255,255,0.06)' : tk.tagBg, borderColor: tk.border, color: tk.text }}
          >
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <Link to='/sign-in' style={{
            display: 'inline-flex', alignItems: 'center',
            background: 'transparent', color: tk.text, border: `1px solid ${tk.border}`,
            borderRadius: 9, padding: '8px 18px', fontSize: 13.5, fontWeight: 600, textDecoration: 'none',
            transition: 'border-color 0.2s, background 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = tk.borderStrong; e.currentTarget.style.background = tk.tagBg }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = tk.border; e.currentTarget.style.background = 'transparent' }}>
            Log in
          </Link>
          <Link to='/sign-up' style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: tk.accent,
            color: tk.accentText, border: 'none', borderRadius: 9, padding: '8px 18px',
            fontSize: 13.5, fontWeight: 700, textDecoration: 'none',
            transition: 'transform 0.15s, opacity 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.opacity = '0.85' }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.opacity = '1' }}>
            Get started free
          </Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{
        position: 'relative', minHeight: '100vh', display: 'flex',
        alignItems: 'center', paddingTop: 64, overflow: 'hidden',
      }}>
        {/* background effects */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', inset: 0, background: tk.heroGlow }} />
          {/* grid */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `linear-gradient(${tk.gridLine} 1px, transparent 1px), linear-gradient(90deg, ${tk.gridLine} 1px, transparent 1px)`,
            backgroundSize: '56px 56px',
          }} />
          {/* accent glow */}
          <div style={{
            position: 'absolute', top: '15%', left: '50%', transform: 'translateX(-50%)',
            width: 600, height: 300, borderRadius: '50%',
            background: `radial-gradient(ellipse, ${tk.accentBg} 0%, transparent 70%)`,
            animation: 'bb-glow 4s ease-in-out infinite',
          }} />
        </div>

        <div style={{
          width: '100%', maxWidth: 1220, margin: '0 auto', padding: '80px 5%',
          display: 'flex', alignItems: 'center', gap: 64, position: 'relative', zIndex: 1,
        }}>
          {/* left copy */}
          <div style={{ flex: '1 1 460px', minWidth: 0 }}>
            {/* pill */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: tk.pillBg, border: `1px solid ${tk.pillBorder}`,
              borderRadius: 20, padding: '5px 14px', marginBottom: 28,
              fontSize: 11, color: tk.pillText, fontWeight: 700, letterSpacing: 0.8,
              ...slideUp(0),
            }}>
              <span style={{ display: 'inline-block', width: 7, height: 7, borderRadius: '50%', background: '#16a34a', animation: 'bb-pulse 2s ease-in-out infinite' }} />
              BUILT FOR GHANAIAN PHARMACIES
            </div>

            {/* headline */}
            <h1 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 'clamp(38px, 5.5vw, 62px)', fontWeight: 800,
              lineHeight: 1.07, letterSpacing: -2, color: tk.text, marginBottom: 24,
              ...slideUp(80),
            }}>
              Run your pharmacy<br />
              <span style={{ position: 'relative', display: 'inline-block' }}>
                <span style={{ color: tk.accent }}>smarter,</span> not harder.
              </span>
            </h1>

            {/* sub */}
            <p style={{ fontSize: 17, color: tk.textSub, lineHeight: 1.8, maxWidth: 460, marginBottom: 40, ...slideUp(160) }}>
              BizBoard is the all-in-one financial dashboard for pharmacies — inventory tracking, sales reporting, expense management, and GRA-ready tax exports under one roof.
            </p>

            {/* CTA buttons */}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 48, ...slideUp(240) }}>
              <Link to='/sign-up' style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: tk.accent,
                color: tk.accentText, borderRadius: 11, padding: '14px 32px', fontSize: 15.5, fontWeight: 700,
                textDecoration: 'none',
                transition: 'transform 0.15s, opacity 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.opacity = '0.88' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.opacity = '1' }}>
                Request a demo <ArrowRight size={16} />
              </Link>
              <Link to='/sign-in' style={{
                display: 'inline-flex', alignItems: 'center',
                background: dark ? 'rgba(255,255,255,0.05)' : '#fff',
                color: tk.text, border: `1px solid ${tk.border}`,
                borderRadius: 11, padding: '14px 32px', fontSize: 15.5, fontWeight: 600,
                textDecoration: 'none', transition: 'border-color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = tk.borderStrong}
              onMouseLeave={e => e.currentTarget.style.borderColor = tk.border}>
                Sign in
              </Link>
            </div>

            {/* social proof */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap',
              ...slideUp(320),
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ display: 'flex' }}>
                  {['KM', 'AA', 'YD', 'OB'].map((i, idx) => (
                    <div key={i} style={{
                      width: 32, height: 32, borderRadius: '50%',
                      background: ['#1a1a1a', '#3a3a3a', '#5a5a5a', '#7a7a7a'][idx],
                      border: `2.5px solid ${tk.bg}`, marginLeft: idx === 0 ? 0 : -10,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 9, fontWeight: 700, color: '#fff', flexShrink: 0,
                    }}>{i}</div>
                  ))}
                </div>
                <span style={{ fontSize: 13, color: tk.textSub }}>
                  <strong style={{ color: tk.text }}>400+</strong> pharmacies
                </span>
              </div>
              <div style={{ width: 1, height: 22, background: tk.border }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                {[1,2,3,4,5].map(s => <span key={s} style={{ fontSize: 14, color: '#f59e0b' }}>★</span>)}
                <span style={{ fontSize: 13, color: tk.textSub, marginLeft: 4 }}>4.9 / 5</span>
              </div>
              <div style={{ width: 1, height: 22, background: tk.border }} />
              <TrustBadge icon="🔒" text="Bank-level security" t={tk} />
            </div>
          </div>

          {/* right: dashboard */}
          <div style={{
            flex: '0 0 auto', display: 'flex', justifyContent: 'center',
            ...slideUp(200),
          }}>
            <div style={{ animation: 'bb-float 7s ease-in-out infinite' }}>
              <DashboardMockup dark={dark} />
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div style={{
        borderTop: `1px solid ${tk.border}`, borderBottom: `1px solid ${tk.border}`,
        background: tk.bgAlt, padding: '14px 0', overflow: 'hidden',
        transition: 'background 0.3s',
      }}>
        <div style={{ display: 'flex', animation: 'bb-marquee 24s linear infinite', width: 'max-content', gap: 0 }}>
          {[...Array(2)].map((_, i) => (
            <div key={i} style={{ display: 'flex', gap: 56, alignItems: 'center', paddingRight: 56 }}>
              {marqueeItems.map(n => (
                <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 10, whiteSpace: 'nowrap' }}>
                  <div style={{ width: 4, height: 4, borderRadius: '50%', background: tk.textMuted }} />
                  <span style={{ fontSize: 13, fontWeight: 600, color: tk.textMuted, letterSpacing: 0.2 }}>{n}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── STATS ── */}
      <section style={{ background: tk.bgAlt, borderBottom: `1px solid ${tk.border}`, transition: 'background 0.3s' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))' }}>
          <StatCard label='Pharmacies onboarded' end={400} suffix='+' desc='Across Ghana' delay={0} t={tk} />
          <StatCard label='Revenue tracked' end={28} suffix='M+' desc='GHS processed' delay={100} t={tk} />
          <StatCard label='Hours saved / month' end={22} suffix='hrs' desc='Per pharmacy avg.' delay={200} t={tk} />
          <StatCard label='Stock accuracy' end={99} suffix='%' desc='Fewer discrepancies' delay={300} t={tk} />
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id='features' style={{ padding: '110px 5%', background: tk.bg, transition: 'background 0.3s' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <SectionHead
            eyebrow='Features'
            title={<>Everything your pharmacy<br />needs to thrive</>}
            sub='From stock room to balance sheet — BizBoard handles the numbers so you can focus on patients.'
            t={tk}
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(310px,1fr))', gap: 16 }}>
            {features.map((f, i) => <FeatureCard key={f.title} {...f} delay={i * 70} t={tk} />)}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id='how-it-works' style={{
        padding: '110px 5%', background: tk.bgAlt,
        borderTop: `1px solid ${tk.border}`, transition: 'background 0.3s',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', gap: 100, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 360px' }}>
            <SectionHead
              eyebrow='How it works'
              title={<>Up and running<br />in minutes</>}
              sub='No complex setup. No training required. Just log in and start tracking.'
              t={tk} center={false}
            />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <Step num='1' title='Create your account' desc='Sign up free. No credit card needed. Your account is ready in under 60 seconds.' delay={0} t={tk} />
              <Step num='2' title='Import your inventory' desc='Upload your drug list via CSV or add items manually. Batch numbers, expiry dates, and reorder points included.' delay={100} t={tk} />
              <Step num='3' title='Connect your sales' desc='Log daily sales manually or via your POS. Revenue, margins, and top sellers update in real time.' delay={200} t={tk} />
              <Step num='4' title='Get your reports' desc='Access P&L statements, inventory valuations, and GRA tax summaries anytime — on any device.' delay={300} t={tk} isLast />
            </div>
          </div>
          <div style={{ flex: '0 0 auto', display: 'flex', justifyContent: 'center' }}>
            <ReportCard t={tk} dark={dark} />
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{
        padding: '110px 5%', background: tk.bg,
        borderTop: `1px solid ${tk.border}`, transition: 'background 0.3s',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SectionHead
            eyebrow='Testimonials'
            title='Trusted by pharmacists across Ghana'
            sub='Real stories from pharmacy owners who replaced spreadsheets with BizBoard.'
            t={tk}
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 20 }}>
            {testimonials.map(t2 => <Testimonial key={t2.name} {...t2} t={tk} />)}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id='pricing' style={{
        padding: '110px 5%', background: tk.bgAlt,
        borderTop: `1px solid ${tk.border}`, transition: 'background 0.3s',
      }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <SectionHead
            eyebrow='Pricing'
            title='Simple, transparent pricing'
            sub="Start free. Upgrade when you're ready. No hidden fees, ever."
            t={tk}
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(270px,1fr))', gap: 20, alignItems: 'start' }}>
            {plans.map((p, i) => <PricingCard key={p.plan} {...p} delay={i * 100} t={tk} />)}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <CTABanner dark={dark} />

      {/* ── FOOTER ── */}
      <footer style={{ background: tk.footerBg, padding: '52px 5% 32px', borderTop: `1px solid ${tk.border}`, transition: 'background 0.3s' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 40, marginBottom: 52 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 14 }}>
       
                  <div style={{
                    width: 30, height: 30, borderRadius: 9,
                    background: '#ffffff',           // ← white mark on dark footer
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 13, fontWeight: 800,
                    color: '#0b0f17',                // ← navy text inside
                  }}>B</div>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 16, color: tk.text }}>BizBoard</span>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.7, color: tk.textSub, maxWidth: 200 }}>
                Financial management built for Ghanaian pharmacies.
              </p>
              <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
                {['𝕏', 'in', 'f'].map(s => (
                  <div key={s} style={{
                    width: 32, height: 32, borderRadius: 8, background: tk.tagBg, border: `1px solid ${tk.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: tk.textSub,
                    cursor: 'pointer', transition: 'border-color 0.2s, color 0.2s',
                  }}>{s}</div>
                ))}
              </div>
            </div>
            {[
              { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap'] },
              { title: 'Company', links: ['About', 'Blog', 'Careers', 'Contact'] },
              { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'Compliance'] },
            ].map(col => (
              <div key={col.title}>
                <div style={{ fontSize: 10.5, fontWeight: 700, color: tk.textMuted, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 16 }}>{col.title}</div>
                {col.links.map(l => (
                  <a key={l} href='#' style={{ display: 'block', fontSize: 13.5, color: tk.textSub, textDecoration: 'none', marginBottom: 11, transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = tk.text}
                    onMouseLeave={e => e.currentTarget.style.color = tk.textSub}>
                    {l}
                  </a>
                ))}
              </div>
            ))}
          </div>
          <div style={{
            borderTop: `1px solid ${tk.border}`, paddingTop: 24,
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12,
          }}>
            <span style={{ fontSize: 12.5, color: tk.textMuted }}>© 2025 BizBoard Inc. Made with ❤️ for Ghana 🇬🇭</span>
            <div style={{ display: 'flex', gap: 24 }}>
              {['Privacy', 'Terms', 'Cookies'].map(l => (
                <a key={l} href='#' style={{ fontSize: 12.5, color: tk.textMuted, textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = tk.text}
                  onMouseLeave={e => e.currentTarget.style.color = tk.textMuted}>
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}