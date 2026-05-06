import fs from 'fs';
import path from 'path';

//Parametros
const FILENAME = 'AppContext'; // Nombre del archivo de salida

// Configuración
const MAX_FILE_SIZE = 500 * 1024 * 1024; // 500 MB (ajusta según sea necesario)
const rootDir = './'; // Carpeta raíz del proyecto
let currentFileSize = 0;
let fileIndex = 1;
let output = '';
let fullStructure = ''; // Para almacenar la estructura completa
let filesContent = ''; // Para almacenar el contenido de los archivos

/**
 * Función para leer y parsear el archivo .gitignore
 * @returns {string[]} Array de patrones del .gitignore
 */
function readGitignore() {
  const gitignorePath = path.join(rootDir, '.gitignore');
  
  try {
    const gitignoreContent = fs.readFileSync(gitignorePath, 'utf8');
    
    // Procesar las líneas del .gitignore
    const patterns = gitignoreContent
      .split('\n')
      .map(line => line.trim())
      .filter(line => {
        // Filtrar líneas vacías y comentarios
        return line.length > 0 && !line.startsWith('#');
      })
      .map(line => {
        // Normalizar patrones para que coincidan con el formato esperado
        if (line.startsWith('/')) {
          return line; // Mantener patrones que empiezan con /
        } else if (line.endsWith('/')) {
          return '/' + line.slice(0, -1); // Convertir carpetas a formato /carpeta
        } else {
          return line; // Mantener otros patrones como están
        }
      });
    
    console.log(`Patrones cargados desde .gitignore: ${patterns.length} reglas`);
    return patterns;
    
  } catch (error) {
    console.warn(`No se pudo leer el archivo .gitignore: ${error.message}`);
    console.log('Usando patrones por defecto como fallback');
    
    // Fallback: patrones básicos si no existe .gitignore
    return [
      '/node_modules',
      '/.git',
      '.DS_Store',
      '*.log',
      '.env*',
      '/dist',
      '/build',
      '/coverage',
    ];
  }
}

// Obtener patrones de .gitignore al inicializar
const DEFAULT_IGNORED_PATTERNS = [...readGitignore(), `${FILENAME}-${fileIndex}.md`];

/**
 * Función para excluir archivos o carpetas adicionales
 * @param {string[]} files - Array de strings con patrones de archivos/carpetas a excluir
 * @returns {string[]} Array combinado de patrones a ignorar
 */
function excludeFiles(files) {
  // Validar que files sea un array
  if (!Array.isArray(files)) {
    console.warn('El parámetro "files" debe ser un array. Se utilizarán solo las exclusiones por defecto.');
    return [...DEFAULT_IGNORED_PATTERNS];
  }

  // Filtrar elementos que no sean strings
  const validFiles = files.filter(file => {
    if (typeof file !== 'string') {
      console.warn(`Elemento inválido en array files: ${file}. Solo se permiten strings.`);
      return false;
    }
    return true;
  });

  // Combinar patrones por defecto con los proporcionados
  const combinedPatterns = [
    ...DEFAULT_IGNORED_PATTERNS,
    ...validFiles
  ];

  // Eliminar duplicados manteniendo el orden
  const uniquePatterns = [...new Set(combinedPatterns)];

  console.log(`Patrones de exclusión aplicados: ${uniquePatterns.length} reglas`);
  
  return uniquePatterns;
}

// Función para escribir el archivo actual
function writeCurrentFile() {
  const fileName = `${FILENAME}-${fileIndex}.md`;
  
  // Combinar estructura + contenido de archivos
  const finalContent = fullStructure + '\n---\n\n# CÓDIGO FUENTE\n\n' + filesContent;
  
  fs.writeFileSync(fileName, finalContent);
  console.log(`Archivo sobrescrito: ${fileName} (${(Buffer.byteLength(finalContent, 'utf8') / 1024 / 1024).toFixed(2)} MB)`);
  
  // Reiniciar variables para el siguiente archivo
  filesContent = '';
  currentFileSize = 0;
  fileIndex++;
}

