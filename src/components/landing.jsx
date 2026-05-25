import React from 'react';
import * as Icons from './icons.jsx';
import { IconSearch, IconArrow, IconArrowUp, IconChevR, IconChevD, IconCheck, IconSun, IconMoon, IconClock, IconBook, IconPlay, IconStar, IconBookmark, IconHome, IconCart, IconReceipt, IconBox, IconUsers, IconWallet, IconCalc, IconChart, IconSpark, IconLayers, IconFlash, IconShield, IconCommand, IconFilter, IconCode, IconBolt, IconCircle, IconDot, IconExternal, IconCopy, IconLink, IconHash, IconList, IconGrid, IconLock, IconLightbulb, IconWarn, IconInfo, IconUser, IconBell, IconQ, IconClose, IconRefresh, IconEye, IconLogo } from './icons.jsx';

// Dos variantes a través de la propiedad `variant`: 'classic' (Conservadora) | 'bold' (Novedosa)

export const MODULES = [
{ id: 'ventas', label: 'Ventas', icon: 'IconChart', count: 42, hue: 270, desc: 'Cotizaciones, pedidos, facturación y CRM.' },
{ id: 'compras', label: 'Compras', icon: 'IconCart', count: 31, hue: 200, desc: 'Órdenes, proveedores y recepción de mercancía.' },
{ id: 'contabilidad', label: 'Contabilidad', icon: 'IconCalc', count: 58, hue: 290, desc: 'Pólizas, conciliación, impuestos y reportes.' },
{ id: 'inventario', label: 'Inventario', icon: 'IconBox', count: 37, hue: 180, desc: 'Almacenes, kardex, movimientos y costos.' },
{ id: 'empleados', label: 'Empleados', icon: 'IconUsers', count: 29, hue: 260, desc: 'Nómina, vacaciones, organigramas y permisos.' },
{ id: 'gastos', label: 'Gastos', icon: 'IconWallet', count: 24, hue: 220, desc: 'Solicitudes, comprobantes y reembolsos.' }];


export const FEATURED = [
{ mod: 'Ventas', title: 'Crear una cotización en 5 pasos', time: '4 min', level: 'Básico', progress: 60, type: 'Guía' },
{ mod: 'Contabilidad', title: 'Cierre mensual sin sorpresas', time: '12 min', level: 'Intermedio', progress: 25, type: 'Manual' },
{ mod: 'Inventario', title: 'Toma física: del conteo al ajuste', time: '9 min', level: 'Intermedio', progress: 0, type: 'Video' }];


export const UPDATES = [
{ tag: 'Nuevo', text: 'Módulo de Gastos: aprobaciones por jerarquía', when: 'hoy' },
{ tag: 'Mejorado', text: 'Búsqueda global con filtros por dificultad', when: 'ayer' },
{ tag: 'Corregido', text: 'Conciliación bancaria — bug en archivos OFX', when: '2 d' },
{ tag: 'Capacitación', text: 'Sesión en vivo: Cierre fiscal Q2 (martes 17:00)', when: '3 d' }];


export const FAQS = [
{ q: '¿Cómo registro un proveedor nuevo desde Compras?', a: 'Ve a Compras → Catálogos → Proveedores → Nuevo. Captura RFC, condiciones y cuenta contable. Si necesitas asociar varios contactos, agrégalos en la pestaña “Contactos”.' },
{ q: '¿Puedo descargar los manuales en PDF para uso offline?', a: 'Sí. Cada manual tiene un botón “Exportar” en la barra superior. Genera un PDF con tabla de contenidos, capturas y diagramas.' },
{ q: '¿Quién aprueba mis solicitudes de gastos?', a: 'Depende del límite configurado por tu departamento. Verás la cadena de aprobación al enviar la solicitud, con el estatus en tiempo real.' },
{ q: '¿El sistema marca automáticamente lo que ya leí?', a: 'Sí. Cuando llegas al final de un manual, se marca como completado en tu progreso. También puedes marcarlo manualmente desde el menú superior.' }];


// ───────────────────────────────────────────────────────── HERO

