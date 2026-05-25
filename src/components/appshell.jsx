import React from 'react';
import * as Icons from './icons.jsx';
import { IconSearch, IconArrow, IconArrowUp, IconChevR, IconChevD, IconCheck, IconSun, IconMoon, IconClock, IconBook, IconPlay, IconStar, IconBookmark, IconHome, IconCart, IconReceipt, IconBox, IconUsers, IconWallet, IconCalc, IconChart, IconSpark, IconLayers, IconFlash, IconShield, IconCommand, IconFilter, IconCode, IconBolt, IconCircle, IconDot, IconExternal, IconCopy, IconLink, IconHash, IconList, IconGrid, IconLock, IconLightbulb, IconWarn, IconInfo, IconUser, IconBell, IconQ, IconClose, IconRefresh, IconEye, IconLogo } from './icons.jsx';


/**
 * Arreglo estructurado de los elementos de navegación primaria y secundaria.
 *
 * @remarks
 * Esta estructura de datos dicta el árbol de navegación completo de la aplicación.
 * Separar la navegación lógica de la representación visual permite iterar sobre
 * los enlaces rápidamente o inyectar permisos sin modificar la interfaz gráfica.
 */
export const SIDEBAR_DATA = [
  { type: 'section', label: 'Inicio' },
  { type: 'item', id: 'home',     icon: 'IconHome',    label: 'Centro de inicio' },
  { type: 'item', id: 'favs',     icon: 'IconStar',    label: 'Favoritos', count: 8 },
  { type: 'item', id: 'recent',   icon: 'IconClock',   label: 'Recientes' },
  { type: 'item', id: 'updates',  icon: 'IconBell',    label: 'Novedades', dot: true },

  { type: 'section', label: 'Módulos' },
  { type: 'group', id: 'ventas',       icon: 'IconChart',  label: 'Ventas',       count: 42,
    children: ['Cotizaciones','Pedidos','Facturación','Clientes / CRM','Reportes de venta'] },
  { type: 'group', id: 'compras',      icon: 'IconCart',   label: 'Compras',      count: 31,
    children: ['Solicitudes','Órdenes de compra','Proveedores','Recepción'] },
  { type: 'group', id: 'contabilidad', icon: 'IconCalc',   label: 'Contabilidad', count: 58, expanded: true,
    children: ['Pólizas','Cierre mensual','Conciliación bancaria','Impuestos','Reportes financieros'] },
  { type: 'group', id: 'inventario',   icon: 'IconBox',    label: 'Inventario',   count: 37,
    children: ['Almacenes','Kardex','Toma física','Costos'] },
  { type: 'group', id: 'empleados',    icon: 'IconUsers',  label: 'Empleados',    count: 29,
    children: ['Nómina','Vacaciones','Permisos','Organigrama'] },
  { type: 'group', id: 'gastos',       icon: 'IconWallet', label: 'Gastos',       count: 24,
    children: ['Solicitudes','Comprobantes','Reembolsos','Aprobaciones'] },

  { type: 'section', label: 'Aprendizaje' },
  { type: 'item', id: 'paths',  icon: 'IconLayers', label: 'Rutas guiadas' },
  { type: 'item', id: 'live',   icon: 'IconPlay',   label: 'Sesiones en vivo', count: 3 },
  { type: 'item', id: 'glos',   icon: 'IconBook',   label: 'Glosario' },
];

/**
 * Panel de navegación lateral principal de la interfaz interna.
 *
 * @remarks
 * **Decisiones de diseño y UI:**
 * El Sidebar utiliza bordes sutiles (`var(--line)`) y colores de fondo tenues (`var(--bg-2)`) 
 * para anclar la navegación sin sobrecargar cognitivamente al usuario.
 * La tipografía es intencionalmente estructurada: se usa tipografía monospaciada para los títulos
 * de sección y notificaciones numéricas, aportando un aire técnico y exacto, mientras que
 * las fuentes sin serifas guían la lectura fluida en los enlaces interactivos.
 * El espaciado interior respeta un flujo holgado que invita a una 
 * experiencia sin distracciones y eminentemente minimalista.
 *
 * @param current - Identificador de la ruta o módulo activo actualmente.
 * @param onPick - Función detonada al seleccionar una nueva ruta de navegación.
 *
 * @example
 * ```tsx
 * <Sidebar current="contabilidad/Cierre mensual" onPick={id => setRoute(id)} />
 * ```
 */
