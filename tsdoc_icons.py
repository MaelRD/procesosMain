import os

# AppIsland.jsx
path_app = "src/components/AppIsland.jsx"
if os.path.exists(path_app):
    with open(path_app, "r", encoding="utf-8") as f:
        content = f.read()
    
    tsdoc = """/**
 * Componente integrador que representa la aplicación principal (App Island).
 *
 * @remarks
 * Este componente es montado como una "isla" interactiva en Astro. Enlaza el estado
 * global de persistencia con los componentes de la interfaz (Sidebar, TopBar, DocPage).
 * Resuelve y administra el módulo activo y la secuencia de migas de pan dinámicamente.
 */
export function AppIsland"""
    content = content.replace("export function AppIsland", tsdoc)
    with open(path_app, "w", encoding="utf-8") as f:
        f.write(content)

# TweaksController.jsx
path_twk = "src/components/TweaksController.jsx"
if os.path.exists(path_twk):
    with open(path_twk, "r", encoding="utf-8") as f:
        content = f.read()
    
    tsdoc = """/**
 * Controlador que inyecta el panel de diseño transversal (TweaksPanel).
 *
 * @remarks
 * Instancia el panel flotante y sincroniza las entradas del usuario con el store
 * persistente. Las modificaciones realizadas aquí dictan las reglas estéticas
 * aplicadas en toda la aplicación.
 */
export default function TweaksController"""
    content = content.replace("export default function TweaksController", tsdoc)
    with open(path_twk, "w", encoding="utf-8") as f:
        f.write(content)

# icons.jsx
path_icn = "src/components/icons.jsx"
if os.path.exists(path_icn):
    with open(path_icn, "r", encoding="utf-8") as f:
        content = f.read()

    lines = content.split('\\n')
    new_lines = []
    
    for line in lines:
        # Avoid duplicating if already present
        if line.startswith("export const Icon"):
            icon_name = line.split("export const ")[1].split(" ")[0]
            new_lines.append("/**")
            new_lines.append(f" * Icono vectorial minimalista ({icon_name}).")
            new_lines.append(" *")
            new_lines.append(" * @param p - Propiedades heredadas para dimensiones y grosor de trazo.")
            new_lines.append(" */")
        new_lines.append(line)
        
    with open(path_icn, "w", encoding="utf-8") as f:
        f.write('\\n'.join(new_lines))
