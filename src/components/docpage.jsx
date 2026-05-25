import React from 'react';
import * as Icons from './icons.jsx';
import { IconSearch, IconArrow, IconArrowUp, IconChevR, IconChevD, IconCheck, IconSun, IconMoon, IconClock, IconBook, IconPlay, IconStar, IconBookmark, IconHome, IconCart, IconReceipt, IconBox, IconUsers, IconWallet, IconCalc, IconChart, IconSpark, IconLayers, IconFlash, IconShield, IconCommand, IconFilter, IconCode, IconBolt, IconCircle, IconDot, IconExternal, IconCopy, IconLink, IconHash, IconList, IconGrid, IconLock, IconLightbulb, IconWarn, IconInfo, IconUser, IconBell, IconQ, IconClose, IconRefresh, IconEye, IconLogo } from './icons.jsx';


/**
 * Arreglo estructurado de los marcadores para la Tabla de Contenidos (TOC).
 *
 * @remarks
 * Mapea los identificadores lógicos del documento con sus etiquetas legibles.
 * Permite renderizar jerarquías y sincronizar el estado de lectura activo 
 * basándose en el desplazamiento vertical sin mutar el contenido textual principal.
 */
export const TOC = [
  { id: 'introduccion', label: 'Introducción' },
  { id: 'prerequisitos', label: 'Pre-requisitos' },
  { id: 'paso-1', label: '1. Conciliaciones',  sub: true },
  { id: 'paso-2', label: '2. Ajustes',          sub: true },
  { id: 'paso-3', label: '3. Pólizas',          sub: true },
  { id: 'paso-4', label: '4. Reportes',         sub: true },
  { id: 'errores', label: 'Errores comunes' },
  { id: 'faq', label: 'Preguntas frecuentes' },
];

/**
 * Contenedor principal que renderiza el contenido de la documentación y su estructura auxiliar.
 *
 * @remarks
 * **Decisiones de diseño y UI:**
 * DocPage utiliza un contenedor con un ancho máximo estricto para el artículo central.
 * Esta restricción garantiza que la longitud de línea sea óptima para la lectura ocular,
 * promoviendo un ritmo descansado. La Tabla de Contenidos (TOC) se ubica de forma pegajosa 
 * a la derecha, manteniendo la arquitectura de navegación siempre disponible sin interrumpir
 * el flujo vertical principal. El uso de la API de IntersectionObserver evita el redibujo constante,
 * asegurando un rendimiento alto al retroalimentar la posición del lector de manera precisa.
 *
 * @param variant - Disposición visual arquitectónica a utilizar.
 */