export function HeroBlobs({ variant }) {
  const intensity = variant === 'bold' ? 0.85 : 0.5;
  return (
    <div aria-hidden style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      <div className="blob" style={{
        width: 620, height: 620, left: '-10%', top: '-20%',
        background: 'radial-gradient(circle, rgba(184, 58, 58, 0.22), transparent 70%)',
        opacity: 0.55 * intensity, animation: 'pulseGlow 8s ease-in-out infinite'
      }} />
      <div className="blob" style={{
        width: 720, height: 720, right: '-15%', top: '-10%',
        background: 'radial-gradient(circle, rgba(187, 213, 218, 0.45), transparent 70%)',
        opacity: 0.6 * intensity, animation: 'pulseGlow 10s 2s ease-in-out infinite'
      }} />
      {variant === 'bold' &&
      <div className="blob" style={{
        width: 480, height: 480, left: '40%', top: '30%',
        background: 'radial-gradient(circle, rgba(187, 213, 218, 0.30), transparent 70%)',
        opacity: 0.45
      }} />
      }
      {/* dot grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(var(--fg-4) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
        opacity: 0.18,
        maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 80%)'
      }} />
    </div>);

}

export function HeroMockup({ variant }) {
  // Vista previa flotante de la app de documentos
  const tilt = variant === 'bold' ? 'perspective(1400px) rotateX(8deg) rotateY(-10deg) rotateZ(1deg)' : 'perspective(1600px) rotateX(4deg) rotateY(-3deg)';
  return (
    <div style={{
      transform: tilt,
      transformOrigin: 'center 60%',
      animation: 'float 8s ease-in-out infinite',
      filter: 'drop-shadow(0 40px 60px rgba(15, 35, 40, 0.10)) drop-shadow(0 10px 30px rgba(187, 213, 218, 0.30))'
    }}>
      <div style={{
        width: 'min(1120px, 96%)',
        margin: '0 auto',
        background: 'var(--surf)',
        border: '1px solid var(--line-2)',
        borderRadius: 18,
        overflow: 'hidden',
        boxShadow: '0 1px 0 rgba(255,255,255,0.4) inset, 0 30px 80px -30px rgba(15, 35, 40, 0.20)'
      }}>
        {/* window header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderBottom: '1px solid var(--line)', background: 'var(--bg-2)' }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f57' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#febc2e' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#28c840' }} />
          <div style={{ marginLeft: 18, fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--fg-3)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ opacity: 0.6 }}>procesos.app</span>
            <IconChevR size={11} />
            <span>contabilidad</span>
            <IconChevR size={11} />
            <span style={{ color: 'var(--fg-2)' }}>cierre-mensual</span>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center', fontSize: 11, color: 'var(--fg-3)' }}>
            <span className="kbd">⌘</span><span className="kbd">K</span>
          </div>
        </div>

        {/* split: sidebar + content */}
        <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr 200px', minHeight: 460 }}>
          {/* sidebar */}
          <div style={{ borderRight: '1px solid var(--line)', padding: '16px 12px', background: 'var(--bg)' }}>
            <div style={{ fontSize: 10, color: 'var(--fg-4)', letterSpacing: '0.08em', textTransform: 'uppercase', padding: '6px 8px' }}>Módulos</div>
            {['Ventas', 'Compras', 'Contabilidad', 'Inventario', 'Empleados', 'Gastos'].map((m, i) =>
            <div key={m} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '7px 8px', borderRadius: 8,
              background: i === 2 ? 'linear-gradient(90deg, rgba(184, 58, 58, 0.18), rgba(187, 213, 218, 0.08))' : 'transparent',
              color: i === 2 ? 'var(--fg)' : 'var(--fg-2)',
              fontSize: 12.5, fontWeight: i === 2 ? 600 : 500,
              border: i === 2 ? '1px solid rgba(184, 58, 58, 0.25)' : '1px solid transparent',
              marginBottom: 2
            }}>
                <span style={{ width: 4, height: 4, borderRadius: 4, background: i === 2 ? 'var(--acc-1)' : 'var(--fg-4)' }} />
                {m}
                {i === 2 && <span style={{ marginLeft: 'auto', fontFamily: 'var(--f-mono)', fontSize: 10, color: 'var(--fg-3)' }}>58</span>}
              </div>
            )}
          </div>

          {/* content */}
          <div style={{ padding: '24px 28px' }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 11, color: 'var(--fg-3)', fontFamily: 'var(--f-mono)' }}>
              <span style={{ padding: '2px 8px', borderRadius: 999, background: 'var(--pill-teal-bg)', color: 'var(--pill-teal-fg)', border: '1px solid var(--pill-teal-bd)' }}>INTERMEDIO</span>
              <span><IconClock size={11} /> 12 min lectura</span>
            </div>
            <h3 style={{ fontSize: 26, fontWeight: 600, letterSpacing: '-0.02em', margin: '14px 0 6px', lineHeight: 1.15 }}>Cierre mensual sin sorpresas</h3>
            <p style={{ color: 'var(--fg-3)', fontSize: 13.5, margin: 0, lineHeight: 1.5 }}>
              Un flujo de 7 pasos para cerrar el mes con confianza: conciliaciones, ajustes,
              revisión de pólizas y reportes financieros listos para dirección.
            </p>

            <div style={{ marginTop: 18, display: 'grid', gap: 8 }}>
              {[
              { k: '01', t: 'Revisar saldos y conciliaciones', done: true },
              { k: '02', t: 'Capturar ajustes de fin de mes', done: true },
              { k: '03', t: 'Generar pólizas automáticas', done: false, active: true },
              { k: '04', t: 'Validar reportes con dirección', done: false }].
              map((s) =>
              <div key={s.k} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 12px', borderRadius: 10,
                border: '1px solid ' + (s.active ? 'rgba(184, 58, 58, 0.35)' : 'var(--line)'),
                background: s.active ? 'linear-gradient(90deg, rgba(184, 58, 58, 0.10), transparent)' : 'var(--surf-2)'
              }}>
                  <span style={{
                  width: 22, height: 22, borderRadius: 7,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--f-mono)', fontSize: 10.5,
                  background: s.done ? 'linear-gradient(135deg, #B83A3A, #8E2D2D)' : 'var(--surf-3)',
                  color: s.done ? '#0a0a14' : 'var(--fg-3)',
                  border: s.done ? 'none' : '1px solid var(--line-2)'
                }}>{s.done ? <IconCheck size={12} stroke={2.4} /> : s.k}</span>
                  <span style={{ fontSize: 13, color: s.done ? 'var(--fg-3)' : 'var(--fg)', textDecoration: s.done ? 'line-through' : 'none' }}>{s.t}</span>
                </div>
              )}
            </div>

            {/* code-like callout */}
            <div style={{ marginTop: 16, borderRadius: 12, border: '1px solid var(--line-2)', background: 'var(--surf-3)', padding: '12px 14px', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <span style={{ color: 'var(--pill-amber-fg)', marginTop: 2 }}><IconLightbulb size={14} /></span>
              <div>
                <div style={{ fontSize: 11.5, color: 'var(--pill-amber-fg)', fontFamily: 'var(--f-mono)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Tip</div>
                <div style={{ fontSize: 12.5, color: 'var(--fg-2)', marginTop: 2 }}>Antes de generar pólizas, ejecuta el reporte de inconsistencias — te ahorra ~30 min al mes.</div>
              </div>
            </div>
          </div>

          {/* right TOC */}
          <div style={{ borderLeft: '1px solid var(--line)', padding: '20px 14px', fontSize: 11.5 }}>
            <div style={{ fontSize: 10, color: 'var(--fg-4)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>En esta página</div>
            {['Introducción', 'Pre-requisitos', 'Conciliaciones', 'Ajustes', 'Generar pólizas', 'Reportes finales', 'FAQ'].map((t, i) =>
            <div key={t} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '5px 0', color: i === 2 ? 'var(--fg)' : 'var(--fg-3)',
              fontWeight: i === 2 ? 600 : 400,
              borderLeft: i === 2 ? '2px solid var(--acc-1)' : '2px solid transparent',
              paddingLeft: 8, marginLeft: -8
            }}>{t}</div>
            )}
          </div>
        </div>
      </div>
    </div>);

}

export function Hero({ variant, onEnterApp }) {
  return (
    <section style={{ position: 'relative', padding: '120px 24px 60px', overflow: 'hidden', isolation: 'isolate' }}>
      <HeroBlobs variant={variant} />

      <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto', zIndex: 1 }}>
        {/* announcement chip */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 22 }}>
          <a onClick={(e) => e.preventDefault()} href="/app" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 14px 6px 6px', borderRadius: 999,
            background: 'var(--glass)', border: '1px solid var(--line-2)',
            backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
            fontSize: 12, color: 'var(--fg-2)', cursor: 'pointer'
          }}>
            <span style={{
              padding: '3px 10px', borderRadius: 999,
              background: 'linear-gradient(135deg, #B83A3A, #8E2D2D)',
              color: '#FFFFFF', fontWeight: 600, fontSize: 11,
              fontFamily: 'var(--f-mono)', letterSpacing: '0.04em'
            }}>v3.4</span>
            Nuevo: capacitación interactiva por módulo
            <IconArrow size={13} />
          </a>
        </div>

        {/* headline */}
        <h1 style={{
          textAlign: 'center',
          fontSize: 'clamp(44px, 7.2vw, 96px)',
          lineHeight: 0.98,
          letterSpacing: '-0.04em',
          fontWeight: 600,
          margin: 0,
          maxWidth: 1100,
          marginInline: 'auto',
          textWrap: 'balance'
        }}>
          Aprende tu ERP{' '}
          {variant === 'bold' ?
          <span className="serif" style={{ fontWeight: 400, fontStyle: 'italic' }}>como nunca</span> :

          <span className="text-grad">como nunca</span>
          }
          <br />antes lo habías hecho.
        </h1>

        <p style={{
          textAlign: 'center', color: 'var(--fg-2)',
          fontSize: 'clamp(15px, 1.4vw, 19px)',
          maxWidth: 640, margin: '24px auto 0', lineHeight: 1.55, textWrap: 'pretty'
        }}>
          Manuales, tutoriales y guías visuales de los seis módulos
          de Procesos — todo en un solo lugar, con la nitidez que mereces.
        </p>

        {/* search */}
        <HeroSearch variant={variant} />

        {/* CTAs */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 22 }}>
          <button onClick={onEnterApp} style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '12px 18px', borderRadius: 12,
            background: 'linear-gradient(180deg, #B83A3A, #8E2D2D)',
            color: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)',
            fontSize: 14, fontWeight: 600, cursor: 'pointer',
            boxShadow: '0 10px 30px -10px rgba(184, 58, 58, 0.6), 0 1px 0 rgba(255,255,255,0.25) inset'
          }}>
            Entrar al centro de capacitación <IconArrow size={14} />
          </button>
          <button style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '12px 18px', borderRadius: 12,
            background: 'var(--chip)', color: 'var(--fg)',
            border: '1px solid var(--line-2)', fontSize: 14, fontWeight: 500, cursor: 'pointer'
          }}>
            <IconPlay size={13} /> Ver tour (90 seg)
          </button>
        </div>

        {/* trust line */}
        <div style={{
          marginTop: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22,
          color: 'var(--fg-4)', fontSize: 12, fontFamily: 'var(--f-mono)', flexWrap: 'wrap'
        }}>
          <span>USADO POR <b style={{ color: 'var(--fg-2)' }}>2,847</b> COLABORADORES</span>
          <span style={{ opacity: 0.4 }}>·</span>
          <span><b style={{ color: 'var(--fg-2)' }}>221</b> MANUALES</span>
          <span style={{ opacity: 0.4 }}>·</span>
          <span><b style={{ color: 'var(--fg-2)' }}>96%</b> COMPLETION RATE</span>
        </div>

        {/* mockup */}
        <div style={{ marginTop: 72, position: 'relative' }}>
          <HeroMockup variant={variant} />
        </div>
      </div>
    </section>);

}

