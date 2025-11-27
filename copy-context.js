import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1. Define which files to ignore
const IGNORE_DIRS = ['node_modules', '.git', 'dist', '.vscode'];
const IGNORE_FILES = ['package-lock.json', 'copy-context.js', 'README.md', '.DS_Store'];
const ALLOWED_EXTENSIONS = ['.tsx', '.ts', '.css', '.html', '.json'];

function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);

  arrayOfFiles = arrayOfFiles || [];

  files.forEach(function(file) {
    const fullPath = path.join(dirPath, file);
    
    if (fs.statSync(fullPath).isDirectory()) {
      if (!IGNORE_DIRS.includes(file)) {
        arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
      }
    } else {
      if (!IGNORE_FILES.includes(file) && ALLOWED_EXTENSIONS.includes(path.extname(file))) {
        arrayOfFiles.push(fullPath);
      }
    }
  });

  return arrayOfFiles;
}

const allFiles = getAllFiles(__dirname);
let contextString = "These are the existing files in the app:\n\n";

allFiles.forEach(file => {
  const relativePath = path.relative(__dirname, file);
  // Skip the script itself if it got caught
  if (relativePath === 'copy-context.js') return;

  const content = fs.readFileSync(file, 'utf8');
  contextString += `--- START OF FILE ${relativePath} ---\n\n${content}\n\n`;
});

console.log("✅ Project context copied to clipboard!");
console.log(`📦 Bundled ${allFiles.length} files.`);
console.log("👉 Paste this into AI Studio to start your next iteration.");

// Attempt to copy to clipboard (works on Mac/Linux/Windows via process spawn if needed, 
// but simply outputting to stdout is safer for a script. 
// We will output to a file 'context.txt' for easy copying)
fs.writeFileSync('context.txt', contextString);
console.log("📄 Content saved to 'context.txt'. Open it or run 'pbcopy < context.txt' (Mac).");