export function DocPage({ variant }) {
  const [active, setActive] = React.useState('introduccion');
  const [completed, setCompleted] = React.useState(false);

    React.useEffect(() => {
    const scroller = document.getElementById('doc-scroll');
    if (!scroller) return;
    const els = TOC.map(t => document.getElementById(t.id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      const top = entries.filter(e => e.isIntersecting).sort((a,b) => a.target.offsetTop - b.target.offsetTop)[0];
      if (top) setActive(top.target.id);
    }, { root: scroller, rootMargin: '-15% 0px -70% 0px', threshold: 0 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    const scroller = document.getElementById('doc-scroll');
    if (el && scroller) {
      scroller.scrollTo({ top: el.offsetTop - 24, behavior: 'smooth' });
    }
  };

  return (
    <div id="doc-scroll" className="scroll" style={{
      flex: 1, overflowY: 'auto', height: 'calc(100vh - 53px)', position: 'relative',
    }}>
            <DocHero completed={completed} onToggleComplete={()=>setCompleted(c=>!c)} />

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 240px', maxWidth: 1240, margin: '0 auto', padding: '0 32px 80px', gap: 48 }}>
        <article style={{ minWidth: 0, fontSize: 16, lineHeight: 1.7, color: 'var(--fg-2)' }}>

          <Section id="introduccion" title="Introducción">
            <p>
              El <b style={{ color: 'var(--fg)' }}>cierre mensual</b> es el momento donde la contabilidad se vuelve un espejo
              fiel del mes que pasó. Este manual te lleva por los <b style={{ color: 'var(--fg)' }}>siete pasos</b> que sigue el equipo de
              Procesos para cerrar el mes con cero sorpresas — y dejarlo todo listo para dirección antes del día 8.
            </p>
            <p>
              No es una checklist; es un flujo. Si haces los pasos en orden, los reportes salen bien la primera vez.
            </p>

            <Callout kind="tip" title="Cuándo usar este manual">
              Idealmente al cierre de cada mes operativo. También funciona como guía para auditorías internas
              o cuando entras nueva al equipo y necesitas entender el ritmo contable.
            </Callout>
          </Section>

          <Section id="prerequisitos" title="Pre-requisitos">
            <p>Antes de comenzar verifica que tengas:</p>
            <ul style={{ paddingLeft: 22, margin: '8px 0 16px', display: 'grid', gap: 6 }}>
              <li>Permisos de <code className="mono" style={{ background: 'var(--chip)', padding: '1px 6px', borderRadius: 5, fontSize: 13 }}>contabilidad.cierre</code> en el ERP.</li>
              <li>Acceso a los archivos OFX del mes para cada banco activo.</li>
              <li>El reporte de inconsistencias del mes anterior, revisado.</li>
            </ul>

            <Callout kind="warn" title="No avances con saldos rojos">
              Si la conciliación del mes anterior tiene saldos pendientes, el cierre actual va a heredar el problema.
              Resuelve primero — luego cierra.
            </Callout>
          </Section>

          <StepHeader />

          <Step
            id="paso-1" num="01"
            title="Revisar saldos y conciliaciones"
            time="2 min"
            done={true}
          >
            <p>
              Entra a <b style={{ color: 'var(--fg)' }}>Contabilidad → Conciliación bancaria</b> y verifica que el saldo final del ERP
              coincida con el estado de cuenta de cada banco. La diferencia debe ser exactamente cero.
            </p>

            <Screenshot caption="Pantalla de conciliación con dos bancos en verde y uno pendiente."/>

            <Callout kind="tip">
              Usa el atajo <span className="kbd">G</span> <span className="kbd">B</span> para saltar directo al módulo de bancos.
            </Callout>
          </Step>

          <Step
            id="paso-2" num="02"
            title="Capturar ajustes de fin de mes"
            time="3 min"
            done={true}
          >
            <p>
              Los ajustes recurrentes (depreciaciones, amortizaciones, devengos) ya están plantilladas. Solo confirma
              importes y cuentas — el sistema te avisa si algo cambió respecto al mes anterior.
            </p>

            <CodeBlock lang="bash" lines={[
              { n: 1, t: '$ procesos contabilidad:ajustes --mes=05-2026' },
              { n: 2, t: '✓  12 plantillas cargadas', dim: true },
              { n: 3, t: '✓  importes validados',     dim: true },
              { n: 4, t: '!  1 cuenta cerró el mes pasado — revisa "Servicios subcontratados"', warn: true },
            ]}/>

            <Callout kind="info" title="Plantillas vs captura manual">
              Si tu ajuste no está plantillado, captúralo desde la pestaña <b>Manuales</b>. Al guardar, el sistema te preguntará si quieres convertirlo en plantilla.
            </Callout>
          </Step>

          <Step
            id="paso-3" num="03"
            title="Generar pólizas automáticas"
            time="4 min"
            active={true}
          >
            <p>
              Con los ajustes capturados, el sistema genera automáticamente las pólizas del cierre. Revisa el resumen
              antes de aplicar — una vez aplicadas, requieren reversión manual para corregir.
            </p>

            <CompareBlock />

            <Callout kind="warn" title="Punto sin retorno">
              Aplicar pólizas es definitivo dentro del periodo. Si necesitas corregir, tendrás que generar una póliza
              de reversión y documentar el cambio en el log del cierre.
            </Callout>

            <VideoBlock />
          </Step>

          <Step
            id="paso-4" num="04"
            title="Validar reportes con dirección"
            time="3 min"
          >
            <p>
              Genera el paquete ejecutivo (P&amp;L, balance, flujo) y compártelo en el canal <code className="mono" style={{ background: 'var(--chip)', padding: '1px 6px', borderRadius: 5, fontSize: 13 }}>#contabilidad-cierre</code>.
              El sistema envía un resumen automático con los KPIs principales.
            </p>

            <CardsRow/>
          </Step>

          <Section id="errores" title="Errores comunes">
            <ErrorsGrid />
          </Section>

          <Section id="faq" title="Preguntas frecuentes">
            <FAQList />
          </Section>

          <DocFooter />
        </article>

                <aside style={{ position: 'sticky', top: 84, alignSelf: 'start', maxHeight: 'calc(100vh - 120px)', overflowY: 'auto' }}>
          <div style={{
            fontFamily: 'var(--f-mono)', fontSize: 10.5, color: 'var(--fg-4)',
            textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12,
          }}>En esta página</div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 0, borderLeft: '1px solid var(--line)' }}>
            {TOC.map(t => (
              <a key={t.id} href={'#'+t.id} onClick={(e)=>{ e.preventDefault(); scrollTo(t.id); }} style={{
                padding: t.sub ? '5px 14px 5px 26px' : '6px 14px',
                fontSize: t.sub ? 13 : 13.5,
                color: active === t.id ? 'var(--fg)' : 'var(--fg-3)',
                fontWeight: active === t.id ? 600 : 400,
                marginLeft: -1,
                borderLeft: '2px solid ' + (active === t.id ? 'var(--acc-1)' : 'transparent'),
                transition: 'color .2s, border-color .2s',
              }}>{t.label}</a>
            ))}
          </nav>

                    <div style={{ marginTop: 22, padding: 14, borderRadius: 12, background: 'var(--surf)', border: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 12, color: 'var(--fg-3)' }}>¿Te sirvió este manual?</div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button style={{ flex: 1, padding: '7px 0', borderRadius: 8, background: 'var(--chip)', border: '1px solid var(--line)', color: 'var(--fg-2)', cursor: 'pointer', fontSize: 12 }}>👍 Sí</button>
              <button style={{ flex: 1, padding: '7px 0', borderRadius: 8, background: 'var(--chip)', border: '1px solid var(--line)', color: 'var(--fg-2)', cursor: 'pointer', fontSize: 12 }}>👎 No</button>
            </div>
            <div style={{ height: 1, background: 'var(--line)' }}/>
            <button style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--fg-2)', background: 'transparent', border: 'none', cursor: 'pointer', padding: 0, fontFamily: 'inherit', textAlign: 'left' }}>
              <IconBookmark size={13}/> Guardar en favoritos
            </button>
            <button style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--fg-2)', background: 'transparent', border: 'none', cursor: 'pointer', padding: 0, fontFamily: 'inherit', textAlign: 'left' }}>
              <IconLink size={13}/> Copiar link
            </button>
            <button style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--fg-2)', background: 'transparent', border: 'none', cursor: 'pointer', padding: 0, fontFamily: 'inherit', textAlign: 'left' }}>
              <IconExternal size={13}/> Exportar PDF
            </button>
          </div>

                    <div style={{ marginTop: 16, padding: 14, borderRadius: 12, background: 'var(--surf)', border: '1px solid var(--line)' }}>
            <div style={{ fontSize: 11, color: 'var(--fg-4)', fontFamily: 'var(--f-mono)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Mantenido por</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: -8, marginTop: 10 }}>
              {[['LR','#B83A3A'],['JM','#BBD5DA'],['AC','#f59e0b']].map(([i,c],k)=> (
                <span key={k} style={{ marginLeft: k===0?0:-8, width: 28, height: 28, borderRadius: 999, background: c, color: '#FFFFFF', display: 'inline-flex', alignItems:'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, border: '2px solid var(--surf)' }}>{i}</span>
              ))}
              <span style={{ marginLeft: 10, fontSize: 12, color: 'var(--fg-3)' }}>3 contribuidores</span>
            </div>
            <div style={{ marginTop: 10, fontSize: 11.5, color: 'var(--fg-3)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <IconRefresh size={12}/> Actualizado hace 4 días
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}


/**
 * Encabezado principal que enmarca conceptualmente el documento de capacitación.
 *
 * @remarks
 * **Decisiones de diseño y UI:**
 * Emplea tipografía de gran escala mediante clamp para el título, priorizando un impacto inicial fuerte
 * pero adaptativo al ancho de la pantalla. Los fondos gradientes y el control sutil del alto de línea
 * evitan el apelmazamiento del texto. La inclusión de métricas en formato de píldoras expone de inmediato
 * el nivel de esfuerzo requerido, gestionando la expectativa del usuario en un entorno libre de desorden.
 *
 * @param completed - Indicador booleano que refleja si el usuario asimiló el material.
 * @param onToggleComplete - Mutador accionado para registrar o deshacer la asimilación del curso.
 */
export function DocHero({ completed, onToggleComplete }) {
  return (
    <div style={{ position: 'relative', overflow: 'hidden', borderBottom: '1px solid var(--line)' }}>
      <div aria-hidden style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 60% at 20% 10%, rgba(184, 58, 58, 0.18), transparent 60%), radial-gradient(ellipse 60% 60% at 90% 30%, rgba(187, 213, 218, 0.12), transparent 60%)',
        pointerEvents: 'none',
      }}/>
      <div style={{ position: 'relative', maxWidth: 1240, margin: '0 auto', padding: '40px 32px 36px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--fg-3)', fontSize: 12, fontFamily: 'var(--f-mono)' }}>
          <IconBook size={12}/> CONTABILIDAD
          <IconChevR size={11}/> Cierre mensual
        </div>

        <h1 style={{
          fontSize: 'clamp(36px, 4.6vw, 56px)', fontWeight: 600,
          letterSpacing: '-0.03em', lineHeight: 1.02,
          margin: '14px 0 14px', textWrap: 'balance',
        }}>
          Cierre mensual <span className="text-grad">sin sorpresas</span>
        </h1>

        <p style={{ fontSize: 17, color: 'var(--fg-2)', maxWidth: 720, margin: 0, lineHeight: 1.55, textWrap: 'pretty' }}>
          Un flujo de siete pasos para cerrar el mes con confianza: conciliaciones, ajustes, revisión
          de pólizas y reportes financieros listos para dirección antes del día 8.
        </p>

                <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <Pill kind="purple" icon="IconBolt" label="Intermedio"/>
          <Pill icon="IconClock" label="12 min lectura"/>
          <Pill icon="IconLayers" label="7 pasos"/>
          <Pill icon="IconPlay" label="2 videos"/>
          <Pill icon="IconRefresh" label="Actualizado · 17 may"/>
          <div style={{ flex: 1 }}/>
          <button onClick={onToggleComplete} style={{
            padding: '9px 14px', borderRadius: 10,
            background: completed ? 'linear-gradient(135deg, #B83A3A, #8E2D2D)' : 'var(--chip)',
            color: completed ? '#0a0a14' : 'var(--fg-2)',
            border: completed ? 'none' : '1px solid var(--line-2)',
            fontWeight: 600, fontSize: 12.5, cursor: 'pointer', fontFamily: 'inherit',
            display: 'inline-flex', alignItems: 'center', gap: 6, whiteSpace: 'nowrap',
          }}>
            <IconCheck size={13} stroke={2.4}/> {completed ? 'Completado' : 'Marcar como leído'}
          </button>
        </div>

                <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 11, fontFamily: 'var(--f-mono)', color: 'var(--fg-3)', letterSpacing: '0.06em' }}>PROGRESO</span>
          <div style={{ flex: 1, height: 4, background: 'var(--surf-3)', borderRadius: 4, overflow: 'hidden', maxWidth: 360 }}>
            <div style={{ width: '42%', height: '100%', background: 'linear-gradient(90deg, #B83A3A, #8E2D2D)' }}/>
          </div>
          <span style={{ fontSize: 11.5, color: 'var(--fg-2)', fontFamily: 'var(--f-mono)' }}>3 de 7 pasos</span>
        </div>
      </div>
    </div>
  );
}