export function HeroSearch({ variant }) {
  const [q, setQ] = React.useState('');
  const ph = '¿Cómo creo una póliza manual?';
  return (
    <div style={{ maxWidth: 640, margin: '36px auto 0', position: 'relative' }}>
      <div style={{
        position: 'absolute', inset: -1, borderRadius: 18,
        background: 'linear-gradient(135deg, rgba(184, 58, 58, 0.6), rgba(187, 213, 218, 0.6))',
        opacity: variant === 'bold' ? 0.35 : 0.18, filter: 'blur(22px)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'relative',
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 10px 10px 18px',
        background: 'var(--glass-strong)',
        border: '1px solid var(--line-2)',
        backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
        borderRadius: 16,
        boxShadow: '0 1px 0 rgba(255,255,255,0.06) inset, 0 20px 50px -20px rgba(0,0,0,0.6)'
      }}>
        <IconSearch size={18} />
        <input
          value={q} onChange={(e) => setQ(e.target.value)}
          placeholder={ph}
          style={{
            flex: 1, background: 'transparent', border: 'none', outline: 'none',
            color: 'var(--fg)', fontFamily: 'inherit', fontSize: 16, padding: '6px 0'
          }} />
        
        <span style={{ fontSize: 11, color: 'var(--fg-3)', display: 'flex', gap: 4 }}>
          <span className="kbd">⌘</span><span className="kbd">K</span>
        </span>
        <button style={{
          padding: '8px 14px', borderRadius: 10,
          background: 'linear-gradient(135deg, #B83A3A, #8E2D2D)',
          color: '#FFFFFF', border: 'none', fontWeight: 600, fontSize: 13,
          display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer'
        }}>Buscar <IconArrow size={12} /></button>
      </div>
      {/* suggested chips */}
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 14, flexWrap: 'wrap' }}>
        {['Crear cotización', 'Cierre mensual', 'Toma física', 'Solicitud de gasto', 'Nómina quincenal'].map((s) =>
        <button key={s} style={{
          padding: '6px 12px', borderRadius: 999,
          background: 'var(--chip)', border: '1px solid var(--line)',
          color: 'var(--fg-2)', fontSize: 12, cursor: 'pointer'
        }}>{s}</button>
        )}
      </div>
    </div>);

}

