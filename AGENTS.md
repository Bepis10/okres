<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Git Commit Conventions
All commits must follow the **Conventional Commits** format and **must be written in Spanish**:
`<type>[optional scope]: <description>`

- **feat**: Nuevas características o estructuras arquitectónicas.
- **fix**: Corrección de errores.
- **docs**: Cambios en documentación.
- **style**: Cambios de estilo (formato, punto y coma, etc).
- **refactor**: Cambios en el código que no corrigen errores ni añaden funciones.
- **chore**: Tareas de mantenimiento, dependencias, etc.

Example: `feat(arch): implementar estructura mvc inicial según vault_rag_plan`

# File Documentation Conventions
When creating new placeholder or base files, you MUST include a JSDoc block at the top of the file describing its role and pending tasks (TODO), following this exact format:

```javascript
/**
 * [ROL]: [Nombre de Ruta o Componente]
 * 
 * TODO:
 * 1. [Tarea 1 a desarrollar]
 * 2. [Tarea 2 a desarrollar]
 * n. [Tarea n a desarrollar]
 * 
 * Referencia: [NIST u otra info clave]
 */
```
Examples of ROL: `VISTA`, `CONTROLADOR`, `MODELO`, `UTILIDAD`, `API`.