export function Sidebar({ current, onPick }) {
  const [expanded, setExpanded] = React.useState({ contabilidad: true });
  const toggle = (id) => setExpanded(e => ({ ...e, [id]: !e[id] }));

  return (
    <aside className="scroll" style={{
      width: 280, flex: '0 0 280px',
      borderRight: '1px solid var(--line)',
      background: 'var(--bg-2)',
      display: 'flex', flexDirection: 'column',
      height: '100vh', position: 'sticky', top: 0,
      overflow: 'hidden',
    }}>
      {/* brand */}
      <div style={{
        padding: '14px 14px 12px',
        display: 'flex', alignItems: 'center', gap: 10,
        borderBottom: '1px solid var(--line)',
      }}>
        <IconLogo size={22}/>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13.5, fontWeight: 600, letterSpacing: '-0.01em' }}>Procesos</div>
          <div style={{ fontSize: 10.5, color: 'var(--fg-4)', fontFamily: 'var(--f-mono)', letterSpacing: '0.04em' }}>CAPACITACIÓN · v3.4</div>
        </div>
        <button title="Buscar" style={{
          width: 28, height: 28, borderRadius: 8,
          background: 'var(--chip)', border: '1px solid var(--line)',
          color: 'var(--fg-2)', cursor: 'pointer',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        }}><IconSearch size={13}/></button>
      </div>

      {/* search shortcut */}
      <div style={{ padding: 10 }}>
        <button style={{
          width: '100%', textAlign: 'left',
          padding: '8px 10px', borderRadius: 9,
          background: 'var(--surf)', border: '1px solid var(--line)',
          display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer',
          color: 'var(--fg-3)', fontSize: 13,
        }}>
          <IconSearch size={13}/>
          <span style={{ flex: 1 }}>Buscar documentación…</span>
          <span style={{ display: 'flex', gap: 3 }}>
            <span className="kbd">⌘</span><span className="kbd">K</span>
          </span>
        </button>
      </div>

      {/* tree */}
      <div className="scroll" style={{ flex: 1, overflowY: 'auto', padding: '4px 10px 18px' }}>
        {SIDEBAR_DATA.map((row, i) => {
          if (row.type === 'section') {
            return (
              <div key={i} style={{
                fontFamily: 'var(--f-mono)', fontSize: 10.5, letterSpacing: '0.1em',
                color: 'var(--fg-4)', textTransform: 'uppercase',
                padding: '14px 8px 6px',
              }}>{row.label}</div>
            );
          }
          if (row.type === 'item') {
            const Icon = Icons[row.icon];
            const active = current === row.id;
            return (
              <button key={i} onClick={()=>onPick?.(row.id)} style={{
                width: '100%', textAlign: 'left',
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '7px 10px', borderRadius: 8, marginBottom: 1,
                background: active ? 'var(--chip)' : 'transparent',
                color: active ? 'var(--fg)' : 'var(--fg-2)',
                border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                fontSize: 13.5, fontWeight: active ? 600 : 500,
              }}>
                <Icon size={15}/>
                <span style={{ flex: 1 }}>{row.label}</span>
                {row.dot && <span style={{ width: 6, height: 6, borderRadius: 6, background: 'var(--acc-2)' }}/>}
                {row.count && <span style={{ fontFamily: 'var(--f-mono)', fontSize: 10.5, color: 'var(--fg-3)' }}>{row.count}</span>}
              </button>
            );
          }
          if (row.type === 'group') {
            const Icon = Icons[row.icon];
            const open = !!expanded[row.id];
            const active = current === row.id;
            return (
              <div key={i} style={{ marginBottom: 1 }}>
                <button onClick={()=>toggle(row.id)} style={{
                  width: '100%', textAlign: 'left',
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '7px 10px', borderRadius: 8,
                  background: active ? 'var(--chip)' : 'transparent',
                  color: active ? 'var(--fg)' : 'var(--fg-2)',
                  border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                  fontSize: 13.5, fontWeight: 500,
                }}>
                  <span style={{ transition: 'transform .2s', transform: open ? 'rotate(90deg)' : 'rotate(0deg)', color: 'var(--fg-4)' }}>
                    <IconChevR size={11}/>
                  </span>
                  <Icon size={15}/>
                  <span style={{ flex: 1 }}>{row.label}</span>
                  <span style={{ fontFamily: 'var(--f-mono)', fontSize: 10.5, color: 'var(--fg-3)' }}>{row.count}</span>
                </button>
                {open && (
                  <div style={{ paddingLeft: 32, borderLeft: '1px solid var(--line)', marginLeft: 18, marginTop: 2, marginBottom: 6 }}>
                    {row.children.map((c, j) => {
                      const isHere = row.id === 'contabilidad' && c === 'Cierre mensual';
                      return (
                        <button key={j} onClick={()=>onPick?.(row.id+'/'+c)} style={{
                          display: 'flex', alignItems: 'center', gap: 8,
                          padding: '5px 10px', width: '100%', textAlign: 'left',
                          borderRadius: 7, marginLeft: -1,
                          background: isHere ? 'linear-gradient(90deg, rgba(184, 58, 58, 0.14), transparent)' : 'transparent',
                          color: isHere ? 'var(--fg)' : 'var(--fg-3)',
                          fontSize: 12.5, fontWeight: isHere ? 600 : 400,
                          border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                          borderLeft: isHere ? '2px solid var(--acc-1)' : '2px solid transparent',
                          paddingLeft: 10,
                        }}>{c}</button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }
          return null;
        })}
      </div>

      {/* progress card */}
      <div style={{ padding: 10, borderTop: '1px solid var(--line)' }}>
        <div style={{
          padding: 12, borderRadius: 12,
          background: 'linear-gradient(135deg, rgba(184, 58, 58, 0.10), rgba(187, 213, 218, 0.08))',
          border: '1px solid var(--line-2)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--fg-3)', fontFamily: 'var(--f-mono)' }}>
            <span>TU PROGRESO</span><span>68%</span>
          </div>
          <div style={{ height: 4, background: 'var(--surf-3)', borderRadius: 4, overflow: 'hidden', marginTop: 8 }}>
            <div style={{ width: '68%', height: '100%', background: 'linear-gradient(90deg, #B83A3A, #8E2D2D)' }}/>
          </div>
          <div style={{ marginTop: 10, fontSize: 12, color: 'var(--fg-2)' }}>
            <b style={{ color: 'var(--fg)' }}>147</b> de 221 recursos completados.
          </div>
        </div>
        {/* user */}
        <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 10, padding: '6px 4px' }}>
          <span style={{
            width: 28, height: 28, borderRadius: 999,
            background: 'linear-gradient(135deg, #B83A3A, #8E2D2D)', color: '#FFFFFF',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 700,
          }}>MR</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12.5, fontWeight: 600 }}>María Reyes</div>
            <div style={{ fontSize: 11, color: 'var(--fg-4)' }}>Contabilidad · MX</div>
          </div>
          <button style={{
            width: 26, height: 26, borderRadius: 7, border: '1px solid var(--line)',
            background: 'var(--chip)', color: 'var(--fg-2)', cursor: 'pointer',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          }}><IconBell size={13}/></button>
        </div>
      </div>
    </aside>
  );
}

/**
 * Barra superior persistente con herramientas globales y migas de pan.
 *
 * @remarks
 * **Decisiones de diseño y UI:**
 * Implementa un efecto visual de transparencia borrosa que permite
 * leer ligeramente el contenido que se desplaza por detrás, ofreciendo una sensación 
 * inmersiva pero legible. La barra separa la navegación global (búsqueda, perfil)
 * del documento actual. El contraste tipográfico en las migas de pan 
 * indica visualmente el contexto de ubicación exacto dentro de la jerarquía,
 * guiando sutilmente la lectura sin obstrucciones sólidas.
 *
 * @param onBack - Función para retornar a la vista anterior o de inicio.
 * @param onToggleTheme - Disparador para alternar la temática visual de la plataforma.
 * @param theme - Estado representativo del tema en uso.
 * @param crumbs - Secuencia de niveles lógicos para ubicar al usuario en el mapa del sitio.
 */
export function TopBar({ onBack, onToggleTheme, theme, crumbs }) {
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'var(--glass-strong)',
      backdropFilter: 'blur(16px) saturate(160%)', WebkitBackdropFilter: 'blur(16px) saturate(160%)',
      borderBottom: '1px solid var(--line)',
      padding: '10px 24px', display: 'flex', alignItems: 'center', gap: 16,
    }}>
      <a href='/' style={{
        padding: '6px 10px', borderRadius: 8, background: 'var(--chip)',
        border: '1px solid var(--line)', color: 'var(--fg-2)', cursor: 'pointer',
        display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontFamily: 'inherit',
      }}>
        <IconChevR size={12} style={{ transform: 'rotate(180deg)' }}/> Landing
      </a>
      {/* breadcrumbs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--fg-3)', fontSize: 13, whiteSpace: 'nowrap' }}>
        {crumbs.map((c, i) => (
          <React.Fragment key={i}>
            <span style={{ color: i === crumbs.length - 1 ? 'var(--fg)' : 'var(--fg-3)', fontWeight: i === crumbs.length - 1 ? 600 : 400 }}>{c}</span>
            {i < crumbs.length - 1 && <IconChevR size={11}/>}
          </React.Fragment>
        ))}
      </div>
      <div style={{ flex: 1 }}/>
      <button style={{
        padding: '6px 10px 6px 12px', borderRadius: 8, background: 'var(--chip)',
        border: '1px solid var(--line)', color: 'var(--fg-3)', cursor: 'pointer',
        display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12.5, fontFamily: 'inherit',
        minWidth: 320,
      }}>
        <IconSearch size={13}/>
        <span style={{ flex: 1, textAlign: 'left' }}>Buscar manuales, guías, videos…</span>
        <span style={{ display: 'flex', gap: 3 }}><span className="kbd">⌘</span><span className="kbd">K</span></span>
      </button>
      <button onClick={onToggleTheme} title="Tema" aria-label="Tema" style={{
        width: 32, height: 32, borderRadius: 8, background: 'var(--chip)',
        border: '1px solid var(--line)', color: 'var(--fg-2)', cursor: 'pointer',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      }}>{theme === 'dark' ? <IconSun size={14}/> : <IconMoon size={14}/>}</button>
      <button title="Ayuda" aria-label="Ayuda" style={{
        width: 32, height: 32, borderRadius: 8, background: 'var(--chip)',
        border: '1px solid var(--line)', color: 'var(--fg-2)', cursor: 'pointer',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      }}><IconQ size={14}/></button>
      <span style={{
        width: 32, height: 32, borderRadius: 999,
        background: 'linear-gradient(135deg, #B83A3A, #8E2D2D)', color: '#FFFFFF',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 12, fontWeight: 700,
      }}>MR</span>
    </div>
  );
}