// ───────────────────────────────────────────────────────── MODULES

export function ModulesSection({ variant, onPick }) {
  if (variant === 'bold') return <ModulesOrbit onPick={onPick} />;
  return <ModulesGrid onPick={onPick} />;
}

export function ModulesGrid({ onPick }) {
  return (
    <section style={{ padding: '100px 24px 40px', position: 'relative' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader
          eyebrow="06 módulos"
          title="Encuentra tu módulo"
          subtitle="Cada módulo tiene su propio set de manuales, guías rápidas y videos curados por el equipo." />
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 14, marginTop: 40
        }}>
          {MODULES.map((m, i) =>
          <ModuleCard key={m.id} m={m} onPick={onPick} idx={i} />
          )}
        </div>
      </div>
    </section>);

}

export function ModuleCard({ m, onPick, idx }) {
  const Icon = Icons[m.icon];
  return (
    <a href="/app" onClick={(e) => {e.preventDefault();onPick?.(m.id);}} style={{
      position: 'relative',
      padding: 20, borderRadius: 16,
      background: 'var(--surf)', border: '1px solid var(--line)',
      display: 'flex', flexDirection: 'column', gap: 16,
      minHeight: 180, overflow: 'hidden',
      transition: 'transform .3s var(--ease-out), border-color .3s, background .3s',
      cursor: 'pointer'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.borderColor = 'var(--line-strong)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.borderColor = 'var(--line)';
    }}>
      <div aria-hidden style={{
        position: 'absolute', right: -40, top: -40, width: 160, height: 160,
        background: `radial-gradient(circle, oklch(0.75 0.22 ${m.hue} / 0.22), transparent 70%)`,
        filter: 'blur(20px)', pointerEvents: 'none'
      }} />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
        <span style={{
          width: 42, height: 42, borderRadius: 12,
          background: 'var(--surf-2)', border: '1px solid var(--line-2)',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          color: `oklch(0.80 0.18 ${m.hue})`
        }}>
          <Icon size={20} />
        </span>
        <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--fg-4)' }}>
          M{String(idx + 1).padStart(2, '0')}
        </span>
      </div>
      <div>
        <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.01em' }}>{m.label}</div>
        <p style={{ fontSize: 13, color: 'var(--fg-3)', margin: '4px 0 0', lineHeight: 1.5 }}>{m.desc}</p>
      </div>
      <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12, color: 'var(--fg-3)' }}>
        <span><b style={{ color: 'var(--fg-2)', fontFamily: 'var(--f-mono)', fontVariantNumeric: 'tabular-nums' }}>{m.count}</b> recursos</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>Explorar <IconArrow size={12} /></span>
      </div>
    </a>);

}

