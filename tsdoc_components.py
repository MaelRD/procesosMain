import re

# APPSHELL.JSX
file_path = "src/components/appshell.jsx"
with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Replace top comment
content = re.sub(r"// appshell.jsx — barra lateral \+ barra superior.*?\n", "", content)

tsdoc_sidebar_data = """/**
 * Arreglo estructurado de los elementos de navegación primaria y secundaria.
 *
 * @remarks
 * Esta estructura de datos dicta el árbol de navegación completo de la aplicación.
 * Separar la navegación lógica de la representación visual permite iterar sobre
 * los enlaces rápidamente o inyectar permisos sin modificar la interfaz gráfica.
 */
export const SIDEBAR_DATA"""
content = content.replace("export const SIDEBAR_DATA", tsdoc_sidebar_data)

tsdoc_sidebar = """/**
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
export function Sidebar"""
content = content.replace("export function Sidebar", tsdoc_sidebar)

tsdoc_topbar = """/**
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
export function TopBar"""
content = content.replace("export function TopBar", tsdoc_topbar)

# Clear old inline comments
for old_comment in ["// marca / logo", "// atajo de búsqueda", "// árbol de navegación", "// tarjeta de progreso", "// perfil de usuario", "// migas de pan (navegación)"]:
    content = content.replace(f"{{/* {old_comment} */}}\n", "")
    content = content.replace(f"// {old_comment}\n", "")

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)


# DOCPAGE.JSX
with open("src/components/docpage.jsx", "r", encoding="utf-8") as f:
    dp = f.read()

dp = re.sub(r"// docpage.jsx — .*?\n", "", dp)

tsdoc_toc = """/**
 * Arreglo estructurado de los marcadores para la Tabla de Contenidos (TOC).
 *
 * @remarks
 * Mapea los identificadores lógicos del documento con sus etiquetas legibles.
 * Permite renderizar jerarquías y sincronizar el estado de lectura activo 
 * basándose en el desplazamiento vertical sin mutar el contenido textual principal.
 */
export const TOC"""
dp = dp.replace("export const TOC", tsdoc_toc)

tsdoc_docpage = """/**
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
export function DocPage"""
dp = dp.replace("export function DocPage", tsdoc_docpage)

tsdoc_hero = """/**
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
export function DocHero"""
dp = dp.replace("export function DocHero", tsdoc_hero)

# Clear old comments in docpage
dp = re.sub(r"// El contenido real.*?\n", "", dp)
dp = re.sub(r"// lógica para resaltar.*?\n", "", dp)
dp = re.sub(r"// simple scrollspy via IntersectionObserver.*?\n", "", dp)
dp = re.sub(r"\{/\* (hero band|TOC|helpful actions|contributors|meta|progress) \*/\}\n", "", dp)
dp = re.sub(r"// ───.*?──────────────────────────────\n", "", dp)

with open("src/components/docpage.jsx", "w", encoding="utf-8") as f:
    f.write(dp)


# LANDING.JSX
with open("src/components/landing.jsx", "r", encoding="utf-8") as f:
    lan = f.read()

lan = re.sub(r"// landing.jsx — .*?\n", "", lan)

tsdoc_landing = """/**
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
export function Landing"""
lan = lan.replace("export function Landing", tsdoc_landing)

with open("src/components/landing.jsx", "w", encoding="utf-8") as f:
    f.write(lan)