// Función para agregar contenido al archivo actual
function addFileContent(content) {
  const contentSize = Buffer.byteLength(content, 'utf8');
  const structureSize = Buffer.byteLength(fullStructure, 'utf8');
  const separatorSize = Buffer.byteLength('\n---\n\n# CÓDIGO FUENTE\n\n', 'utf8');
  
  if (structureSize + separatorSize + Buffer.byteLength(filesContent, 'utf8') + contentSize > MAX_FILE_SIZE) {
    writeCurrentFile(); // Escribe el archivo actual si excede el tamaño máximo
  }
  
  filesContent += content;
  currentFileSize += contentSize;
}

// Función para verificar si un archivo o carpeta debe ser ignorado
function shouldIgnore(relativePath, ignoreRules) {
  for (const rule of ignoreRules) {
    let regexPattern = rule
      .replace(/\./g, '\\.')
      .replace(/\*/g, '.*');
    if (rule.startsWith('/')) {
      regexPattern = '^' + regexPattern.slice(1);
    }
    const regex = new RegExp(regexPattern + '$');
    if (regex.test(relativePath)) {
      return true;
    }
  }
  return false;
}

// Función para determinar si un archivo es binario
function isBinaryFile(filePath) {
  try {
    const buffer = fs.readFileSync(filePath);
    return buffer.some((byte) => byte === 0);
  } catch (err) {
    console.log(err)
    return true;
  }
}

// Función recursiva para explorar la estructura de archivos (solo estructura)
function buildDirectoryStructure(dirPath, indent = '', ignoreRules = []) {
  const items = fs.readdirSync(dirPath, { withFileTypes: true });
  
  items.forEach((item, index) => {
    const fullPath = path.join(dirPath, item.name);
    const relativePath = path.relative(rootDir, fullPath);
    
    if (shouldIgnore(relativePath, ignoreRules)) {
      return;
    }
    
    const isLast = index === items.length - 1;
    const connector = isLast ? '└── ' : '├── ';
    const nextIndent = indent + (isLast ? '    ' : '│   ');
    
    if (item.isDirectory()) {
      fullStructure += `${indent}${connector}📁 ${item.name}/\n`;
      buildDirectoryStructure(fullPath, nextIndent, ignoreRules);
    } else {
      const icon = getFileIcon(item.name);
      fullStructure += `${indent}${connector}${icon} ${item.name}\n`;
    }
  });
}

// Función recursiva para recopilar el contenido de los archivos
function collectFilesContent(dirPath, ignoreRules = []) {
  const items = fs.readdirSync(dirPath, { withFileTypes: true });
  
  items.forEach((item) => {
    const fullPath = path.join(dirPath, item.name);
    const relativePath = path.relative(rootDir, fullPath);
    
    if (shouldIgnore(relativePath, ignoreRules)) {
      return;
    }
    
    if (item.isDirectory()) {
      collectFilesContent(fullPath, ignoreRules);
    } else {
      // Verificar si el archivo es binario
      if (!isBinaryFile(fullPath)) {
        try {
          const fileContent = fs.readFileSync(fullPath, 'utf8');
          const format = getFileFormat(fullPath);
          
          const content = `## 📄 \`./${relativePath}\`\n\n\`\`\`${format}\n${fileContent}\n\`\`\`\n\n`;
          addFileContent(content);
          
        } catch (err) {
          const errorContent = `## ❌ \`./${relativePath}\`\n\n*Error al leer el archivo: ${err.message}*\n\n`;
          addFileContent(errorContent);
        }
      } else {
        const binaryContent = `## 🔒 \`./${relativePath}\`\n\n*Archivo binario - contenido omitido*\n\n`;
        addFileContent(binaryContent);
      }
    }
  });
}