export function ModulesOrbit({ onPick }) {
  // Diseño orbital — núcleo central + 6 módulos en anillo
  return (
    <section style={{ padding: '120px 24px 60px', position: 'relative' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader
          eyebrow="06 órbitas de aprendizaje"
          title="Tu ERP como sistema vivo"
          subtitle="Seis módulos conectados, no seis silos. Empieza por uno — los demás se vuelven obvios." />
        

        <div style={{
          marginTop: 60, position: 'relative',
          height: 580, display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          {/* concentric rings */}
          {[260, 400, 540].map((r, i) =>
          <div key={r} style={{
            position: 'absolute', width: r, height: r, borderRadius: '50%',
            border: '1px dashed var(--line)',
            opacity: 0.5 - i * 0.12
          }} />
          )}
          <div style={{
            position: 'absolute', width: 540, height: 540, borderRadius: '50%',
            border: '1px solid var(--line)', animation: 'spin-slow 80s linear infinite'
          }} />

          {/* core */}
          <div style={{
            position: 'relative', zIndex: 2,
            width: 168, height: 168, borderRadius: '50%',
            background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.18), transparent 60%), linear-gradient(135deg, #B83A3A, #8E2D2D)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#FFFFFF', boxShadow: '0 0 60px rgba(184, 58, 58, 0.5), 0 0 120px rgba(187, 213, 218, 0.3)',
            fontFamily: 'var(--f-sans)', textAlign: 'center', padding: 16
          }}>
            <div>
              <div style={{ fontSize: 11, fontFamily: 'var(--f-mono)', opacity: 0.7, letterSpacing: '0.1em' }}>CORE</div>
              <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', marginTop: 2 }}>Procesos</div>
              <div style={{ fontSize: 11, opacity: 0.7, marginTop: 2 }}>v3.4</div>
            </div>
          </div>

          {/* orbiting modules */}
          {MODULES.map((m, i) => {
            const angle = i / MODULES.length * Math.PI * 2 - Math.PI / 2;
            const R = 240;
            const x = Math.cos(angle) * R;
            const y = Math.sin(angle) * R;
            const Icon = Icons[m.icon];
            return (
              <a key={m.id} href="/app" onClick={(e) => {e.preventDefault();onPick?.(m.id);}}
              style={{
                position: 'absolute', left: `calc(50% + ${x}px - 100px)`, top: `calc(50% + ${y}px - 56px)`,
                width: 200, padding: '14px 14px 16px',
                background: 'var(--glass-strong)',
                border: '1px solid var(--line-2)',
                borderRadius: 16,
                backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
                boxShadow: '0 10px 30px -10px rgba(0,0,0,0.6)',
                transition: 'transform .25s var(--ease-out), border-color .25s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {e.currentTarget.style.transform = 'scale(1.04)';e.currentTarget.style.borderColor = 'var(--line-strong)';}}
              onMouseLeave={(e) => {e.currentTarget.style.transform = 'scale(1)';e.currentTarget.style.borderColor = 'var(--line-2)';}}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{
                    width: 32, height: 32, borderRadius: 10,
                    background: 'var(--surf-2)', border: '1px solid var(--line-2)',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    color: `oklch(0.80 0.18 ${m.hue})`
                  }}><Icon size={16} /></span>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{m.label}</div>
                    <div style={{ fontFamily: 'var(--f-mono)', fontSize: 10, color: 'var(--fg-4)' }}>
                      M{String(i + 1).padStart(2, '0')} · {m.count} recursos
                    </div>
                  </div>
                </div>
              </a>);

          })}
        </div>
      </div>
    </section>);

}

// ───────────────────────────────────────────────────────── SECTION HEADER

export function SectionHeader({ eyebrow, title, subtitle, action }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 30, flexWrap: 'wrap' }}>
      <div style={{ maxWidth: 640 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'var(--f-mono)', fontSize: 11.5, color: 'var(--fg-3)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
          <span style={{ width: 24, height: 1, background: 'var(--acc-1)' }} /> {eyebrow}
        </div>
        <h2 style={{
          fontSize: 'clamp(28px, 3.6vw, 44px)',
          fontWeight: 600, letterSpacing: '-0.03em',
          margin: '12px 0 10px', lineHeight: 1.05
        }}>{title}</h2>
        <p style={{ color: 'var(--fg-3)', fontSize: 16, margin: 0, lineHeight: 1.55, textWrap: 'pretty' }}>{subtitle}</p>
      </div>
      {action}
    </div>);

}

// ───────────────────────────────────────────────────────── CONTINUE LEARNING

export function ContinueSection() {
  return (
    <section style={{ padding: '80px 24px', position: 'relative' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader
          eyebrow="Continúa aprendiendo"
          title="Donde te quedaste."
          subtitle="Reanuda guías abiertas, retoma manuales en progreso y revisa lo más reciente del equipo."
          action={
          <a href="/app" style={{ fontSize: 13, color: 'var(--fg-2)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              Ver todo el progreso <IconArrow size={12} />
            </a>
          } />
        

        <div style={{
          marginTop: 36,
          display: 'grid', gap: 14,
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'
        }}>
          {FEATURED.map((f) => <FeaturedCard key={f.title} f={f} />)}
        </div>
      </div>
    </section>);

}

export function FeaturedCard({ f }) {
  const isVideo = f.type === 'Video';
  return (
    <div style={{
      padding: 0, borderRadius: 18,
      background: 'var(--surf)', border: '1px solid var(--line)',
      overflow: 'hidden', display: 'flex', flexDirection: 'column',
      cursor: 'pointer', transition: 'transform .3s var(--ease-out), border-color .3s'
    }}
    onMouseEnter={(e) => {e.currentTarget.style.transform = 'translateY(-2px)';e.currentTarget.style.borderColor = 'var(--line-strong)';}}
    onMouseLeave={(e) => {e.currentTarget.style.transform = 'translateY(0)';e.currentTarget.style.borderColor = 'var(--line)';}}>
      <div style={{
        height: 160, position: 'relative', overflow: 'hidden',
        background: 'var(--surf-3)',
        borderBottom: '1px solid var(--line)'
      }}>
        {/* abstract placeholder visualization */}
        <div style={{ position: 'absolute', inset: 0,
          backgroundImage: 'repeating-linear-gradient(135deg, rgba(15, 35, 40, 0.04) 0 1px, transparent 1px 12px)'
        }} />
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--fg-4)', letterSpacing: '0.08em', textTransform: 'uppercase',
          opacity: 0.7,
        }}>cover · {f.mod.toLowerCase()}.png</div>
        <div style={{
          position: 'absolute', left: 14, top: 14,
          display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px',
          background: 'var(--glass-strong)', border: '1px solid var(--line-2)',
          borderRadius: 999, backdropFilter: 'blur(10px)',
          fontSize: 11, fontFamily: 'var(--f-mono)', color: 'var(--fg-2)'
        }}>
          {isVideo && <IconPlay size={10} />} {f.mod}
        </div>
        <div style={{
          position: 'absolute', right: 14, top: 14,
          padding: '4px 10px', borderRadius: 999, fontSize: 11, fontFamily: 'var(--f-mono)',
          background: f.level === 'Básico' ? 'var(--pill-teal-bg)' : 'var(--pill-red-bg)',
          color: f.level === 'Básico' ? 'var(--pill-teal-fg)' : 'var(--pill-red-fg)',
          border: '1px solid ' + (f.level === 'Básico' ? 'var(--pill-teal-bd)' : 'var(--pill-red-bd)')
        }}>{f.level}</div>
        {isVideo &&
        <div style={{
          position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)',
          width: 52, height: 52, borderRadius: '50%',
          background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
            <IconPlay size={20} />
          </div>
        }
      </div>
      <div style={{ padding: '18px 20px 20px', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
        <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600, letterSpacing: '-0.01em' }}>{f.title}</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 12, color: 'var(--fg-3)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap' }}><IconClock size={11} /> {f.time}</span>
          <span style={{ width: 3, height: 3, background: 'var(--fg-4)', borderRadius: 3 }} />
          <span>{f.type}</span>
        </div>
        {/* progress */}
        <div style={{ marginTop: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--fg-3)', marginBottom: 6, fontFamily: 'var(--f-mono)' }}>
            <span>PROGRESO</span><span>{f.progress}%</span>
          </div>
          <div style={{ height: 4, background: 'var(--surf-3)', borderRadius: 4, overflow: 'hidden' }}>
            <div style={{
              width: `${f.progress}%`, height: '100%',
              background: 'linear-gradient(90deg, #B83A3A, #8E2D2D)'
            }} />
          </div>
        </div>
      </div>
    </div>);

}

// ───────────────────────────────────────────────────────── FEATURES

export function FeaturesSection() {
  const cards = [
  { icon: 'IconCommand', t: 'Búsqueda global', d: 'Comando rápido (⌘K) que entiende sinónimos y mostrará pasos exactos del manual.' },
  { icon: 'IconLightbulb', t: 'Tips contextuales', d: 'Alertas, advertencias y consejos rescatados de la operación diaria del equipo.' },
  { icon: 'IconChart', t: 'Progreso por persona', d: 'Cada quien ve sus rutas, sus pendientes y su avance — sin promedios engañosos.' },
  { icon: 'IconPlay', t: 'Video + manual', d: 'Cada paso del manual está enlazado al segundo exacto del video correspondiente.' },
  { icon: 'IconBookmark', t: 'Favoritos y carpetas', d: 'Organiza por proyecto, área o tu propio sistema. Acceso desde cualquier pantalla.' },
  { icon: 'IconShield', t: 'Permisos por área', d: 'Cada módulo respeta los permisos del ERP. Solo ves lo que te corresponde.' }];

  return (
    <section style={{ padding: '80px 24px', position: 'relative' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader
          eyebrow="por qué funciona"
          title="Documentación que se siente como producto."
          subtitle="No es un Word con capturas. Es una plataforma diseñada para que aprender el ERP sea cómodo y rápido — incluso para usuarios no técnicos." />
        
        <div style={{
          marginTop: 40,
          display: 'grid', gap: 1,
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          background: 'var(--line)',
          border: '1px solid var(--line)',
          borderRadius: 18, overflow: 'hidden'
        }}>
          {cards.map((c) => {
            const I = Icons[c.icon];
            return (
              <div key={c.t} style={{ background: 'var(--bg)', padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: 'linear-gradient(135deg, rgba(184, 58, 58, 0.18), rgba(187, 213, 218, 0.12))',
                  border: '1px solid var(--line-2)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--acc-1)'
                }}><I size={17} /></span>
                <h3 style={{ margin: 0, fontSize: 17, fontWeight: 600, letterSpacing: '-0.01em' }}>{c.t}</h3>
                <p style={{ margin: 0, color: 'var(--fg-3)', fontSize: 13.5, lineHeight: 1.55 }}>{c.d}</p>
              </div>);

          })}
        </div>
      </div>
    </section>);

}

// ───────────────────────────────────────────────────────── UPDATES TICKER + FAQ + CTA

export function UpdatesSection({ variant }) {
  if (variant === 'bold') {
    return (
      <section style={{ padding: '60px 0 80px', overflow: 'hidden', position: 'relative' }}>
        <div style={{ maxWidth: 1280, padding: '0 24px', margin: '0 auto' }}>
          <SectionHeader
            eyebrow="changelog en vivo"
            title="Lo último en Procesos."
            subtitle="Cada cambio del ERP se documenta aquí — con responsable, fecha y captura del antes y el después." />
          
        </div>
        <div style={{ marginTop: 36, position: 'relative', maskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)' }}>
          <div style={{ display: 'flex', gap: 14, width: 'max-content', animation: 'ticker 40s linear infinite' }}>
            {[...UPDATES, ...UPDATES, ...UPDATES].map((u, i) =>
            <UpdateChip key={i} u={u} />
            )}
          </div>
        </div>
      </section>);

  }
  return (
    <section style={{ padding: '60px 24px 80px', position: 'relative' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader
          eyebrow="Últimas actualizaciones"
          title="Cambios recientes del ERP."
          subtitle="Cada actualización del sistema queda documentada con responsable, fecha y notas del cambio." />
        
        <div style={{ marginTop: 32, display: 'grid', gap: 10 }}>
          {UPDATES.map((u, i) =>
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 16,
            padding: '16px 20px', borderRadius: 12,
            background: 'var(--surf)', border: '1px solid var(--line)'
          }}>
              <UpdateTag tag={u.tag} />
              <span style={{ fontSize: 14.5, color: 'var(--fg)', flex: 1 }}>{u.text}</span>
              <span style={{ fontSize: 12, color: 'var(--fg-3)', fontFamily: 'var(--f-mono)' }}>{u.when}</span>
            </div>
          )}
        </div>
      </div>
    </section>);

}

export function UpdateTag({ tag }) {
  const colors = {
    'Nuevo': { bg: 'var(--pill-red-bg)', fg: 'var(--pill-red-fg)', bd: 'var(--pill-red-bd)' },
    'Mejorado': { bg: 'var(--pill-teal-bg)', fg: 'var(--pill-teal-fg)', bd: 'var(--pill-teal-bd)' },
    'Corregido': { bg: 'var(--pill-amber-bg)', fg: 'var(--pill-amber-fg)', bd: 'var(--pill-amber-bd)' },
    'Capacitación': { bg: 'var(--pill-pink-bg)', fg: 'var(--pill-pink-fg)', bd: 'var(--pill-pink-bd)' }
  }[tag] || { bg: 'var(--chip)', fg: 'var(--fg-2)', bd: 'var(--line)' };
  return <span style={{ padding: '3px 9px', borderRadius: 999, fontSize: 10.5, fontFamily: 'var(--f-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', background: colors.bg, color: colors.fg, border: '1px solid ' + colors.bd, whiteSpace: 'nowrap' }}>{tag}</span>;
}

export function UpdateChip({ u }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 12,
      padding: '14px 18px', borderRadius: 14,
      background: 'var(--surf)', border: '1px solid var(--line)',
      whiteSpace: 'nowrap', minWidth: 380
    }}>
      <UpdateTag tag={u.tag} />
      <span style={{ fontSize: 14, color: 'var(--fg)' }}>{u.text}</span>
      <span style={{ fontSize: 12, color: 'var(--fg-3)', fontFamily: 'var(--f-mono)', marginLeft: 'auto' }}>{u.when}</span>
    </div>);

}

export function FAQSection() {
  const [open, setOpen] = React.useState(0);
  return (
    <section style={{ padding: '80px 24px', position: 'relative' }}>
      <div style={{ maxWidth: 920, margin: '0 auto' }}>
        <SectionHeader
          eyebrow="preguntas frecuentes"
          title="Las dudas que repiten más."
          subtitle="Si no encuentras lo que buscas, escríbele al equipo de soporte directamente desde la plataforma." />
        
        <div style={{ marginTop: 36, borderRadius: 18, border: '1px solid var(--line)', background: 'var(--surf)', overflow: 'hidden' }}>
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} style={{ borderBottom: i < FAQS.length - 1 ? '1px solid var(--line)' : 'none' }}>
                <button onClick={() => setOpen(isOpen ? -1 : i)} style={{
                  width: '100%', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left',
                  padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 14,
                  color: 'var(--fg)', fontFamily: 'inherit'
                }}>
                  <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--fg-4)' }}>0{i + 1}</span>
                  <span style={{ fontSize: 15.5, fontWeight: 500, flex: 1 }}>{f.q}</span>
                  <span style={{
                    width: 28, height: 28, borderRadius: 8, background: 'var(--surf-2)', border: '1px solid var(--line-2)',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'transform .3s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                  }}><IconChevD size={14} /></span>
                </button>
                <div style={{
                  maxHeight: isOpen ? 240 : 0, overflow: 'hidden',
                  transition: 'max-height .35s var(--ease-out)'
                }}>
                  <div style={{ padding: '0 24px 22px 56px', color: 'var(--fg-2)', fontSize: 14.5, lineHeight: 1.6 }}>{f.a}</div>
                </div>
              </div>);

          })}
        </div>
      </div>
    </section>);

}

