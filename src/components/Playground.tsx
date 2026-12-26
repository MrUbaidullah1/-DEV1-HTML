import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, RotateCcw, Copy, Check, Save, Download, Upload, 
  Plus, Trash2, Edit2, Clock, Sparkles, Folder, FileCode, CheckSquare, 
  Undo, Redo, Search, X, Settings, ArrowRight, Home, BookOpen, Award, User, CornerDownRight
} from 'lucide-react';
import { AppLanguage } from '../types';

interface PlaygroundProps {
  initialCode?: string;
  language: AppLanguage;
  onSaveCode?: (code: string) => void;
  onRunCode?: (code: string) => void;
  onNavigateToModule?: (tab: 'home' | 'learn' | 'playground' | 'achievements' | 'profile') => void;
}

interface ProjectFile {
  name: string;
  content: string;
}

interface PlaygroundProject {
  id: string;
  name: string;
  files: ProjectFile[];
  activeFileName: string;
  lastModified: number;
}

const DEFAULT_STARTER_HTML = `<!DOCTYPE html>
<html>
<head>
    <title>My First Page</title>
    <!-- We link local style.css stylesheet here! -->
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <h1>Hello, World!</h1>
    <p>Welcome to your professional mobile IDE workspace.</p>
    <p>Fingertip coding inside standard HTML5 environment.</p>

    <!-- Run local script.js file here! -->
    <script src="script.js"></script>
</body>
</html>`;

const DEFAULT_STARTER_CSS = `body {
    background-color: #0A0D10;
    color: #FFFFFF;
    font-family: system-ui, -apple-system, sans-serif;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    margin: 0;
    text-align: center;
    padding: 20px;
}

h1 {
    color: #60A5FA;
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
}

p {
    color: #64748B;
    font-size: 1.1rem;
    max-width: 450px;
    line-height: 1.6;
}`;

const DEFAULT_STARTER_JS = `// Welcome on script.js
console.log("Awesome! Mobile Web Editor is running!");

// Add dynamic clock element to the index file
const clockText = document.createElement("p");
clockText.style.color = "#F59E0B";
clockText.style.fontWeight = "bold";
clockText.style.fontFamily = "monospace";

function updateClock() {
    const now = new Date();
    clockText.innerText = "UTC Time: " + now.toUTCString();
}

updateClock();
setInterval(updateClock, 1000);
document.body.appendChild(clockText);
`;

const LOCAL_PROJECTS_KEY = 'dev1_html_projects_v3';
const ACTIVE_PROJECT_ID_KEY = 'dev1_html_active_project_id_v3';