export function Pill({ icon, label, kind }) {
  const Icon = Icons[icon];
  const styles = {
    purple: { bg: 'var(--pill-red-bg)', fg: 'var(--pill-red-fg)', bd: 'var(--pill-red-bd)' },
  }[kind] || { bg: 'var(--chip)', fg: 'var(--fg-2)', bd: 'var(--line-2)' };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '5px 11px', borderRadius: 999,
      background: styles.bg, color: styles.fg, border: '1px solid '+styles.bd,
      fontSize: 12, fontFamily: 'var(--f-sans)',
    }}>
      <Icon size={12}/> {label}
    </span>
  );
}


export function Section({ id, title, children }) {
  return (
    <section id={id} style={{ paddingTop: 40, scrollMarginTop: 80 }}>
      <h2 style={{
        fontSize: 26, fontWeight: 600, letterSpacing: '-0.02em',
        color: 'var(--fg)', margin: '0 0 14px',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <a href={'#'+id} style={{ color: 'var(--fg-4)', display: 'inline-flex', alignItems: 'center' }}>
          <IconHash size={16}/>
        </a>
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}

export function StepHeader() {
  return (
    <div style={{
      marginTop: 56, padding: '20px 22px', borderRadius: 16,
      background: 'linear-gradient(135deg, rgba(184, 58, 58, 0.10), rgba(187, 213, 218, 0.06))',
      border: '1px solid var(--line-2)',
      display: 'flex', alignItems: 'center', gap: 14,
    }}>
      <span style={{
        width: 38, height: 38, borderRadius: 10,
        background: 'var(--surf-2)', border: '1px solid var(--line-2)',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--acc-1)',
      }}><IconLayers size={18}/></span>
      <div>
        <div style={{ fontSize: 13, color: 'var(--fg)', fontWeight: 600 }}>El flujo de 7 pasos</div>
        <div style={{ fontSize: 12.5, color: 'var(--fg-3)' }}>Los pasos están diseñados para ejecutarse en orden. Cada uno marca el siguiente como disponible.</div>
      </div>
    </div>
  );
}

export function Step({ id, num, title, time, done, active, children }) {
  return (
    <section id={id} style={{ paddingTop: 36, scrollMarginTop: 80 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
        <span style={{
          width: 38, height: 38, borderRadius: 10,
          fontFamily: 'var(--f-mono)', fontSize: 13.5, fontWeight: 600,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          background: done ? 'linear-gradient(135deg, #B83A3A, #8E2D2D)' :
                     active ? 'var(--pill-red-bg)' : 'var(--surf-2)',
          color: done ? '#FFFFFF' : active ? 'var(--pill-red-fg)' : 'var(--fg-3)',
          border: done ? 'none' : '1px solid ' + (active ? 'var(--pill-red-bd)' : 'var(--line-2)'),
        }}>{done ? <IconCheck size={16} stroke={2.6}/> : num}</span>
        <h3 style={{ margin: 0, fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em', flex: 1 }}>{title}</h3>
        <span style={{ fontSize: 12, color: 'var(--fg-3)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <IconClock size={12}/> {time}
        </span>
      </div>
      <div style={{ paddingLeft: 52, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {children}
      </div>
    </section>
  );
}

// ─── Callouts, code, screenshot, video ──────────────────────

export function Callout({ kind = 'info', title, children }) {
  const map = {
    info:  { color: 'var(--pill-teal-fg)',   bg: 'var(--pill-teal-bg)',   bd: 'var(--pill-teal-bd)',   icon: 'IconInfo',       label: 'Nota' },
    tip:   { color: 'var(--pill-amber-fg)',  bg: 'var(--pill-amber-bg)',  bd: 'var(--pill-amber-bd)',  icon: 'IconLightbulb',  label: 'Tip' },
    warn:  { color: 'var(--pill-orange-fg)', bg: 'var(--pill-orange-bg)', bd: 'var(--pill-orange-bd)', icon: 'IconWarn',       label: 'Atención' },
  };
  const c = map[kind];
  const Icon = Icons[c.icon];
  return (
    <div style={{
      padding: '14px 16px 14px 14px', borderRadius: 12,
      background: c.bg, border: '1px solid '+c.bd,
      display: 'flex', gap: 12, alignItems: 'flex-start',
    }}>
      <span style={{ color: c.color, marginTop: 2 }}><Icon size={16}/></span>
      <div style={{ flex: 1, fontSize: 14.5, color: 'var(--fg-2)', lineHeight: 1.55 }}>
        <div style={{ color: c.color, fontFamily: 'var(--f-mono)', fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: title ? 4 : 0 }}>
          {title || c.label}
        </div>
        {children}
      </div>
    </div>
  );
}

export function CodeBlock({ lang, lines }) {
  return (
    <div style={{
      borderRadius: 12, overflow: 'hidden',
      border: '1px solid var(--line-2)', background: '#0a0a12',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '8px 12px', borderBottom: '1px solid var(--line)',
        background: 'rgba(255,255,255,0.02)',
      }}>
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#ff5f57' }}/>
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#febc2e' }}/>
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#28c840' }}/>
        <span style={{ marginLeft: 8, fontFamily: 'var(--f-mono)', fontSize: 10.5, color: 'var(--fg-4)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{lang}</span>
        <div style={{ flex: 1 }}/>
        <button style={{ background: 'transparent', border: 'none', color: 'var(--fg-3)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11 }}>
          <IconCopy size={11}/> Copiar
        </button>
      </div>
      <pre style={{ margin: 0, padding: '14px 16px', fontFamily: 'var(--f-mono)', fontSize: 12.5, lineHeight: 1.7, color: '#e5e5ef', overflowX: 'auto' }}>
        {lines.map((l, i) => (
          <div key={i} style={{ display: 'flex', gap: 14 }}>
            <span style={{ color: 'var(--fg-4)', userSelect: 'none', minWidth: 18, textAlign: 'right' }}>{l.n}</span>
            <span style={{
              color: l.warn ? '#fb923c' : l.dim ? '#86869a' : '#e5e5ef',
            }}>{l.t}</span>
          </div>
        ))}
      </pre>
    </div>
  );
}

export function Screenshot({ caption }) {
  return (
    <figure style={{ margin: 0 }}>
      <div style={{
        position: 'relative', borderRadius: 12, overflow: 'hidden',
        border: '1px solid var(--line-2)',
        background: 'linear-gradient(135deg, rgba(184, 58, 58, 0.08), rgba(187, 213, 218, 0.05))',
        aspectRatio: '16/9',
      }}>
        {/* striped pattern + label */}
        <div style={{ position: 'absolute', inset: 0,
          backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.025) 0 1px, transparent 1px 12px)',
        }}/>
        <div style={{
          position: 'absolute', inset: 12, borderRadius: 8,
          border: '1px dashed var(--line-strong)',
          display: 'flex', flexDirection: 'column',
          background: 'rgba(0,0,0,0.18)',
        }}>
          {/* fake window chrome */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 10px', borderBottom: '1px solid var(--line)' }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#ff5f57' }}/>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#febc2e' }}/>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#28c840' }}/>
            <span style={{ marginLeft: 8, fontFamily: 'var(--f-mono)', fontSize: 10, color: 'var(--fg-4)' }}>conciliación · mayo 2026</span>
          </div>
          <div style={{ flex: 1, display: 'grid', placeItems: 'center' }}>
            <div style={{ textAlign: 'center', color: 'var(--fg-3)', fontFamily: 'var(--f-mono)', fontSize: 12, letterSpacing: '0.08em' }}>
              <div style={{ opacity: 0.7 }}>[ CAPTURA DE PANTALLA ]</div>
              <div style={{ fontSize: 10.5, color: 'var(--fg-4)', marginTop: 4 }}>conciliacion-bancaria.png</div>
            </div>
          </div>
        </div>
      </div>
      {caption && (
        <figcaption style={{ marginTop: 8, fontSize: 12.5, color: 'var(--fg-3)', fontStyle: 'italic' }}>{caption}</figcaption>
      )}
    </figure>
  );
}

export function CompareBlock() {
  const rows = [
    ['Servicios subcontratados', '$  48,200.00', '$  51,400.00', 'up'],
    ['Depreciación mensual',     '$  12,800.00', '$  12,800.00', 'flat'],
    ['Provisión vacaciones',     '$   8,400.00', '$   9,150.00', 'up'],
    ['Ajuste cambiario',         '$  -1,250.00', '$    +320.00', 'flip'],
  ];
  return (
    <div style={{
      borderRadius: 12, overflow: 'hidden', border: '1px solid var(--line-2)',
      background: 'var(--surf)',
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 80px', fontFamily: 'var(--f-mono)', fontSize: 11, letterSpacing: '0.06em', color: 'var(--fg-3)', textTransform: 'uppercase', padding: '10px 16px', borderBottom: '1px solid var(--line)', background: 'rgba(255,255,255,0.02)' }}>
        <span>Cuenta</span><span>Mes anterior</span><span>Mes actual</span><span style={{ textAlign: 'right' }}>Δ</span>
      </div>
      {rows.map((r,i) => (
        <div key={i} style={{
          display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 80px',
          padding: '11px 16px', alignItems: 'center',
          borderBottom: i < rows.length - 1 ? '1px solid var(--line)' : 'none',
          fontSize: 13.5,
        }}>
          <span style={{ color: 'var(--fg)' }}>{r[0]}</span>
          <span className="mono" style={{ color: 'var(--fg-3)' }}>{r[1]}</span>
          <span className="mono" style={{ color: 'var(--fg)' }}>{r[2]}</span>
          <span style={{ textAlign: 'right', fontFamily: 'var(--f-mono)', fontSize: 11.5,
            color: r[3] === 'up' ? 'var(--pill-teal-fg)' : r[3] === 'flip' ? 'var(--pill-orange-fg)' : 'var(--fg-3)' }}>
            {r[3] === 'up' ? '↑' : r[3] === 'flip' ? '⇄' : '—'}
          </span>
        </div>
      ))}
    </div>
  );
}

export function VideoBlock() {
  return (
    <div style={{
      position: 'relative', borderRadius: 14, overflow: 'hidden',
      border: '1px solid var(--line-2)',
      background: 'linear-gradient(135deg, #1a1a2e, #0e0e1a)',
      aspectRatio: '16/9',
      cursor: 'pointer',
    }}>
      <div aria-hidden style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(circle at 50% 60%, rgba(184, 58, 58, 0.25), transparent 60%)',
      }}/>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{
          width: 64, height: 64, borderRadius: '50%',
          background: 'linear-gradient(135deg, #B83A3A, #8E2D2D)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#FFFFFF', boxShadow: '0 12px 40px -10px rgba(184, 58, 58, 0.6)',
        }}>
          <IconPlay size={26}/>
        </div>
      </div>
      <div style={{ position: 'absolute', left: 16, bottom: 14, color: 'var(--fg)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 14, fontWeight: 600 }}>Generar pólizas paso a paso</span>
        <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--fg-3)', padding: '2px 7px', borderRadius: 999, background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(8px)' }}>4:32</span>
      </div>
      <div style={{ position: 'absolute', right: 16, top: 14, fontFamily: 'var(--f-mono)', fontSize: 10, color: 'var(--fg-3)', padding: '3px 8px', borderRadius: 999, background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(8px)', letterSpacing: '0.08em' }}>VIDEO · 1080p</div>
    </div>
  );
}

export function CardsRow() {
  const cards = [
    { label: 'Paquete ejecutivo',   t: 'P&L, balance y flujo combinados en un PDF de marca.', icon: 'IconLayers' },
    { label: 'Resumen KPIs',         t: 'Email automático con los 6 indicadores clave.',        icon: 'IconChart' },
    { label: 'Histórico comparado',  t: 'Tabla móvil 12 meses para detectar tendencias.',       icon: 'IconClock' },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
      {cards.map(c => {
        const I = Icons[c.icon];
        return (
          <div key={c.label} style={{ padding: 14, borderRadius: 12, background: 'var(--surf)', border: '1px solid var(--line)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span style={{
              width: 28, height: 28, borderRadius: 8,
              background: 'var(--pill-red-bg)', color: 'var(--pill-red-fg)',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            }}><I size={14}/></span>
            <div style={{ fontSize: 13.5, fontWeight: 600 }}>{c.label}</div>
            <div style={{ fontSize: 12.5, color: 'var(--fg-3)', lineHeight: 1.5 }}>{c.t}</div>
          </div>
        );
      })}
    </div>
  );
}

export function ErrorsGrid() {
  const errs = [
    { code: 'CTA-019', t: 'Saldo del banco no coincide con ERP',           fix: 'Revisa movimientos sin conciliar en el extracto OFX.' },
    { code: 'CTA-027', t: 'Cuenta cerrada con movimientos del mes actual', fix: 'Genera póliza de reversión y reclasifica al cierre.' },
    { code: 'CTA-031', t: 'Plantilla de ajuste con cuenta inactiva',       fix: 'Edita la plantilla y selecciona la cuenta vigente.' },
  ];
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      {errs.map(e => (
        <div key={e.code} style={{
          padding: '12px 14px', borderRadius: 10,
          background: 'var(--surf)', border: '1px solid var(--line)',
          display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: 14, alignItems: 'center',
        }}>
          <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--pill-orange-fg)', padding: '3px 8px', borderRadius: 6, background: 'var(--pill-orange-bg)', border: '1px solid var(--pill-orange-bd)' }}>{e.code}</span>
          <div>
            <div style={{ fontSize: 14, color: 'var(--fg)', fontWeight: 500 }}>{e.t}</div>
            <div style={{ fontSize: 12.5, color: 'var(--fg-3)', marginTop: 2 }}>{e.fix}</div>
          </div>
          <button style={{ padding: '6px 10px', borderRadius: 7, background: 'var(--chip)', border: '1px solid var(--line)', color: 'var(--fg-2)', cursor: 'pointer', fontSize: 12, fontFamily: 'inherit', display: 'inline-flex', alignItems: 'center', gap: 4 }}>Ver solución <IconArrow size={11}/></button>
        </div>
      ))}
    </div>
  );
}

export function FAQList() {
  const faqs = [
    { q: '¿Qué pasa si encuentro un error después de aplicar pólizas?', a: 'Genera una póliza de reversión documentando el cambio. El sistema deja el cambio en el log auditable del cierre.' },
    { q: '¿Puedo cerrar parcialmente si me falta información de un banco?', a: 'Sí. Cierra todas las cuentas que tengas listas y deja la conciliación pendiente como tarea para el día siguiente. El sistema te avisará cuando esté completo.' },
    { q: '¿El equipo de auditoría puede ver mis pasos?', a: 'Sí, cada acción queda registrada con tu usuario, hora y comentario. El log es exportable como evidencia.' },
  ];
  const [open, setOpen] = React.useState(0);
  return (
    <div style={{ borderRadius: 12, border: '1px solid var(--line)', background: 'var(--surf)', overflow: 'hidden' }}>
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={i} style={{ borderBottom: i < faqs.length - 1 ? '1px solid var(--line)' : 'none' }}>
            <button onClick={()=>setOpen(isOpen ? -1 : i)} style={{
              width: '100%', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left',
              padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12,
              color: 'var(--fg)', fontFamily: 'inherit',
            }}>
              <span style={{ fontSize: 14, fontWeight: 500, flex: 1 }}>{f.q}</span>
              <span style={{ transition: 'transform .3s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0)' }}><IconChevD size={13}/></span>
            </button>
            <div style={{ maxHeight: isOpen ? 200 : 0, overflow: 'hidden', transition: 'max-height .3s var(--ease-out)' }}>
              <div style={{ padding: '0 16px 14px', fontSize: 13.5, color: 'var(--fg-2)', lineHeight: 1.6 }}>{f.a}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function DocFooter() {
  return (
    <div style={{ marginTop: 64, paddingTop: 30, borderTop: '1px solid var(--line)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
      {[
        { dir: 'Anterior', title: 'Conciliación bancaria', sub: 'Contabilidad', side: 'left' },
        { dir: 'Siguiente', title: 'Reportes financieros',  sub: 'Contabilidad', side: 'right' },
      ].map(n => (
        <a key={n.dir} href="#" style={{
          padding: '18px 18px', borderRadius: 14,
          background: 'var(--surf)', border: '1px solid var(--line)',
          display: 'flex', flexDirection: 'column', gap: 4,
          textAlign: n.side === 'right' ? 'right' : 'left',
        }}>
          <span style={{ fontSize: 11, fontFamily: 'var(--f-mono)', color: 'var(--fg-4)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'inline-flex', alignItems: 'center', gap: 6, justifyContent: n.side === 'right' ? 'flex-end' : 'flex-start' }}>
            {n.side === 'left' && <IconArrow size={11} style={{ transform: 'rotate(180deg)' }}/>}
            {n.dir}
            {n.side === 'right' && <IconArrow size={11}/>}
          </span>
          <span style={{ fontSize: 16, color: 'var(--fg)', fontWeight: 600 }}>{n.title}</span>
          <span style={{ fontSize: 12, color: 'var(--fg-3)' }}>{n.sub}</span>
        </a>
      ))}
    </div>
  );
}