export function FinalCTA({ onEnterApp }) {
  return (
    <section style={{ padding: '60px 24px 120px', position: 'relative' }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto',
        position: 'relative',
        padding: '60px 40px', borderRadius: 28, overflow: 'hidden',
        background: 'linear-gradient(135deg, rgba(184, 58, 58, 0.12), rgba(187, 213, 218, 0.10))',
        border: '1px solid var(--line-2)'
      }}>
        <div aria-hidden style={{ position: 'absolute', inset: -2, backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)', backgroundSize: '20px 20px', maskImage: 'radial-gradient(ellipse 60% 80% at 50% 50%, black, transparent)' }} />
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 30, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: 600 }}>
            <h2 style={{ fontSize: 'clamp(28px, 3.4vw, 44px)', margin: 0, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1.05 }}>
              Empieza por tu primer módulo.
            </h2>
            <p style={{ marginTop: 16, fontSize: 16, color: 'var(--fg-2)', lineHeight: 1.55 }}>
              En menos de cinco minutos vas a haber completado tu primera guía. El equipo ya hizo lo difícil.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={onEnterApp} style={{
              padding: '13px 22px', borderRadius: 12,
              background: 'linear-gradient(180deg, #B83A3A, #8E2D2D)', color: '#FFFFFF',
              border: 'none', fontWeight: 600, fontSize: 14.5, cursor: 'pointer',
              display: 'inline-flex', alignItems: 'center', gap: 8,
              boxShadow: '0 10px 30px -10px rgba(184, 58, 58, 0.6), 0 1px 0 rgba(255,255,255,0.25) inset'
            }}>Entrar a Procesos <IconArrow size={14} /></button>
          </div>
        </div>
      </div>
    </section>);

}

