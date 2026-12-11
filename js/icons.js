(function (root) {
  // Ícones simples em traço (16px), desenhados à mão no estilo dos ícones do Notion.
  var PATHS = {
    generic: '<circle cx="8" cy="8" r="5.5"/>',
    java: '<path d="M4 10h7v1.5a2.5 2.5 0 0 1-2.5 2.5h-2A2.5 2.5 0 0 1 4 11.5z"/><path d="M11 10.5h1a1.5 1.5 0 0 1 0 3h-1"/><path d="M7 2c-1 1.5 1 2.5 0 4M9.5 3c-1 1.5 1 2.5 0 4"/>',
    spring: '<path d="M13 3c-6 0-10 3-10 7.5A2.5 2.5 0 0 0 5.5 13C10 13 13 9 13 3z"/><path d="M3.5 12.5 9 7"/>',
    database: '<ellipse cx="8" cy="4" rx="5" ry="2"/><path d="M3 4v8c0 1.1 2.2 2 5 2s5-.9 5-2V4"/><path d="M3 8c0 1.1 2.2 2 5 2s5-.9 5-2"/>',
    leaf: '<path d="M8 14V8"/><path d="M8 8C8 5 10 2.5 13 2c0 3.5-2 6-5 6z"/><path d="M8 10c0-2-1.5-4-5-4.5 0 3 2 4.5 5 4.5z"/>',
    test: '<path d="M6 2h4M7 2v4l-3.5 6.5A1 1 0 0 0 4.4 14h7.2a1 1 0 0 0 .9-1.5L9 6V2"/><path d="M5 10h6"/>',
    html: '<path d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5"/>',
    css: '<rect x="2.5" y="2.5" width="11" height="11" rx="2"/><path d="M6 6.5h4M6 9.5h3"/>',
    js: '<rect x="2.5" y="2.5" width="11" height="11" rx="2"/><path d="M7 6v4a1.2 1.2 0 0 1-2.2.6M11 6.5c-.4-.5-1.6-.6-1.9 0-.6 1.2 2.4 1.2 1.9 2.6-.3.8-1.6.8-2.2.2"/>',
    pwa: '<rect x="4.5" y="1.5" width="7" height="13" rx="1.5"/><path d="M7 12.5h2"/>',
    git: '<circle cx="4.5" cy="4" r="1.5"/><circle cx="4.5" cy="12" r="1.5"/><circle cx="11.5" cy="6" r="1.5"/><path d="M4.5 5.5v5M11.5 7.5c0 2-2 2.5-5.5 3.5"/>',
    docker: '<path d="M2 8.5h11.5c.5 0 1-.6.5-1.5M2 8.5c0 3 2 5 5.5 5 3.5 0 5.5-2 6-5"/><path d="M4 6.5h2v2H4zM6 6.5h2v2H6zM8 6.5h2v2H8zM6 4.5h2v2H6z"/>',
    editor: '<rect x="1.5" y="2.5" width="13" height="11" rx="1.5"/><path d="m5 7 1.5 1.5L5 10M8 10h3"/>',
    api: '<path d="M5 5 2 8l3 3M11 5l3 3-3 3M9.5 3.5l-3 9"/>',
    image: '<rect x="2" y="2.5" width="12" height="11" rx="1.5"/><circle cx="6" cy="6" r="1.2"/><path d="m2.5 12 4-4 3 3 1.5-1.5 2.5 2.5"/>',
    video: '<rect x="1.5" y="3.5" width="9" height="9" rx="1.5"/><path d="m10.5 7 4-2v6l-4-2"/>',
    palette: '<path d="M8 2a6 6 0 0 0 0 12c1 0 1.5-.6 1.5-1.3 0-1-.8-1.2-.8-2 0-.6.5-1.2 1.3-1.2H12a2 2 0 0 0 2-2C14 4.5 11.3 2 8 2z"/><circle cx="5" cy="7" r=".8"/><circle cx="7.5" cy="4.8" r=".8"/><circle cx="10.5" cy="5.5" r=".8"/>',
    globe: '<circle cx="8" cy="8" r="6"/><path d="M2 8h12M8 2c2 2 2 10 0 12M8 2c-2 2-2 10 0 12"/>',
    folder: '<path d="M2 4.5A1.5 1.5 0 0 1 3.5 3h2.8l1.4 1.5h4.8A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5z"/>',
    mail: '<rect x="2" y="3.5" width="12" height="9" rx="1.5"/><path d="m2.5 4.5 5.5 4 5.5-4"/>',
    linkedin: '<rect x="2" y="2" width="12" height="12" rx="2"/><path d="M5 7v4M5 5v.01M8 11V7M8 9c0-1.5 3-2.2 3 0v2"/>',
    github: '<path d="M6 13c-3 1-3-1.5-4-2M10 14v-2.2c0-.8.2-1.2-.4-1.8 2-.2 3.9-1 3.9-4.3 0-.9-.3-1.7-.9-2.3.1-.6.1-1.4-.1-2.1 0 0-.8-.2-2.3.9a7.8 7.8 0 0 0-4.2 0C4.5 1.1 3.7 1.3 3.7 1.3c-.2.7-.2 1.5-.1 2.1-.6.6-.9 1.4-.9 2.3 0 3.3 1.9 4.1 3.9 4.3-.4.4-.6 1-.6 1.7V14"/>',
    whatsapp: '<path d="M2.5 13.5 3.4 11A5.5 5.5 0 1 1 5.2 12.7z"/><path d="M6 6c0 2 2 4 4 4l.8-1-1.2-.6-.6.6c-.8-.3-1.5-1-1.8-1.8l.6-.6L7.2 5.4z"/>',
    book: '<path d="M2.5 3.5c2-.8 3.8-.8 5.5.5v9.5c-1.7-1.3-3.5-1.3-5.5-.5zM13.5 3.5c-2-.8-3.8-.8-5.5.5v9.5c1.7-1.3 3.5-1.3 5.5-.5z"/>',
    sparkle: '<path d="M8 2v12M2 8h12M3.8 3.8l8.4 8.4M12.2 3.8l-8.4 8.4"/>',
    grid: '<rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="9" y="2.5" width="4.5" height="4.5" rx="1"/><rect x="2.5" y="9" width="4.5" height="4.5" rx="1"/><rect x="9" y="9" width="4.5" height="4.5" rx="1"/>',
    wrench: '<path d="M10 2.5a3.5 3.5 0 0 0-3.3 4.6L2.5 11.3a1.5 1.5 0 0 0 2.2 2.2l4.2-4.2A3.5 3.5 0 0 0 13.5 6l-2 .5-2-2 .5-2z"/>',
    copy: '<rect x="5.5" y="5.5" width="8" height="8" rx="1.8"/><path d="M10.5 5.5V4a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 4v5A1.5 1.5 0 0 0 4 10.5h1.5"/>',
    check: '<path d="m3.5 8.5 3 3 6-7"/>',
    chevron: '<path d="m4 6 4 4 4-4"/>',
    external: '<path d="M9 2.5h4.5V7M13.5 2.5 7.5 8.5M12 9.5v3a1 1 0 0 1-1 1H3.5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3"/>',
  };

  function icon(name, size) {
    var px = size || 16;
    var body = PATHS[name] || PATHS.generic;
    return '<svg class="icon" width="' + px + '" height="' + px + '" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + '</svg>';
  }

  // Nomes oferecidos na galeria do editar.html (o genérico é só a reserva).
  var ICON_NAMES = Object.keys(PATHS).filter(function (n) { return n !== 'generic'; });

  var api = { icon: icon, ICON_NAMES: ICON_NAMES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Portfolio = Object.assign(root.Portfolio || {}, api);
})(this);
