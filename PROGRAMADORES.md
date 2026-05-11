# Reglas de Desarrollo - PPS RAG

## 1. Convenciones de Git (Conventional Commits)
Para mantener un historial limpio y legible, el equipo debe usar el estándar de Conventional Commits.

### Formato:
`tipo(alcance opcional): descripción corta en minúsculas`

### Tipos permitidos:
- `feat`: Nuevas características o cambios estructurales (ej. nueva ruta, nuevo modelo).
- `fix`: Corrección de errores.
- `docs`: Cambios en la documentación (Markdown).
- `refactor`: Refactorización de código que no añade funciones ni arregla bugs.
- `chore`: Tareas de mantenimiento, actualización de dependencias o configuración.
- `sec`: Cambios específicos de seguridad o auditoría (NIST).

### Ejemplo:
`feat(arch): implementar estructura mvc inicial según vault_rag_plan`

## 2. Estándares de Código
- **Arquitectura**: Seguir estrictamente la estructura MVC definida en `vault_rag_plan.docx.md`.
- **Seguridad**: Todo endpoint de API debe ser validado en el `middleware.js` (Zero Trust).
- **IA**: No usar placeholders; si falta un componente, crearlo como archivo base con comentarios estructurados.

### Documentación de Archivos Base
Todo nuevo archivo creado como "placeholder" o base debe incluir un comentario JSDoc en la parte superior describiendo su rol y las tareas pendientes (TODO), siguiendo este formato:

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
Ejemplos de ROL: `VISTA`, `CONTROLADOR`, `MODELO`, `UTILIDAD`, `API`.