// ───────────────────────────────────────────────────────── TOPBAR + FOOTER

export function TopNav({ onEnterApp, onToggleTheme, theme }) {
  return (
    <header style={{
      position: 'fixed', top: 16, left: 0, right: 0, zIndex: 100,
      display: 'flex', justifyContent: 'center', pointerEvents: 'none'
    }}>
      <nav style={{
        pointerEvents: 'auto',
        display: 'flex', alignItems: 'center', gap: 26,
        padding: '8px 8px 8px 18px', borderRadius: 999,
        background: 'var(--glass-strong)',
        border: '1px solid var(--line-2)',
        backdropFilter: 'blur(20px) saturate(160%)',
        WebkitBackdropFilter: 'blur(20px) saturate(160%)',
        boxShadow: '0 1px 0 rgba(255,255,255,0.06) inset, 0 10px 30px -10px rgba(0,0,0,0.6)'
      }}>
        <a href="/app" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 600, fontSize: 14.5, letterSpacing: '-0.01em' }}>
          <IconLogo size={22} /> Procesos
        </a>
        <div style={{ display: 'flex', gap: 4, color: 'var(--fg-2)', fontSize: 13.5 }}>
          {['Módulos', 'Manuales', 'Videos', 'Equipo', 'Novedades'].map((l, i) =>
          <a key={l} href="/app" style={{ padding: '6px 12px', borderRadius: 999 }}>{l}</a>
          )}
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <button onClick={onToggleTheme} aria-label="Tema" title="Tema" style={{
            width: 34, height: 34, borderRadius: 999,
            background: 'var(--chip)', border: '1px solid var(--line)',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--fg-2)', cursor: 'pointer'
          }}>
            {theme === 'dark' ? <IconSun size={15} /> : <IconMoon size={15} />}
          </button>
          <button onClick={onEnterApp} style={{
            padding: '8px 16px', borderRadius: 999,
            background: 'linear-gradient(135deg, #B83A3A, #8E2D2D)', color: '#FFFFFF',
            border: 'none', fontSize: 13.5, fontWeight: 600, cursor: 'pointer',
            display: 'inline-flex', alignItems: 'center', gap: 6
          }}>Entrar <IconArrow size={12} /></button>
        </div>
      </nav>
    </header>);

}