export default function Playground({
  language,
  onSaveCode,
  onRunCode,
  onNavigateToModule
}: PlaygroundProps) {

  const [projects, setProjects] = useState<PlaygroundProject[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string>('');
  
  // Custom VFS active file state
  const [activeFileName, setActiveFileName] = useState<string>('index.html');
  const [activeFileContent, setActiveFileContent] = useState<string>('');

  const [isMainMenuOpen, setIsMainMenuOpen] = useState(false);
  const [isFilesSidebarOpen, setIsFilesSidebarOpen] = useState(false);
  const [isMoreOptionsOpen, setIsMoreOptionsOpen] = useState(false);
  
  // Find & Replace
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [findText, setFindText] = useState('');
  const [replaceText, setReplaceText] = useState('');

  // Undo / Redo histories map
  const [undoHistory, setUndoHistory] = useState<{[key: string]: string[]}>({});
  const [redoHistory, setRedoHistory] = useState<{[key: string]: string[]}>({});

  // Editor features: Auto save & word wrap controls
  const [wordWrap, setWordWrap] = useState(true);
  const [saveStatus, setSaveStatus] = useState('All changes saved');
  const [isEditingName, setIsEditingName] = useState(false);
  const [editProjectName, setEditProjectName] = useState('');
  
  // Create File Name modal
  const [isNewFileModalOpen, setIsNewFileModalOpen] = useState(false);
  const [newFileNameInput, setNewFileNameInput] = useState('');

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const preHighlightRef = useRef<HTMLPreElement>(null);
  const lineNumbersRef = useRef<HTMLDivElement>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  // Synchronize scroll offsets
  const handleScroll = () => {
    if (textareaRef.current) {
      const top = textareaRef.current.scrollTop;
      const left = textareaRef.current.scrollLeft;

      if (preHighlightRef.current) {
        preHighlightRef.current.scrollTop = top;
        preHighlightRef.current.scrollLeft = left;
      }
      if (lineNumbersRef.current) {
        lineNumbersRef.current.scrollTop = top;
      }
    }
  };

  // Seed / Load Projects
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_PROJECTS_KEY);
      let list: PlaygroundProject[] = [];
      if (stored) {
        list = JSON.parse(stored);
      }

      if (list.length === 0) {
        list = [
          {
            id: 'template-default',
            name: '🚀 Hello Mobile IDE',
            activeFileName: 'index.html',
            lastModified: Date.now(),
            files: [
              { name: 'index.html', content: DEFAULT_STARTER_HTML },
              { name: 'style.css', content: DEFAULT_STARTER_CSS },
              { name: 'script.js', content: DEFAULT_STARTER_JS }
            ]
          },
          {
            id: 'template-blank',
            name: '📝 Blank Scratchpad',
            activeFileName: 'index.html',
            lastModified: Date.now() - 3600000,
            files: [
              { name: 'index.html', content: `<!DOCTYPE html>\n<html>\n<body>\n    <h1>New Scratchpad</h1>\n</body>\n</html>` },
              { name: 'style.css', content: '/* Scratchpad styles */\nbody {\n    background-color: #010203;\n    color: #FFFFFF;\n}' },
              { name: 'script.js', content: '// script' }
            ]
          }
        ];
        localStorage.setItem(LOCAL_PROJECTS_KEY, JSON.stringify(list));
      }

      setProjects(list);

      const savedActiveId = localStorage.getItem(ACTIVE_PROJECT_ID_KEY);
      const exists = list.find(p => p.id === savedActiveId);
      const chosenId = exists ? exists.id : list[0].id;
      
      const chosenProject = list.find(p => p.id === chosenId) || list[0];
      setActiveProjectId(chosenId);
      setEditProjectName(chosenProject.name);
      
      // Load files
      const initialFile = chosenProject.activeFileName || 'index.html';
      setActiveFileName(initialFile);
      
      const targetFile = chosenProject.files.find(f => f.name === initialFile) || chosenProject.files[0];
      if (targetFile) {
        setActiveFileContent(targetFile.content);
      }
    } catch (err) {
      console.error("Failed to seed virtual IDE projects: ", err);
    }
  }, []);

  // Sync state transitions into undo queue with debounced pause tracker
  const handleContentChange = (newVal: string) => {
    setActiveFileContent(newVal);

    // Save previous state to Undo stack of active project and active file
    const fileKey = `${activeProjectId}_${activeFileName}`;
    
    // Auto-save changes into local states & local storage
    setProjects(prev => {
      const updated = prev.map(p => {
        if (p.id === activeProjectId) {
          const updatedFiles = p.files.map(f => {
            if (f.name === activeFileName) {
              return { ...f, content: newVal };
            }
            return f;
          });
          return { ...p, files: updatedFiles, lastModified: Date.now() };
        }
        return p;
      });
      localStorage.setItem(LOCAL_PROJECTS_KEY, JSON.stringify(updated));
      return updated;
    });

    // Feed saving status
    const now = new Date();
    setSaveStatus(`Auto-saved at ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`);
  };

  // Quick helper to insert record key in undo Stack
  const pushToUndoStack = (contentBeforeChange: string) => {
    const fileKey = `${activeProjectId}_${activeFileName}`;
    setUndoHistory(prev => {
      const currentStack = prev[fileKey] || [];
      if (currentStack.length > 0 && currentStack[currentStack.length - 1] === contentBeforeChange) {
        return prev;
      }
      return {
        ...prev,
        [fileKey]: [...currentStack, contentBeforeChange].slice(-30) // cap size at 30 entries
      };
    });
    // Clear Redo stack on new user inputs
    setRedoHistory(prev => ({ ...prev, [fileKey]: [] }));
  };

  // Undo action implementation
  const triggerUndo = () => {
    const fileKey = `${activeProjectId}_${activeFileName}`;
    const undoneList = undoHistory[fileKey] || [];
    if (undoneList.length === 0) {
      showToast("Nothing to undo");
      return;
    }

    const previousContent = undoneList[undoneList.length - 1];
    
    // Save current to redo stack
    setRedoHistory(prev => {
      const currentRedo = prev[fileKey] || [];
      return {
        ...prev,
        [fileKey]: [...currentRedo, activeFileContent]
      };
    });

    // Pop from undo stack
    setUndoHistory(prev => ({
      ...prev,
      [fileKey]: undoneList.slice(0, -1)
    }));

    // Update editor
    setActiveFileContent(previousContent);
    
    // Sync to VFS
    setProjects(prev => {
      const next = prev.map(p => {
        if (p.id === activeProjectId) {
          const files = p.files.map(f => f.name === activeFileName ? { ...f, content: previousContent } : f);
          return { ...p, files, lastModified: Date.now() };
        }
        return p;
      });
      localStorage.setItem(LOCAL_PROJECTS_KEY, JSON.stringify(next));
      return next;
    });
  };

  // Redo action implementation
  const triggerRedo = () => {
    const fileKey = `${activeProjectId}_${activeFileName}`;
    const redoneList = redoHistory[fileKey] || [];
    if (redoneList.length === 0) {
      showToast("Nothing to redo");
      return;
    }

    const nextContent = redoneList[redoneList.length - 1];

    // Push current to undo
    setUndoHistory(prev => {
      const currentUndo = prev[fileKey] || [];
      return {
         ...prev,
         [fileKey]: [...currentUndo, activeFileContent]
      };
    });

    // Pop from redo stack
    setRedoHistory(prev => ({
      ...prev,
      [fileKey]: redoneList.slice(0, -1)
    }));

    setActiveFileContent(nextContent);

    // Sync to VFS
    setProjects(prev => {
      const next = prev.map(p => {
        if (p.id === activeProjectId) {
          const files = p.files.map(f => f.name === activeFileName ? { ...f, content: nextContent } : f);
          return { ...p, files, lastModified: Date.now() };
        }
        return p;
      });
      localStorage.setItem(LOCAL_PROJECTS_KEY, JSON.stringify(next));
      return next;
    });
  };

  // Keyboard shortcut or symbols booster inserting action
  const handleInsertBoosterSymbol = (character: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    // Record undo state before modification
    pushToUndoStack(activeFileContent);

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const value = textarea.value;

    let insertion = character;
    if (character === 'Tab') {
      insertion = '    ';
    }

    const updatedText = value.substring(0, start) + insertion + value.substring(end);
    handleContentChange(updatedText);

    // Reposition cursor nicely
    setTimeout(() => {
      textarea.focus();
      textarea.selectionStart = textarea.selectionEnd = start + insertion.length;
    }, 20);
  };

  // Document formatting helper
  const triggerFormatDocument = () => {
    pushToUndoStack(activeFileContent);

    if (activeFileName.endsWith('.html')) {
      const formatted = runHTMLFormater(activeFileContent);
      handleContentChange(formatted);
      showToast("Formatted HTML Document");
    } else if (activeFileName.endsWith('.css')) {
      const formatted = runCSSFormater(activeFileContent);
      handleContentChange(formatted);
      showToast("Formatted CSS Document");
    } else {
      showToast("Formatting not supported for JS files");
    }
    setIsMoreOptionsOpen(false);
  };

  const runHTMLFormater = (src: string): string => {
    const lines = src.replace(/>\s*</g, '><').replace(/</g, '\n<').replace(/>/g, '>\n').split('\n');
    let level = 0;
    let result = '';
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      if (line.startsWith('</')) level = Math.max(0, level - 1);
      result += '    '.repeat(level) + line + '\n';
      if (line.startsWith('<') && !line.startsWith('</') && !line.endsWith('/>') && !line.startsWith('<!') && !line.startsWith('<!--') && 
          !/^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/i.test(line.match(/<([a-zA-Z0-9:-]+)/)?.[1] || '')) {
        level++;
      }
    }
    return result.trim();
  };

  const runCSSFormater = (src: string): string => {
    const clean = src.replace(/\s*([{};:])\s*/g, '$1');
    const parts = clean.split('{');
    let formatted = '';
    let indent = 0;

    for (let i = 0; i < parts.length; i++) {
      const element = parts[i].trim();
      if (!element) continue;
      
      if (element.includes('}')) {
        const statements = element.split('}');
        for (let j = 0; j < statements.length; j++) {
          const stmt = statements[j].trim();
          if (j > 0) indent = Math.max(0, indent - 1);
          if (stmt) {
            if (stmt.includes(':')) {
              formatted += '\n' + '    '.repeat(indent) + stmt + ';';
            } else {
              formatted += '\n' + '    '.repeat(indent) + stmt + ' {';
            }
          }
        }
      } else {
        formatted += '\n' + '    '.repeat(indent) + element + ' {';
        indent++;
      }
    }
    return formatted.trim();
  };

  // Find and replace text matching utility
  const triggerFindAndReplace = (replaceSingle: boolean) => {
    if (!findText) {
      showToast("Enter text to find");
      return;
    }
    pushToUndoStack(activeFileContent);

    if (replaceSingle) {
      const idx = activeFileContent.indexOf(findText);
      if (idx !== -1) {
        const nextContent = activeFileContent.substring(0, idx) + replaceText + activeFileContent.substring(idx + findText.length);
        handleContentChange(nextContent);
        showToast("Replaced 1 match");
      } else {
        showToast("No matches found");
      }
    } else {
      // Replace All
      const occurrences = activeFileContent.split(findText).length - 1;
      if (occurrences > 0) {
        const nextContent = activeFileContent.split(findText).join(replaceText);
        handleContentChange(nextContent);
        showToast(`Replaced ${occurrences} matches`);
      } else {
        showToast("No matches found");
      }
    }
  };

  const switchActiveFile = (fileName: string) => {
    // Record current active file selection inside project object state
    setProjects(prev => {
      const next = prev.map(p => {
        if (p.id === activeProjectId) {
          return { ...p, activeFileName: fileName };
        }
        return p;
      });
      localStorage.setItem(LOCAL_PROJECTS_KEY, JSON.stringify(next));
      return next;
    });

    setActiveFileName(fileName);
    const activeProj = projects.find(p => p.id === activeProjectId);
    if (activeProj) {
      const chosenFile = activeProj.files.find(f => f.name === fileName);
      if (chosenFile) {
        setActiveFileContent(chosenFile.content);
      } else {
        setActiveFileContent('');
      }
    }
  };

  // Compile final index.html injecting script.js and style.css inside iframe doc representation
  const triggerCompilerRun = () => {
    const currentProj = projects.find(p => p.id === activeProjectId);
    if (!currentProj) return;

    // Search for entry point HTML
    const entryHtmlFile = currentProj.files.find(f => f.name === 'index.html') || currentProj.files.find(f => f.name.endsWith('.html')) || currentProj.files[0];
    if (!entryHtmlFile) {
      showToast("Error: No index.html or HTML found to run!");
      return;
    }

    let compiledString = entryHtmlFile.content;

    // Inline style.css stylesheet
    const localStyleCss = currentProj.files.find(f => f.name === 'style.css');
    if (localStyleCss) {
      // Inline matching <link stylesheet href="style.css"> or manually injecting into HTML head
      const linkMatchRegex = /<link[^>]*href=["']style\.css["'][^>]*>/gi;
      if (linkMatchRegex.test(compiledString)) {
        compiledString = compiledString.replace(linkMatchRegex, `<style>${localStyleCss.content}</style>`);
      } else {
        if (compiledString.includes('</head>')) {
          compiledString = compiledString.replace('</head>', `<style>${localStyleCss.content}</style></head>`);
        } else {
          compiledString = `<style>${localStyleCss.content}</style>` + compiledString;
        }
      }
    }

    // Inline script.js scripts execution block
    const localScriptJs = currentProj.files.find(f => f.name === 'script.js');
    if (localScriptJs) {
      // Replace <script src="script.js"></script>
      const scriptMatchRegex = /<script[^>]*src=["']script\.js["'][^>]*>\s*<\/script>/gi;
      if (scriptMatchRegex.test(compiledString)) {
        compiledString = compiledString.replace(scriptMatchRegex, `<script>${localScriptJs.content}</script>`);
      } else {
        if (compiledString.includes('</body>')) {
          compiledString = compiledString.replace('</body>', `<script>${localScriptJs.content}</script></body>`);
        } else {
          compiledString = compiledString + `<script>${localScriptJs.content}</script>`;
        }
      }
    }

    // Inline any other user created CSS files as fallback style tags
    currentProj.files.forEach(f => {
      if (f.name !== 'style.css' && f.name.endsWith('.css')) {
        compiledString = compiledString + `<style>${f.content}</style>`;
      }
    });

    // Provide content callback
    if (onRunCode) {
      onRunCode(compiledString);
    }
  };

  // Virtual file creation handler
  const handleCreateVirtualFile = () => {
    if (!newFileNameInput.trim()) return;
    
    // Sanitize file name
    let filename = newFileNameInput.trim();
    if (!filename.endsWith('.html') && !filename.endsWith('.css') && !filename.endsWith('.js')) {
      filename += '.html'; // default html
    }

    // Check duplicate
    const currentProj = projects.find(p => p.id === activeProjectId);
    if (currentProj) {
      const exists = currentProj.files.some(f => f.name.toLowerCase() === filename.toLowerCase());
      if (exists) {
        showToast("File already exists");
        return;
      }

      // Add file
      const newFile: ProjectFile = {
        name: filename,
        content: filename.endsWith('.css') ? '/* Styles CSS */' : filename.endsWith('.js') ? '// Javascript file' : `<!-- ${filename} layout -->\n<h1>Page ${filename}</h1>`
      };

      setProjects(prev => {
        const next = prev.map(p => {
          if (p.id === activeProjectId) {
            return {
              ...p,
              files: [...p.files, newFile],
              activeFileName: filename,
              lastModified: Date.now()
            };
          }
          return p;
        });
        localStorage.setItem(LOCAL_PROJECTS_KEY, JSON.stringify(next));
        return next;
      });

      setActiveFileName(filename);
      setActiveFileContent(newFile.content);
      setIsNewFileModalOpen(false);
      setNewFileNameInput('');
      showToast(`Created virtual file ${filename}`);
    }
  };

  // Virtual file deletion handler
  const handleDeleteVirtualFile = (fileName: string) => {
    if (fileName === 'index.html') {
      showToast("Cannot delete entry point index.html");
      return;
    }

    if (!window.confirm(`Delete virtual file ${fileName}?`)) return;

    const currentProj = projects.find(p => p.id === activeProjectId);
    if (currentProj) {
      const remainingFiles = currentProj.files.filter(f => f.name !== fileName);
      const nextActiveFileName = activeFileName === fileName ? 'index.html' : activeFileName;

      setProjects(prev => {
        const next = prev.map(p => {
          if (p.id === activeProjectId) {
            return {
              ...p,
              files: remainingFiles,
              activeFileName: nextActiveFileName,
              lastModified: Date.now()
            };
          }
          return p;
        });
        localStorage.setItem(LOCAL_PROJECTS_KEY, JSON.stringify(next));
        return next;
      });

      if (activeFileName === fileName) {
        setActiveFileName('index.html');
        const entryFile = remainingFiles.find(f => f.name === 'index.html');
        if (entryFile) {
          setActiveFileContent(entryFile.content);
        }
      }
      showToast(`Deleted ${fileName}`);
    }
  };

  // Custom regex syntax computer for the active file context
  const computeRegexHighlighter = (sourceCode: string, fileName: string) => {
    if (!sourceCode) return '';
    let escaped = sourceCode
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    if (fileName.endsWith('.html')) {
      // Comments
      escaped = escaped.replace(/(&lt;!--[\s\S]*?--&gt;)/g, '<span class="text-[#64748B] italic select-none">$1</span>');
      // Strings
      escaped = escaped.replace(/(&quot;[^&]*?&quot;|&#39;[^&]*?&#39;|'[^']*?'|"[^"]*")/g, '<span class="text-[#22C55E] font-medium">$1</span>');
      // DOCTYPE
      escaped = escaped.replace(/(&lt;!DOCTYPE[\s\W\w]*?&gt;)/gi, '<span class="text-[#38BDF8] font-bold">$1</span>');
      // Header Tags
      escaped = escaped.replace(/(&lt;\/?[a-zA-Z0-9:-]+)(\s|&gt;)/gi, '<span class="text-[#60A5FA] font-bold">$1</span>$2');
      // Closing tags
      escaped = escaped.replace(/(&gt;)/gi, '<span class="text-[#60A5FA] font-bold">$1</span>');
      // Attributes href=, src=
      escaped = escaped.replace(/([a-zA-Z0-9:-]+)=/gi, '<span class="text-[#F59E0B] font-medium">$1</span>=');

    } else if (fileName.endsWith('.css')) {
      // Comments
      escaped = escaped.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="text-[#64748B] italic select-none">$1</span>');
      // Selectors
      escaped = escaped.replace(/([a-zA-Z0-9_.-]+)\s*\{/g, '<span class="text-[#38BDF8] font-semibold">$1</span> {');
      // Properties
      escaped = escaped.replace(/([a-zA-Z0-9-]+)\s*:/g, '<span class="text-[#F59E0B]">$1</span>:');
      // Strings/Colors/Values
      escaped = escaped.replace(/(&quot;[^&]*?&quot;|&#39;[^&]*?&#39;|'[^']*?'|"[^"]*")/g, '<span class="text-[#22C55E]">$1</span>');
      // Sizes px / em
      escaped = escaped.replace(/\b(px|em|rem|%|vh|vw|s|ms|deg)\b/g, '<span class="text-[#60A5FA] font-mono">$1</span>');

    } else if (fileName.endsWith('.js')) {
      // Inline comment
      escaped = escaped.replace(/(\/\/[^\n]*)/g, '<span class="text-[#64748B] italic select-none">$1</span>');
      // Block comment
      escaped = escaped.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="text-[#64748B] italic select-none">$1</span>');
      // Strings
      escaped = escaped.replace(/(&quot;[^&]*?&quot;|&#39;[^&]*?&#39;|'[^']*?'|"[^"]*")/g, '<span class="text-[#22C55E]">$1</span>');
      // Keywords
      escaped = escaped.replace(/\b(const|let|var|function|return|if|else|for|while|async|await|import|export|class|new|extends|from|default|null|undefined|true|false)\b/g, '<span class="text-[#38BDF8] font-bold">$1</span>');
      // Objects / Methods
      escaped = escaped.replace(/\b(console|log|document|window|alert|querySelector|createElement|appendChild|setInterval|innerText|style)\b/g, '<span class="text-[#F59E0B]">$1</span>');
    }

    return escaped;
  };

  // Switch between workspace drafts
  const handleSelectProjectDraft = (proj: PlaygroundProject) => {
    setActiveProjectId(proj.id);
    setEditProjectName(proj.name);
    
    const initialFile = proj.activeFileName || 'index.html';
    setActiveFileName(initialFile);

    const f = proj.files.find(item => item.name === initialFile) || proj.files[0];
    if (f) {
      setActiveFileContent(f.content);
    }
    localStorage.setItem(ACTIVE_PROJECT_ID_KEY, proj.id);
    setIsFilesSidebarOpen(false);
  };

  // Create standard project draft
  const handleCreateNewProjectDraft = () => {
    const freshId = 'project_' + Date.now();
    const fresh: PlaygroundProject = {
      id: freshId,
      name: `Project Draft #${projects.length + 1}`,
      activeFileName: 'index.html',
      lastModified: Date.now(),
      files: [
        { name: 'index.html', content: DEFAULT_STARTER_HTML },
        { name: 'style.css', content: DEFAULT_STARTER_CSS },
        { name: 'script.js', content: DEFAULT_STARTER_JS }
      ]
    };

    const updated = [fresh, ...projects];
    setProjects(updated);
    localStorage.setItem(LOCAL_PROJECTS_KEY, JSON.stringify(updated));

    setActiveProjectId(freshId);
    setEditProjectName(fresh.name);
    setActiveFileName('index.html');
    setActiveFileContent(fresh.files[0].content);
    
    localStorage.setItem(ACTIVE_PROJECT_ID_KEY, freshId);
    setIsFilesSidebarOpen(false);
    showToast("Created a new workspace draft");
  };

  // Delete project draft
  const handleDeleteProjectDraft = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (projects.length <= 1) {
      showToast("Cannot delete your only project");
      return;
    }

    if (!window.confirm("Delete this workspace draft completely?")) return;

    const remaining = projects.filter(p => p.id !== id);
    setProjects(remaining);
    localStorage.setItem(LOCAL_PROJECTS_KEY, JSON.stringify(remaining));

    if (activeProjectId === id) {
      const fallback = remaining[0];
      handleSelectProjectDraft(fallback);
    }
  };

  // Keyboard layout Tab indenter & Line break spacing carries
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const textarea = e.currentTarget;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const val = textarea.value;

      pushToUndoStack(val);

      const nextVal = val.substring(0, start) + '    ' + val.substring(end);
      handleContentChange(nextVal);

      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 4;
      }, 0);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const textarea = e.currentTarget;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const val = textarea.value;

      pushToUndoStack(val);

      const lineStart = val.lastIndexOf('\n', start - 1) + 1;
      const lineText = val.substring(lineStart, start);
      const leadingSpacing = lineText.match(/^\s*/)?.[0] || '';

      const nextVal = val.substring(0, start) + '\n' + leadingSpacing + val.substring(end);
      handleContentChange(nextVal);

      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 1 + leadingSpacing.length;
      }, 0);
    }
  };

  // Quick helper to format document layout manual saves
  const triggerManualSave = () => {
    showToast("Saved all workspace files");
  };

  // Export files to PC folder zip trigger
  const triggerExportZip = () => {
    const currentProj = projects.find(p => p.id === activeProjectId);
    if (!currentProj) return;

    try {
      // Convert active files map to download
      const contentText = activeFileContent;
      const blob = new Blob([contentText], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = activeFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast(`Exported ${activeFileName}`);
    } catch (err) {
      console.error(err);
    }
    setIsMoreOptionsOpen(false);
  };

  // Paste handler
  const triggerClipboardPaste = async () => {
    try {
      const txt = await navigator.clipboard.readText();
      if (txt) {
        pushToUndoStack(activeFileContent);
        const start = textareaRef.current?.selectionStart || 0;
        const end = textareaRef.current?.selectionEnd || 0;
        const nextContent = activeFileContent.substring(0, start) + txt + activeFileContent.substring(end);
        handleContentChange(nextContent);
        showToast("Pasted code from clipboard");
      }
    } catch {
      showToast("Clipboard blocked. Use keyboard paste.");
    }
    setIsMoreOptionsOpen(false);
  };

  // Trigger copy
  const triggerCopyAll = async () => {
    try {
      await navigator.clipboard.writeText(activeFileContent);
      showToast("Copied active file content");
    } catch (err) {
      console.error(err);
    }
    setIsMoreOptionsOpen(false);
  };

  // Close soft keyboard
  const triggerCloseKeyboard = () => {
    if (textareaRef.current) {
      textareaRef.current.blur();
    }
  };

  const lines = activeFileContent.split('\n');
  const formattedOverlayHTML = computeRegexHighlighter(activeFileContent, activeFileName) + (activeFileContent.endsWith('\n') ? '\n ' : '');

  const projectObj = projects.find(p => p.id === activeProjectId);

  return (
    <div className="flex flex-col h-screen w-screen bg-[#010203] text-white overflow-hidden relative select-none">
      
      {/* 1. Header Bar Controls (Fixed height) */}
      <header className="h-14 bg-[#0A0D10] border-b border-white/5 flex items-center justify-between px-3 select-none shrink-0 z-20">
        
        {/* Menu Toggle */}
        <div className="flex items-center gap-1.5">
          <button
            id="editor-btn-menu"
            onClick={() => setIsMainMenuOpen(true)}
            className="flex items-center gap-1 px-2.5 py-1.5 hover:bg-white/5 text-slate-300 hover:text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
          >
            <span className="text-sm">☰</span>
            <span>Menu</span>
          </button>
        </div>

        {/* Center: Open File Tabs list switcher */}
        <div className="flex-1 max-w-[50%] md:max-w-[60%] flex items-center gap-1 overflow-x-auto scrollbar-none px-2 select-none">
          {projectObj?.files.map(f => {
            const isActive = f.name === activeFileName;
            return (
              <button
                key={f.name}
                onClick={() => switchActiveFile(f.name)}
                className={`px-3 py-1 bg-black/35 hover:bg-black/85 rounded-t-lg text-[11px] font-mono flex items-center gap-1.5 border-t-2 select-none shrink-0 cursor-pointer ${
                  isActive 
                    ? 'border-[#60A5FA] bg-[#0A0D10] text-[#60A5FA] font-black' 
                    : 'border-transparent text-slate-400'
                }`}
              >
                <span>📄</span>
                <span>{f.name}</span>
                {f.name !== 'index.html' && (
                  <span 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteVirtualFile(f.name);
                    }}
                    className="hover:bg-red-500/20 text-slate-500 hover:text-red-400 rounded px-0.5 text-[8px] ml-1 font-sans font-bold"
                  >
                    ✕
                  </span>
                )}
              </button>
            );
          })}

          {/* Quick inline File ADD button */}
          <button
            id="editor-btn-add-file-tab"
            onClick={() => setIsNewFileModalOpen(true)}
            className="p-1.5 hover:bg-white/5 text-slate-400 hover:text-white rounded-full transition-all cursor-pointer"
            title="Create new virtual file"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right side: VFS & Options trigger */}
        <div className="flex items-center gap-1 select-none">
          <button
            id="editor-btn-files"
            onClick={() => setIsFilesSidebarOpen(true)}
            className="flex items-center gap-1 px-2 py-1.5 hover:bg-white/5 text-slate-300 hover:text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
          >
            <Folder className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Files</span>
          </button>

          <button
            id="editor-btn-more-options"
            onClick={() => setIsMoreOptionsOpen(!isMoreOptionsOpen)}
            className="p-2 hover:bg-white/5 text-slate-300 hover:text-white rounded-lg transition-all cursor-pointer"
            title="More Options"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 2. Find and Replace Floating Panel Block */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-[#0A0D10] border-b border-white/5 p-3 flex flex-col sm:flex-row gap-2 shrink-0 z-15"
          >
            <div className="flex-1 flex gap-2">
              <input
                type="text"
                placeholder="Find text..."
                value={findText}
                onChange={(e) => setFindText(e.target.value)}
                className="flex-1 bg-black/60 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white outline-none font-mono focus:border-[#60A5FA]"
              />
              <input
                type="text"
                placeholder="Replace with..."
                value={replaceText}
                onChange={(e) => setReplaceText(e.target.value)}
                className="flex-1 bg-black/60 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white outline-none font-mono focus:border-[#60A5FA]"
              />
            </div>
            <div className="flex gap-2 select-none justify-end">
              <button
                onClick={() => triggerFindAndReplace(true)}
                className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white rounded-lg text-xs font-medium cursor-pointer"
              >
                Replace
              </button>
              <button
                onClick={() => triggerFindAndReplace(false)}
                className="px-3 py-1.5 bg-[#60A5FA] hover:bg-blue-500 text-black rounded-lg text-xs font-black cursor-pointer"
              >
                Replace All
              </button>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="p-1.5 hover:bg-white/5 text-slate-400 hover:text-white rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Dropdown Menu drawer for MORE options */}
      <AnimatePresence>
        {isMoreOptionsOpen && (
          <>
            <div className="fixed inset-0 bg-transparent z-15" onClick={() => setIsMoreOptionsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 5 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 5 }}
              className="absolute right-3 top-14 bg-[#0A0D10] border border-white/10 rounded-xl p-2.5 w-52 shadow-2xl z-25 text-left flex flex-col space-y-1"
            >
              <span className="text-[9px] uppercase font-black text-slate-500 tracking-wider px-2 py-1 select-none">
                File Actions
              </span>
              
              <button
                onClick={triggerFormatDocument}
                className="w-full text-left px-2.5 py-1.5 text-xs text-slate-200 hover:bg-white/10 rounded-lg flex items-center justify-between cursor-pointer"
              >
                <span>Format Document</span>
                <span className="text-[9px] font-mono text-slate-500">HTML/CSS</span>
              </button>

              <button
                onClick={triggerCopyAll}
                className="w-full text-left px-2.5 py-1.5 text-xs text-slate-200 hover:bg-white/10 rounded-lg flex items-center justify-between cursor-pointer"
              >
                <span>Copy Entire File</span>
                <Copy className="w-3 h-3 text-slate-500" />
              </button>

              <button
                onClick={triggerClipboardPaste}
                className="w-full text-left px-2.5 py-1.5 text-xs text-slate-200 hover:bg-white/10 rounded-lg flex items-center justify-between cursor-pointer"
              >
                <span>Paste Code</span>
                <span className="text-[10px] text-zinc-500">📋</span>
              </button>

              <button
                onClick={triggerExportZip}
                className="w-full text-left px-2.5 py-1.5 text-xs text-slate-200 hover:bg-white/10 rounded-lg flex items-center justify-between cursor-pointer"
              >
                <span>Export Active File</span>
                <Download className="w-3 h-3 text-slate-500" />
              </button>

              <div className="border-t border-white/5 my-1.5" />
              <span className="text-[9px] uppercase font-black text-slate-500 tracking-wider px-2 py-1 select-none">
                Editor Preferences
              </span>

              <button
                onClick={() => setWordWrap(!wordWrap)}
                className="w-full text-left px-2.5 py-1.5 text-xs text-slate-200 hover:bg-white/10 rounded-lg flex items-center justify-between cursor-pointer"
              >
                <span>Word Wrap</span>
                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${wordWrap ? 'bg-[#60A5FA]/15 text-[#60A5FA] border-[#60A5FA]/20' : 'bg-black text-slate-500 border-white/5'}`}>
                  {wordWrap ? 'ON' : 'OFF'}
                </span>
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 4. Core Editor Canvas Area (No padding around container) */}
      <div className="flex-1 min-h-0 w-full relative h-[calc(100vh-160px)] flex select-text bg-[#0A0D10]">
        
        {/* Sync line counts column */}
        <div
          ref={lineNumbersRef}
          className="w-12 bg-black/20 text-right pr-2.5 py-4 select-none font-mono text-[11px] text-[#475569] border-r border-white/5 overflow-hidden leading-relaxed shrink-0 text-left"
        >
          {lines.map((_, i) => (
            <div key={i} className="h-5 leading-relaxed pr-1 font-mono text-[11px] text-slate-600 block text-right">
              {i + 1}
            </div>
          ))}
        </div>

        {/* Text editor box container */}
        <div className="flex-1 relative h-full overflow-hidden">
          
          {/* Regex syntax Highlight Overlay */}
          <pre
            ref={preHighlightRef}
            className={`absolute inset-0 p-4 font-mono text-xs sm:text-sm leading-relaxed pointer-events-none select-none text-white overflow-auto scrollbar-thin ${
              wordWrap ? 'whitespace-pre-wrap break-all' : 'whitespace-pre'
            }`}
            style={{ margin: 0, boxSizing: 'border-box' }}
            dangerouslySetInnerHTML={{ __html: formattedOverlayHTML }}
          />

          {/* Transparent Input interactive text area */}
          <textarea
            id="playground-ide-editor"
            ref={textareaRef}
            value={activeFileContent}
            onChange={(e) => {
              // Record undo history on first keystroke
              if (undoHistory[`${activeProjectId}_${activeFileName}`]?.length === 0 || activeFileContent.length - e.target.value.length > 5 || e.target.value.length - activeFileContent.length > 5) {
                pushToUndoStack(activeFileContent);
              }
              handleContentChange(e.target.value);
            }}
            onKeyDown={handleKeyDown}
            onScroll={handleScroll}
            className={`absolute inset-0 p-4 bg-transparent font-mono text-xs sm:text-sm leading-relaxed outline-none resize-none text-transparent caret-white selection:bg-[#60A5FA]/30 overflow-auto scrollbar-thin ${
              wordWrap ? 'whitespace-pre-wrap break-all' : 'whitespace-pre'
            }`}
            style={{ margin: 0, boxSizing: 'border-box' }}
            placeholder="// Code editor canvas area..."
            spellCheck={false}
          />
        </div>

      </div>

      {/* 5. Mobile Character Coding booster panel */}
      <div className="bg-[#0A0D10]/95 border-t border-white/5 px-2 py-1.5 flex gap-1.5 overflow-x-auto scrollbar-none shrink-0 min-h-10 items-center justify-start select-none">
        {['Tab', '<', '>', '/', '=', '"', '!', '{', '}', '(', ')', ';', ':', '.', '[', ']'].map((char) => (
          <button
            key={char}
            onClick={() => handleInsertBoosterSymbol(char)}
            className="px-2.5 py-1 bg-white/5 active:bg-[#60A5FA]/20 border border-white/5 text-slate-300 font-mono text-xs rounded-lg cursor-pointer flex-shrink-0 font-bold max-h-7"
          >
            {char}
          </button>
        ))}
      </div>

      {/* 6. Bottom Sticky Action Toolbar with Glassmorphism */}
      <footer className="h-14 bg-[#0A0D10]/90 backdrop-blur-md border-t border-white/10 px-3 flex items-center justify-between shrink-0 select-none z-10">
        
        {/* Undo & Redo Controls */}
        <div className="flex items-center gap-1">
          <button
            id="editor-btn-undo"
            onClick={triggerUndo}
            className="p-2.5 bg-white/5 hover:bg-white/10 active:bg-[#60A5FA]/20 text-slate-300 hover:text-white rounded-lg transition-all cursor-pointer"
            title="Undo"
          >
            <Undo className="w-4 h-4" />
          </button>

          <button
            id="editor-btn-redo"
            onClick={triggerRedo}
            className="p-2.5 bg-white/5 hover:bg-white/10 active:bg-[#60A5FA]/20 text-slate-300 hover:text-white rounded-lg transition-all cursor-pointer"
            title="Redo"
          >
            <Redo className="w-4 h-4" />
          </button>
        </div>

        {/* Search, Save, Run Actions */}
        <div className="flex items-center gap-1.5">
          <button
            id="editor-btn-search"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className={`p-2.5 active:bg-[#60A5FA]/20 rounded-lg transition-all cursor-pointer ${isSearchOpen ? 'bg-[#60A5FA]/20 text-[#60A5FA]' : 'bg-white/5 text-slate-300 hover:text-white'}`}
            title="Search and Replace"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            id="editor-btn-save"
            onClick={triggerManualSave}
            className="p-2.5 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white rounded-lg transition-all cursor-pointer"
            title="Save Project"
          >
            <Save className="w-4 h-4" />
          </button>

          <button
            id="editor-btn-run"
            onClick={triggerCompilerRun}
            className="flex items-center gap-1.5 px-4.5 py-2.5 bg-gradient-to-r from-blue-500 to-[#60A5FA] active:from-blue-600 text-black font-black uppercase text-xs rounded-xl shadow-lg transition-all select-none shadow-blue-500/10 cursor-pointer"
            title="Compile and Open Browser Preview"
          >
            <Play className="w-3.5 h-3.5 fill-black" />
            <span>Run</span>
          </button>
        </div>

        {/* Keyboard Closer trigger */}
        <div>
          <button
            id="editor-btn-close-keyboard"
            onClick={triggerCloseKeyboard}
            className="px-2.5 py-1.5 bg-white/5 hover:bg-white/10 text-[10px] uppercase font-black tracking-wider text-slate-400 hover:text-slate-200 border border-white/5 rounded-lg cursor-pointer"
            title="Close Keyboard"
          >
            Blur Focus
          </button>
        </div>
      </footer>


      {/* MODAL 1: Sliding Full Screen Left Main Drawer (Menus, Tabs, reset progress) */}
      <AnimatePresence>
        {isMainMenuOpen && (
          <>
            <div className="fixed inset-0 bg-black/80 backdrop-blur-xs z-40 transition-opacity" onClick={() => setIsMainMenuOpen(false)} />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="fixed left-0 top-0 bottom-0 max-w-xs w-full bg-[#0A0D10] border-r border-white/10 z-50 p-5 flex flex-col justify-between"
            >
              <div className="space-y-6">
                
                {/* Logo and title */}
                <div className="flex justify-between items-center pb-2 border-b border-white/5 select-none">
                  <div>
                    <h2 className="text-sm font-black text-white flex items-center gap-1.5 uppercase tracking-wider">
                      <span className="p-1 bg-[#60A5FA]/10 border border-[#60A5FA]/20 text-[#60A5FA] text-[10px] rounded leading-none font-black font-sans">IDE</span>
                      Workspace Menu
                    </h2>
                    <p className="text-[9px] font-mono text-slate-500 mt-1">Dev1 Mobile Web Studio v3</p>
                  </div>
                  <button
                    onClick={() => setIsMainMenuOpen(false)}
                    className="p-1.5 hover:bg-white/5 text-slate-400 hover:text-white rounded-lg cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Return Modules Links */}
                <div className="space-y-2 select-none">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block px-1.5">Navigate Out</span>
                  
                  <button
                    onClick={() => {
                      setIsMainMenuOpen(false);
                      if (onNavigateToModule) onNavigateToModule('home');
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-slate-300 hover:text-white hover:bg-white/5 hover:border-l-2 hover:border-[#60A5FA] rounded-md transition-all text-left cursor-pointer"
                  >
                    <Home className="w-4 h-4 text-sky-400" />
                    <span>🏠 Home Dashboard</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsMainMenuOpen(false);
                      if (onNavigateToModule) onNavigateToModule('learn');
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-slate-300 hover:text-white hover:bg-white/5 hover:border-l-2 hover:border-[#60A5FA] rounded-md transition-all text-left cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-orange-400" />
                    <span>📖 Lessons & Quizzes</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsMainMenuOpen(false);
                      if (onNavigateToModule) onNavigateToModule('achievements');
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-slate-300 hover:text-white hover:bg-white/5 hover:border-l-2 hover:border-[#60A5FA] rounded-md transition-all text-left cursor-pointer"
                  >
                    <Award className="w-4 h-4 text-yellow-400" />
                    <span>🏆 Badges & Achievements</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsMainMenuOpen(false);
                      if (onNavigateToModule) onNavigateToModule('profile');
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-slate-300 hover:text-white hover:bg-white/5 hover:border-l-2 hover:border-[#60A5FA] rounded-md transition-all text-left cursor-pointer"
                  >
                    <User className="w-4 h-4 text-fuchsia-400" />
                    <span>👤 Profile & Theme settings</span>
                  </button>

                </div>

                {/* Templates Shortcuts Reset */}
                <div className="space-y-1.5">
                  <div className="border-t border-white/5 my-3" />
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block px-1.5 select-none">Workspace Options</span>

                  <button
                    onClick={() => {
                      if (window.confirm("Restore current active file back to original default code template?")) {
                        pushToUndoStack(activeFileContent);
                        if (activeFileName === 'index.html') handleContentChange(DEFAULT_STARTER_HTML);
                        else if (activeFileName === 'style.css') handleContentChange(DEFAULT_STARTER_CSS);
                        else if (activeFileName === 'script.js') handleContentChange(DEFAULT_STARTER_JS);
                        showToast("Reverted file back to default");
                      }
                      setIsMainMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-red-400 hover:bg-red-500/5 rounded-md flex items-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset This File</span>
                  </button>
                </div>

              </div>

              {/* Version & info footer signature */}
              <div className="select-none text-left p-2.5 bg-black/40 rounded-lg border border-white/5">
                <p className="text-[10px] text-slate-400 font-bold">Autosave Engine active</p>
                <p className="text-[9px] text-slate-600 mt-1 font-mono leading-none">{saveStatus}</p>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>


      {/* MODAL 2: Right Hand Side Sliding Files Drawer (VFS / Draft projects management) */}
      <AnimatePresence>
        {isFilesSidebarOpen && (
          <>
            <div className="fixed inset-0 bg-black/80 backdrop-blur-xs z-40 transition-opacity" onClick={() => setIsFilesSidebarOpen(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 bottom-0 max-w-xs w-full bg-[#0A0D10] border-l border-white/10 z-50 p-5 flex flex-col justify-between"
            >
              
              <div className="space-y-5 flex-1 flex flex-col min-h-0">
                
                {/* File system Header selector */}
                <div className="flex justify-between items-center border-b border-white/5 pb-2.5">
                  <div>
                    <span className="text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                      <Folder className="w-4 h-4 text-[#60A5FA]" />
                      Working Workspace Project
                    </span>
                  </div>
                  <button
                    onClick={() => setIsFilesSidebarOpen(false)}
                    className="p-1.5 hover:bg-white/5 text-slate-400 hover:text-white rounded-lg cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Project Draft name rename block */}
                <div className="bg-black/40 p-3 rounded-xl border border-white/5 space-y-2 select-all select-none">
                  <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
                    <span>Draft Identifier:</span>
                    {isEditingName ? (
                      <button
                        onClick={() => {
                          setIsEditingName(false);
                          if (editProjectName.trim()) {
                            setProjects(prev => {
                              const list = prev.map(p => p.id === activeProjectId ? { ...p, name: editProjectName } : p);
                              localStorage.setItem(LOCAL_PROJECTS_KEY, JSON.stringify(list));
                              return list;
                            });
                            showToast("Rename applied");
                          }
                        }}
                        className="text-[9px] font-bold text-emerald-400 uppercase select-none cursor-pointer"
                      >
                        ✔ Apply
                      </button>
                    ) : (
                      <button
                        onClick={() => setIsEditingName(true)}
                        className="text-[9px] text-[#60A5FA] underline select-none cursor-pointer"
                      >
                        Rename
                      </button>
                    )}
                  </div>
                  
                  {isEditingName ? (
                    <input
                      type="text"
                      className="w-full bg-black border border-white/20 rounded-md py-1 px-2.5 text-xs text-white mt-1 outline-none font-mono"
                      value={editProjectName}
                      onChange={(e) => setEditProjectName(e.target.value)}
                      autoFocus
                    />
                  ) : (
                    <h3 className="text-xs font-black text-white truncate max-w-[200px]">{projectObj?.name}</h3>
                  )}
                </div>

                {/* Virtual File System list */}
                <div className="flex-1 flex flex-col min-h-0">
                  <div className="flex justify-between items-center px-1 mb-2 select-none">
                    <span className="text-[10px] font-black tracking-widest text-[#64748B] uppercase">Workspace Files</span>
                    <button
                      onClick={() => setIsNewFileModalOpen(true)}
                      className="text-[10px] font-black text-[#60A5FA] flex items-center gap-0.5 hover:underline cursor-pointer"
                    >
                      + New File
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 text-left scrollbar-thin">
                    {projectObj?.files.map(f => {
                      const isActiveFile = f.name === activeFileName;
                      return (
                        <div
                          key={f.name}
                          onClick={() => {
                            switchActiveFile(f.name);
                            setIsFilesSidebarOpen(false);
                          }}
                          className={`flex items-center justify-between p-2.5 rounded-lg border cursor-pointer group transition-all ${
                            isActiveFile 
                              ? 'bg-[#60A5FA]/10 border-[#60A5FA]/30 text-[#60A5FA] font-black' 
                              : 'bg-black/15 border-white/5 hover:border-white/10 text-slate-300 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-2 select-none">
                            <FileCode className="w-3.5 h-3.5 shrink-0" />
                            <span className="text-xs font-mono">{f.name}</span>
                          </div>

                          {f.name !== 'index.html' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteVirtualFile(f.name);
                              }}
                              className="p-1 opacity-0 group-hover:opacity-100 text-slate-500 hover:text-red-400 rounded-md transition-all cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Collapsible section of project drafts list */}
                <div className="space-y-2 border-t border-white/5 pt-3">
                  <div className="flex justify-between items-center px-1 select-none">
                    <span className="text-[10px] font-black tracking-widest text-slate-500 uppercase">Save Room Drafts</span>
                    <button
                      onClick={handleCreateNewProjectDraft}
                      className="text-[9px] font-black text-[#60A5FA] uppercase border border-[#60A5FA]/20 px-1.5 py-0.5 rounded-md hover:bg-[#60A5FA]/10 cursor-pointer"
                    >
                      + Draft
                    </button>
                  </div>

                  <div className="max-h-[140px] overflow-y-auto space-y-1.5 scrollbar-none text-left">
                    {projects.map(proj => {
                      const isActive = proj.id === activeProjectId;
                      const dateText = new Date(proj.lastModified).toLocaleDateString([], { month: 'short', day: 'numeric' });
                      return (
                        <div
                          key={proj.id}
                          onClick={() => handleSelectProjectDraft(proj)}
                          className={`flex items-center justify-between p-2 rounded-lg cursor-pointer ${
                            isActive
                              ? 'bg-[#38BDF8]/10 text-white'
                              : 'bg-black/35 hover:bg-black/60 text-slate-400'
                          }`}
                        >
                          <div className="flex flex-col min-w-0 pr-2 select-none">
                            <span className="text-[11px] font-bold truncate max-w-[120px]">{proj.name}</span>
                            <span className="text-[8px] text-slate-500 font-mono">Mod {dateText}</span>
                          </div>

                          {projects.length > 1 && (
                            <button
                              onClick={(e) => handleDeleteProjectDraft(e, proj.id)}
                              className="p-1 hover:text-red-400 cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>


              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* NEW FILE MODAL OVERLAY */}
      <AnimatePresence>
        {isNewFileModalOpen && (
          <div className="fixed inset-0 bg-black/95 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#0A0D10] border border-white/10 rounded-2xl p-5 w-full max-w-sm text-left space-y-4 shadow-2xl"
            >
              <div>
                <h3 className="text-sm font-black text-white">New Virtual File</h3>
                <p className="text-[10px] text-slate-500 font-mono mt-1">Specify layout filename. Supported sizes: .html, .css, .js</p>
              </div>

              <input
                type="text"
                className="w-full bg-black border border-white/10 rounded-lg p-3 text-xs text-white outline-none font-mono focus:border-[#60A5FA]"
                placeholder="style-about.css"
                value={newFileNameInput}
                onChange={(e) => setNewFileNameInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCreateVirtualFile()}
                autoFocus
              />

              <div className="flex gap-2 justify-end select-none">
                <button
                  onClick={() => {
                    setIsNewFileModalOpen(false);
                    setNewFileNameInput('');
                  }}
                  className="px-4 py-2 hover:bg-white/5 border border-transparent hover:border-white/10 text-slate-300 hover:text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateVirtualFile}
                  className="px-4.5 py-2.5 bg-[#60A5FA] active:bg-blue-600 text-black font-black uppercase text-xs rounded-xl shadow-lg shadow-blue-500/10 cursor-pointer"
                >
                  Create
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>


      {/* Elegant visual toast banner notifications */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-[#60A5FA] border border-[#60A5FA] text-black px-4.5 py-2.5 rounded-full text-xs font-black shadow-lg shadow-[#60A5FA]/10 flex items-center gap-2 z-50 select-none whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 fill-black" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