// Función para obtener icono según tipo de archivo
function getFileIcon(fileName) {
  const extension = path.extname(fileName).toLowerCase();
  const baseName = path.basename(fileName).toLowerCase();
  
  // Archivos especiales
  if (['package.json', 'package-lock.json'].includes(baseName)) return '📦';
  if (['readme.md', 'readme.txt'].includes(baseName)) return '📖';
  if (['.gitignore', '.gitattributes'].includes(baseName)) return '🚫';
  if (['dockerfile', '.dockerignore'].includes(baseName)) return '🐳';
  if (['.env', '.env.local', '.env.example'].includes(baseName)) return '🔐';
  
  // Por extensión
  switch (extension) {
    case '.js':
    case '.mjs':
    case '.cjs': return '🟨';
    case '.jsx': return '⚛️';
    case '.ts': return '🔷';
    case '.tsx': return '⚛️';
    case '.json': return '📋';
    case '.html': return '🌐';
    case '.css': return '🎨';
    case '.scss':
    case '.sass': return '💅';
    case '.md': return '📝';
    case '.py': return '🐍';
    case '.java': return '☕';
    case '.php': return '🐘';
    case '.sql': return '🗃️';
    case '.xml': return '📄';
    case '.yml':
    case '.yaml': return '⚙️';
    default: return '📄';
  }
}

// Función para obtener el formato adecuado según la extensión del archivo
function getFileFormat(filePath) {
  const extension = path.extname(filePath).toLowerCase();
  switch (extension) {
    // JavaScript y derivados
    case '.js':
      return 'javascript';
    case '.mjs':
      return 'javascript';
    case '.cjs':
      return 'javascript';
    case '.jsx':
      return 'javascript';
    case '.ts':
      return 'typescript';
    case '.tsx':
      return 'tsx';

    // Formatos de datos
    case '.json':
      return 'json';
    case '.yaml':
    case '.yml':
      return 'yaml';

    // Estilos
    case '.css':
      return 'css';
    case '.scss':
      return 'scss';
    case '.sass':
      return 'sass';
    case '.less':
      return 'less';

    // HTML y XML
    case '.html':
      return 'html';
    case '.xml':
      return 'xml';

    // Markdown
    case '.md':
      return 'markdown';

    // Lenguajes backend
    case '.java':
      return 'java';
    case '.cpp':
      return 'cpp';
    case '.cs':
      return 'csharp';
    case '.py':
      return 'python';
    case '.php':
      return 'php';

    // SQL
    case '.sql':
      return 'sql';

    // Otros
    case '.env':
      return 'dotenv';
    case '.sh':
      return 'bash';
    case '.dockerfile':
    case 'Dockerfile':
      return 'dockerfile';
    default:
      return 'text';
  }
}

/**
 * Generar el archivo principal con exclusiones personalizadas
 * @param {Object} options - Objeto de configuración
 * @param {string[]} [options.exclude] - Array de patrones adicionales a excluir
 */
function generateContext(options = {}) {
  // Extraer las exclusiones del objeto options
  const { exclude = [] } = options;
  exclude.push(FILENAME); // Evitar sobrescribir el archivo de salida
  exclude.push('.gitignore');
  
  // Obtener los patrones de exclusión combinados
  const ignorePatterns = excludeFiles(exclude);
  
  // Reiniciar variables globales
  currentFileSize = 0;
  fileIndex = 1;
  output = '';
  fullStructure = '';
  filesContent = '';
  
  console.log('🚀 Generando contexto del proyecto...');
  console.log('📁 Construyendo estructura de directorios...');
  
  // Construir la estructura del proyecto
  fullStructure += `# 🌳 ESTRUCTURA DEL PROYECTO\n\n`;
  fullStructure += `\`\`\`\n`;
  fullStructure += `📁 ${path.basename(path.resolve(rootDir))}/\n`;
  buildDirectoryStructure(rootDir, '', ignorePatterns);
  fullStructure += `\`\`\`\n`;
  
  console.log('📄 Recopilando contenido de archivos...');
  
  // Recopilar contenido de archivos
  collectFilesContent(rootDir, ignorePatterns);
  
  // Escribir el archivo final
  if (filesContent || fullStructure) {
    writeCurrentFile();
  }
  
  console.log('✅ Proceso completado exitosamente.');
}

// Ejemplos de uso:

// Uso básico - solo exclusiones por defecto
// generateContext();

// Excluir archivos específicos adicionales
// generateContext({
//   exclude: [
//     '*.config.js',
//     '/temp',
//     '*.backup',
//     '/old-versions'
//   ]
// });

// Ejecutar el script con configuración por defecto
generateContext({exclude: [
  "eslint.config.js",
  "package-lock.json",
  "*.svg"
]});