export function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--line)', padding: '40px 24px 30px', fontSize: 13, color: 'var(--fg-3)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          <IconLogo size={18} />
          <span style={{ color: 'var(--fg-2)', fontWeight: 600 }}>Procesos</span>
          <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11 }}>v3.4.1</span>
        </div>
        <div style={{ display: 'flex', gap: 22 }}>
          {['Soporte', 'Status', 'Privacidad', 'Equipo', 'Contacto'].map((x) => <a key={x} href="/app">{x}</a>)}
        </div>
        <div style={{ fontFamily: 'var(--f-mono)', fontSize: 11 }}>© 2026 · todos los derechos</div>
      </div>
    </footer>);

}

// ───────────────────────────────────────────────────────── LANDING ROOT

/**
 * Portal panorámico principal (Landing Page) para la plataforma de capacitación.
 *
 * @remarks
 * **Decisiones de diseño y UI:**
 * Implementa dos grandes ecosistemas visuales controlados por una propiedad superior.
 * La variante novedosa utiliza oscuridades profundas con mallas radiales y una
 * disposición orbital para las tarjetas de navegación, enfocándose en un impacto inmersivo
 * libre de bordes marcados. La variante conservadora recurre a grillas rectilíneas
 * y alto contraste para audiencias más analíticas. El diseño respeta ampliamente los espacios 
 * negativos (márgenes y paddings generosos) para disipar el ruido visual, dirigiendo 
 * la mirada exclusivamente al contenido de valor y a la estructura tipográfica de corte editorial.
 *
 * @param variant - Esquema estético maestro a renderizar.
 * @param theme - Polaridad cromática actual (claro u oscuro).
 * @param onToggleTheme - Transmisor global del evento de alteración cromática.
 * @param onEnterApp - Acción que teletransporta al contexto documental cerrado.
 * @param onPickModule - Disparador invocado al perforar hacia un módulo educativo concreto.
 */
export function Landing({ variant, theme, onToggleTheme, onEnterApp, onPickModule }) {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <TopNav onEnterApp={() => window.location.href='/app'} onToggleTheme={onToggleTheme} theme={theme} />
      <Hero variant={variant} onEnterApp={() => window.location.href='/app'} />
      <ModulesSection variant={variant} onPick={onPickModule} />
      <ContinueSection />
      <FeaturesSection />
      <UpdatesSection variant={variant} />
      <FAQSection />
      <FinalCTA onEnterApp={() => window.location.href='/app'} />
      <Footer />
    </div>);

}

