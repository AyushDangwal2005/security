import { motion } from 'framer-motion';
import { Download, Chrome, Globe, FileJson } from 'lucide-react';
import { useCallback } from 'react';

export function ExtensionDownload() {
  const generateManifest = useCallback(() => {
    const manifest = {
      manifest_version: 3,
      name: "AI Side Detection",
      version: "1.0.0",
      description: "AI-powered side detection panel for any website. Analyze text, get formula-based solutions.",
      permissions: ["activeTab", "scripting"],
      action: {
        default_popup: "popup.html",
        default_icon: { "16": "icon16.png", "48": "icon48.png", "128": "icon128.png" }
      },
      content_scripts: [{
        matches: ["<all_urls>"],
        js: ["content.js"],
        css: ["sidebar.css"]
      }]
    };

    const contentJs = `
(function() {
  const sidebar = document.createElement('div');
  sidebar.id = 'ai-side-detection';
  sidebar.style.cssText = 'position:fixed;top:0;right:0;width:320px;height:100vh;z-index:999999;border-left:1px solid #e5e7eb;background:white;backdrop-filter:blur(12px);overflow-y:auto;font-family:system-ui;box-shadow:-4px 0 16px rgba(0,0,0,0.05);transition:transform 0.3s ease;';
  sidebar.innerHTML = '<div style="padding:16px;border-bottom:1px solid #e5e7eb;display:flex;align-items:center;gap:8px"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg><span style="font-size:14px;font-weight:500">Side Detection</span><button id="ai-sd-close" style="margin-left:auto;cursor:pointer;background:none;border:none;font-size:18px">&times;</button></div><div id="ai-sd-content" style="padding:16px"><p style="font-size:12px;color:#6b7280;text-align:center;padding:40px 0">Select text on the page to analyze</p></div>';
  document.body.appendChild(sidebar);
  
  document.getElementById('ai-sd-close').addEventListener('click', () => { sidebar.style.transform = 'translateX(100%)'; });
  
  document.addEventListener('mouseup', () => {
    const selection = window.getSelection().toString().trim();
    if (selection.length > 2) {
      const content = document.getElementById('ai-sd-content');
      const card = document.createElement('div');
      card.style.cssText = 'background:#f9fafb;border-radius:8px;padding:12px;margin-bottom:8px;font-size:12px;';
      card.innerHTML = '<div style="font-family:monospace;color:#3b82f6;font-size:10px;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:4px">Detection</div><p style="color:#6b7280;margin-bottom:8px;word-break:break-all">' + selection.slice(0, 100) + '</p><code style="display:block;background:#f3f4f6;padding:8px;border-radius:4px;font-family:monospace;font-size:11px">DETECT("' + selection.slice(0, 40) + '") → Analyze</code>';
      content.insertBefore(card, content.firstChild);
      sidebar.style.transform = 'translateX(0)';
    }
  });
})();`;

    const popupHtml = `<!DOCTYPE html><html><head><style>body{width:280px;padding:16px;font-family:system-ui;margin:0}h3{font-size:14px;margin:0 0 8px}p{font-size:12px;color:#6b7280;margin:0}</style></head><body><h3>AI Side Detection</h3><p>The detection panel is active on the current page. Select any text to analyze it.</p></body></html>`;

    const zip = [
      { name: 'manifest.json', content: JSON.stringify(manifest, null, 2) },
      { name: 'content.js', content: contentJs },
      { name: 'popup.html', content: popupHtml },
      { name: 'sidebar.css', content: '' },
    ];

    // Download as individual files in a text bundle
    const bundle = zip.map(f => `=== ${f.name} ===\n${f.content}`).join('\n\n');
    const blob = new Blob([bundle], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ai-side-detection-extension.txt';
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const downloadManifestOnly = useCallback(() => {
    const manifest = {
      manifest_version: 3,
      name: "AI Side Detection",
      version: "1.0.0",
      description: "AI-powered side detection panel for any website.",
      permissions: ["activeTab", "scripting"],
      action: { default_popup: "popup.html" },
      content_scripts: [{ matches: ["<all_urls>"], js: ["content.js"], css: ["sidebar.css"] }]
    };
    const blob = new Blob([JSON.stringify(manifest, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'manifest.json';
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  return (
    <div className="bg-surface rounded-xl shadow-card p-5">
      <div className="flex items-center gap-2 mb-3">
        <Globe className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-medium">Browser Extension</h3>
      </div>
      <p className="text-xs text-muted-foreground mb-4">
        Install the Side Detection panel on any website. Works as a Chrome/Edge extension.
      </p>
      <div className="grid grid-cols-2 gap-2">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={generateManifest}
          className="flex items-center justify-center gap-2 bg-primary text-primary-foreground text-xs font-medium py-2.5 rounded-lg"
        >
          <Download className="w-3.5 h-3.5" />
          Full Extension
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={downloadManifestOnly}
          className="flex items-center justify-center gap-2 bg-muted text-foreground text-xs font-medium py-2.5 rounded-lg"
        >
          <FileJson className="w-3.5 h-3.5" />
          Manifest Only
        </motion.button>
      </div>
      <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
        <Chrome className="w-3 h-3" />
        <span>Chrome · Edge · Brave compatible</span>
      </div>
    </div>
  );
}
