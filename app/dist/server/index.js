// Build script replaces this marker with the small, versioned app shell.
const ASSETS = {"/":{"type":"text/html; charset=utf-8","content":"<!doctype html>\r\n<html lang=\"pt-PT\" data-theme=\"pink\">\r\n<head>\r\n  <meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\r\n  <meta name=\"theme-color\" content=\"#FF007F\"><meta name=\"description\" content=\"Painel privado Tai Marzell\">\r\n  <title>Tai Marzell · Painel privado</title>\r\n  <link rel=\"manifest\" href=\"/manifest.webmanifest\"><link rel=\"icon\" href=\"/assets/icon-192.png\">\r\n  <link rel=\"stylesheet\" href=\"/styles.css\"><link rel=\"stylesheet\" href=\"/pink-theme.css\"><link rel=\"stylesheet\" href=\"/desktop.css\">\r\n</head>\r\n<body>\r\n  <svg class=\"icon-sprite\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\">\r\n    <symbol id=\"i-home\" viewBox=\"0 0 32 32\"><path d=\"M3 15 16 4l13 11M7 13v15h18V13M13 28V18h6v10\"/></symbol>\r\n    <symbol id=\"i-cards\" viewBox=\"0 0 32 32\"><rect x=\"7\" y=\"4\" width=\"20\" height=\"25\" rx=\"2\"/><path d=\"M5 8H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h3m10-18 1.4 4.6L23 16l-4.6 1.4L11 16l4.6-1.4Z\"/></symbol>\r\n    <symbol id=\"i-people\" viewBox=\"0 0 32 32\"><circle cx=\"12\" cy=\"10\" r=\"5\"/><path d=\"M2 27v-2a9 9 0 0 1 18 0v2H2Zm20-21a5 5 0 0 1 0 9m0 3a8 8 0 0 1 8 8v1h-7\"/></symbol>\r\n    <symbol id=\"i-folder\" viewBox=\"0 0 32 32\"><path d=\"M2 10V7a3 3 0 0 1 3-3h8l3 4h11a3 3 0 0 1 3 3v15a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V10Zm0 4h28\"/></symbol>\r\n    <symbol id=\"i-chart\" viewBox=\"0 0 32 32\"><path d=\"M2 28h28M5 25v-8h5v8m2 0V11h5v14m2 0V4h6v21\"/></symbol>\r\n    <symbol id=\"i-settings\" viewBox=\"0 0 32 32\"><circle cx=\"16\" cy=\"16\" r=\"5\"/><path d=\"M16 2v5m0 18v5M2 16h5m18 0h5M6 6l4 4m12 12 4 4M26 6l-4 4M10 22l-4 4\"/></symbol>\r\n  </svg>\r\n  <div class=\"site-shell\">\r\n    <div class=\"ornament ornament-left\" aria-hidden=\"true\"></div><div class=\"ornament ornament-right\" aria-hidden=\"true\"></div>\r\n    <header class=\"brand-header\"><p class=\"eyebrow\">Painel privado <span class=\"eyebrow-mark\">✦</span> Organização pessoal</p><h1>Tai Marzell</h1><div class=\"brand-divider\" aria-hidden=\"true\"><span>✦</span></div><p class=\"brand-subtitle\">Leituras <b>·</b> Clientes <b>·</b> Arquivos privados</p><button class=\"settings-link\" type=\"button\" data-page=\"settings\"><svg><use href=\"#i-settings\"/></svg><span>Configurações</span></button></header>\r\n    <main id=\"content\" tabindex=\"-1\">\r\n      <section class=\"page is-active\" id=\"page-home\" aria-labelledby=\"home-title\"><h2 id=\"home-title\" class=\"sr-only\">Início</h2><div class=\"dashboard-grid\"><div class=\"dashboard-left\"><div class=\"metrics\">\r\n        <button class=\"metric\" type=\"button\" data-page=\"readings\"><svg><use href=\"#i-cards\"/></svg><strong id=\"metric-readings\">0</strong><span>Tiragens</span></button>\r\n        <button class=\"metric\" type=\"button\" data-page=\"clients\"><svg><use href=\"#i-people\"/></svg><strong id=\"metric-clients\">0</strong><span>Clientes</span></button>\r\n        <button class=\"metric\" type=\"button\" data-page=\"files\"><svg><use href=\"#i-folder\"/></svg><strong id=\"metric-files\">0</strong><span>Arquivos</span></button>\r\n        <button class=\"metric\" type=\"button\" data-page=\"reports\"><svg><use href=\"#i-chart\"/></svg><strong class=\"metric-label\" id=\"metric-revenue\">€ 0</strong><span>Recebido</span></button>\r\n      </div><div class=\"quick-actions\"><button class=\"action action-primary\" type=\"button\" data-form=\"reading\"><svg><use href=\"#i-cards\"/></svg><span>Nova tiragem</span></button><button class=\"action action-light\" type=\"button\" data-form=\"client\"><svg><use href=\"#i-people\"/></svg><span>Novo cliente</span></button></div><button class=\"wide-action\" type=\"button\" data-form=\"session\">Adicionar tiragem ao cliente</button></div>\r\n      <div class=\"dashboard-right\"><div class=\"section-heading\"><h2>Tiragens recentes</h2><button type=\"button\" data-page=\"clients\">Ver histórico</button></div><div class=\"recent-list\" id=\"home-sessions\"></div></div></div></section>\r\n      <section class=\"page subpage\" id=\"page-readings\" aria-labelledby=\"readings-title\" hidden><p class=\"eyebrow\">O seu catálogo</p><div class=\"page-title\"><h2 id=\"readings-title\">Tiragens</h2><button class=\"small-accent\" data-form=\"reading\">Nova tiragem</button></div><p>Edite descrições, preços, categorias e a imagem de cada tiragem.</p><div class=\"toolbar\"><input id=\"search-readings\" aria-label=\"Pesquisar tiragens\" placeholder=\"Pesquisar tiragens\" type=\"search\"><select id=\"filter-readings\" aria-label=\"Estado\"><option value=\"all\">Todas</option><option value=\"active\">Ativas</option><option value=\"paused\">Pausadas</option><option value=\"archived\">Arquivadas</option></select></div><div class=\"catalog-grid\" id=\"readings-list\"></div></section>\r\n      <section class=\"page subpage\" id=\"page-clients\" aria-labelledby=\"clients-title\" hidden><p class=\"eyebrow\">Pessoas e histórias</p><div class=\"page-title\"><h2 id=\"clients-title\">Clientes</h2><button class=\"small-accent\" data-form=\"client\">Novo cliente</button></div><p>Histórico, notas e arquivos associados a cada pessoa.</p><div id=\"clients-index\"><div class=\"toolbar\"><input id=\"search-clients\" aria-label=\"Pesquisar clientes\" placeholder=\"Pesquisar clientes\" type=\"search\"></div><div class=\"client-grid\" id=\"clients-list\"></div></div><div id=\"client-detail\" hidden></div></section>\r\n      <section class=\"page subpage\" id=\"page-files\" aria-labelledby=\"files-title\" hidden><p class=\"eyebrow\">Biblioteca privada</p><div class=\"page-title\"><h2 id=\"files-title\">Arquivos</h2><div><button class=\"small-accent\" data-form=\"file\">Enviar arquivo</button><button class=\"small-accent secondary\" data-form=\"link\">Adicionar link</button></div></div><p>Imagens, PDFs, áudios e links, organizados por categoria ou cliente.</p><div class=\"toolbar\"><input id=\"search-files\" aria-label=\"Pesquisar arquivos\" placeholder=\"Pesquisar arquivos\" type=\"search\"></div><div id=\"files-list\"></div></section>\r\n      <section class=\"page subpage\" id=\"page-reports\" aria-labelledby=\"reports-title\" hidden><p class=\"eyebrow\">Visão geral</p><h2 id=\"reports-title\">Relatórios</h2><p>Resumo dos registos feitos pela Tai.</p><div class=\"report-grid\" id=\"reports-content\"></div><button class=\"wide-action\" type=\"button\" id=\"export-backup\">Exportar cópia dos dados</button></section>\r\n      <section class=\"page subpage\" id=\"page-settings\" aria-labelledby=\"settings-title\" hidden><p class=\"eyebrow\">Personalização</p><h2 id=\"settings-title\">Configurações</h2><p>O tema troca o fundo, os cartões, os botões e a navegação.</p><fieldset class=\"theme-options\"><legend>Tema do aplicativo</legend><label><input type=\"radio\" name=\"accent\" value=\"pink\" checked><span class=\"swatch swatch-pink\"></span><span><strong>Rosa vivo</strong><small>#FF007F · padrão</small></span></label><label><input type=\"radio\" name=\"accent\" value=\"raspberry\"><span class=\"swatch swatch-raspberry\"></span><span><strong>Framboesa</strong><small>#E30B5D</small></span></label></fieldset><div class=\"settings-grid\"><section><h3>Padrões das tiragens</h3><label>Duração (minutos)<input id=\"setting-duration\" type=\"number\" min=\"0\"></label><label>Prazo de entrega (dias)<input id=\"setting-days\" type=\"number\" min=\"0\"></label><label>Tipo de entrega<select id=\"setting-delivery\"><option>texto</option><option>áudio</option><option>vídeo</option><option>chamada</option><option>presencial</option></select></label></section><section><div class=\"section-heading\"><h3>Categorias</h3><button data-form=\"category\">Adicionar</button></div><div id=\"categories-list\"></div></section></div><p class=\"settings-note\">Ornamentos vetoriais leves, sem animações contínuas. O aplicativo respeita movimento reduzido.</p></section>\r\n    </main>\r\n    <nav class=\"bottom-nav\" aria-label=\"Navegação principal\"><button class=\"nav-item is-active\" data-page=\"home\" aria-current=\"page\"><svg><use href=\"#i-home\"/></svg><span>Início</span></button><button class=\"nav-item\" data-page=\"readings\"><svg><use href=\"#i-cards\"/></svg><span>Tiragens</span></button><button class=\"nav-item\" data-page=\"clients\"><svg><use href=\"#i-people\"/></svg><span>Clientes</span></button><button class=\"nav-item\" data-page=\"files\"><svg><use href=\"#i-folder\"/></svg><span>Arquivos</span></button><button class=\"nav-item\" data-page=\"reports\"><svg><use href=\"#i-chart\"/></svg><span>Relatórios</span></button><button class=\"nav-item nav-settings\" data-page=\"settings\"><svg><use href=\"#i-settings\"/></svg><span>Configurações</span></button></nav>\r\n  </div>\r\n  <dialog id=\"form-dialog\"><div class=\"dialog-top\"><h2 id=\"dialog-title\"></h2><button type=\"button\" id=\"close-dialog\" aria-label=\"Fechar\">×</button></div><form id=\"editor-form\"></form></dialog>\r\n  <div class=\"toast\" role=\"status\" aria-live=\"polite\"></div>\r\n  <script src=\"/app.js\" defer></script>\r\n</body>\r\n</html>\r\n","base64":false},"/styles.css":{"type":"text/css; charset=utf-8","content":":root{font-family:Segoe UI,Arial,sans-serif;color-scheme:dark;font-size:16px;background:#2f0018}*{box-sizing:border-box}body{margin:0;min-width:320px;color:#fff3da;background:radial-gradient(circle at 50% -18%,#62173c 0%,transparent 38%),radial-gradient(circle at 100% 80%,#51072c 0%,transparent 40%),#37001c;--accent:#ff007f;--accent-soft:#ff8abf;--accent-ink:#280a1b;--cream:#fff3da;--mint:#df91b8;--gold:#d8bb7e;--line:#9b4a72}body[data-accent=raspberry]{--accent:#e30b5d;--accent-soft:#ff91b4;--accent-ink:#290b19}button,input{font:inherit}button{cursor:pointer}button:focus-visible,input:focus-visible{outline:3px solid var(--accent-soft);outline-offset:3px}.icon-sprite,.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}.site-shell{position:relative;isolation:isolate;max-width:1120px;min-height:100svh;margin:auto;padding:0 clamp(16px,4vw,42px) 128px;overflow:hidden}.site-shell:before{content:\"\";position:absolute;inset:0;z-index:-2;opacity:.2;background:repeating-radial-gradient(circle at 12% 20%,transparent 0 24px,#c49aaf0c 25px 26px)}.ornament{position:absolute;z-index:-1;top:0;width:min(37vw,355px);height:260px;background:url(assets/botanical-corner.svg) no-repeat top left/contain;pointer-events:none;opacity:.91}.ornament-left{left:0}.ornament-right{right:0;transform:scaleX(-1)}.brand-header{text-align:center;position:relative;padding:68px 50px 24px}.eyebrow{margin:0;color:var(--mint);font-size:.8rem;letter-spacing:.23em;text-transform:uppercase;font-weight:600}.eyebrow-mark{color:var(--accent);margin:0 .65em}.brand-header h1{font:400 clamp(3.3rem,9vw,5.6rem)/1.12 Georgia,Times New Roman,serif;letter-spacing:-.055em;margin:11px 0 3px;color:var(--cream);text-shadow:0 3px 20px #15000a}.brand-divider{height:27px;max-width:300px;margin:auto;display:flex;align-items:center;gap:12px;color:var(--gold)}.brand-divider:before,.brand-divider:after{content:\"\";height:1px;flex:1;background:linear-gradient(90deg,transparent,var(--gold))}.brand-divider:after{transform:scaleX(-1)}.brand-subtitle{text-transform:uppercase;letter-spacing:.22em;font-size:.86rem;margin:10px 0 0;white-space:normal}.brand-subtitle b{color:var(--accent);font-weight:700;padding:0 .35em}.settings-link{position:absolute;right:0;top:28px;display:grid;place-items:center;width:40px;height:40px;background:#3f0824;border:1px solid var(--line);border-radius:50%;color:var(--cream)}svg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.settings-link svg{width:21px;height:21px}.demo-banner{width:max-content;max-width:100%;margin:0 auto 22px;color:#f8dfe9;font-size:.8rem;letter-spacing:.03em;border:1px solid #7f5268;border-radius:999px;padding:7px 13px;background:#3e0622aa}.demo-dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--accent);margin-right:6px}.metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.metric{min-height:166px;background:linear-gradient(145deg,#570d32,#3f0623 65%);color:var(--cream);border:2px solid #893961;border-radius:35px;box-shadow:0 12px 22px #1d000e70,inset 0 0 22px #812c5634;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;transition:transform .2s,border-color .2s}.metric:hover{transform:translateY(-3px);border-color:var(--accent-soft)}.metric svg{width:36px;height:36px;color:#e8cbda;margin-bottom:8px}.metric strong{font-size:2.2rem;line-height:1.1;font-weight:600}.metric .metric-label{font-size:1.28rem}.metric span{font-size:1rem}.quick-actions{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:28px 0 27px}.action{min-height:100px;border-radius:46px;display:flex;align-items:center;justify-content:center;gap:20px;font-size:clamp(1.1rem,3vw,1.65rem);font-weight:650;border:2px solid transparent;box-shadow:0 10px 24px #1f001075;transition:transform .18s,box-shadow .18s}.action:hover{transform:translateY(-3px);box-shadow:0 13px 28px #1b000e7d}.action svg{width:40px;height:40px;flex:none}.action-primary{color:#fff;background:linear-gradient(135deg,#ffffff24,transparent 65%),var(--accent);border-color:var(--accent-soft)}.action-primary svg{color:#fff}.action-light{color:#380820;background:linear-gradient(130deg,#fff7e6,#f3e9d2);border-color:#fff6df}.action-light svg{color:var(--accent)}.section-heading{display:flex;align-items:baseline;justify-content:space-between;gap:20px;margin:0 4px 19px}.section-heading h2,.subpage h2{font:400 clamp(1.9rem,5vw,2.75rem)/1.15 Georgia,Times New Roman,serif;margin:0}.section-heading button{border:0;background:none;color:var(--mint);font-weight:650;white-space:nowrap;padding:8px}.recent-list{display:grid;gap:14px}.recent-card{position:relative;min-width:0;min-height:126px;width:100%;display:flex;align-items:center;gap:20px;text-align:left;padding:13px 52px 13px 17px;color:var(--cream);background:linear-gradient(117deg,#4d0c2c,#440625 60%,#500b2e);border:2px solid #9d5b7c;border-radius:30px;box-shadow:inset 0 0 28px #66244545,0 6px 15px #1f00104d;transition:border-color .18s,transform .18s}.recent-card:hover{border-color:var(--accent-soft);transform:translateY(-2px)}.recent-card:after{content:\"\";position:absolute;right:0;bottom:0;width:145px;height:80px;background:url(assets/botanical-corner.svg) no-repeat top left/contain;opacity:.26;transform:rotate(180deg);pointer-events:none}.recent-card img{width:67px;height:100px;object-fit:cover;border-radius:8px;border:2px solid var(--gold);box-shadow:0 4px 12px #1f0010;flex:none}.recent-copy{display:flex;flex-direction:column;gap:7px;min-width:0;flex:1}.recent-copy strong{font:400 clamp(1.55rem,4vw,2.1rem) Georgia,serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.recent-type{letter-spacing:.12em;text-transform:uppercase;font-size:.82rem}.recent-date{font-size:1rem;color:#f3e9d2}.status{position:relative;z-index:1;align-self:flex-start;white-space:nowrap;background:#e9a5c7;color:#3a0720;border-radius:999px;padding:7px 14px;font-size:.87rem;font-weight:650}.status-waiting{background:#f8ecd0}.card-chevron{font-size:2.2rem;line-height:1;position:absolute;right:18px;top:43px;z-index:1}.bottom-nav{position:fixed;z-index:10;bottom:0;left:50%;transform:translateX(-50%);width:min(100%,1120px);display:flex;justify-content:space-around;align-items:stretch;gap:3px;padding:10px max(12px,env(safe-area-inset-left)) calc(11px + env(safe-area-inset-bottom));background:linear-gradient(135deg,#470627ed,#3b001ef8);border:1px solid #c5aa73;border-bottom:0;border-radius:34px 34px 0 0;box-shadow:0 -10px 28px #1c000eaa;}.nav-item{flex:1;min-width:0;max-width:160px;border:0;border-radius:25px;background:transparent;color:#f1e8d2;padding:8px 3px 6px;display:grid;justify-items:center;gap:4px;font-size:.86rem}.nav-item svg{width:27px;height:27px}.nav-item.is-active{background:#7c224f;color:white;box-shadow:inset 0 0 0 1px #b37192}.nav-item.is-active svg{color:var(--accent-soft)}.nav-item span{white-space:nowrap}.page[hidden]{display:none!important}.subpage{max-width:820px;margin:36px auto 0;min-height:590px}.subpage h2{font-size:3rem;margin:13px 0}.subpage>p:not(.eyebrow){color:#e5d2db;line-height:1.5;font-size:1.05rem;margin:0 0 26px}.toolbar{display:flex;gap:10px;margin:28px 0 18px}.toolbar input{flex:1;min-width:0;border-radius:16px;border:1px solid #ad7892;background:#490b2a;color:white;padding:13px 16px}.toolbar input::placeholder{color:#d3b8c6}.small-accent,.wide-action{border:1px solid #ffb4d4;border-radius:16px;padding:13px 18px;background:var(--accent);color:white;font-weight:700}.filter-row{display:flex;gap:9px;overflow:auto;padding-bottom:12px}.filter{display:block;border:1px solid #915874;border-radius:99px;padding:8px 14px;white-space:nowrap;color:#e5d1db}.filter.active{background:#e29dc0;color:#3b0620;border-color:#e29dc0}.catalog-card{display:flex;gap:18px;align-items:center;border:1px solid #975777;background:#490c2a;padding:16px;margin:12px 0;border-radius:24px}.catalog-card img{border-radius:5px}.catalog-card h3{font:400 1.45rem Georgia,serif;margin:0 0 7px}.catalog-card p{margin:0 0 5px;color:#f6dce7}.catalog-card span:not(.avatar){color:#d8a6bf;font-size:.9rem}.avatar{display:grid;place-items:center;width:60px;height:60px;border-radius:50%;background:#e08bb5;color:#3e0722;font-weight:700}.wide-action{width:100%;margin-top:15px}.library-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:13px}.library-grid>div{border:1px solid #975777;background:#490c2a;border-radius:22px;min-height:170px;padding:22px;display:flex;flex-direction:column;gap:12px}.library-grid svg{width:30px;height:30px;color:var(--mint)}.library-grid strong{font:400 1.4rem Georgia,serif}.library-grid span{color:#dfc4d2;font-size:.9rem}.report-preview{border:1px solid #a6728c;border-radius:28px;background:#4b0d2c;padding:28px}.report-preview>span{color:var(--mint);text-transform:uppercase;letter-spacing:.14em;font-size:.8rem}.report-preview strong{display:block;font:400 5rem Georgia,serif;margin:12px 0 0}.report-preview p{margin:0}.report-bars{display:flex;align-items:end;gap:9px;height:130px;margin-top:20px}.report-bars i{flex:1;background:linear-gradient(#ff8abf,var(--accent));border-radius:6px 6px 0 0;height:var(--h)}.report-bars i:nth-child(1){--h:30%}.report-bars i:nth-child(2){--h:55%}.report-bars i:nth-child(3){--h:44%}.report-bars i:nth-child(4){--h:75%}.report-bars i:nth-child(5){--h:63%}.report-bars i:nth-child(6){--h:95%}.report-bars i:nth-child(7){--h:78%}.theme-options{border:1px solid #9b617e;border-radius:24px;padding:20px;display:grid;gap:12px}.theme-options legend{font:400 1.55rem Georgia,serif;padding:0 10px}.theme-options label{display:flex;align-items:center;gap:14px;min-height:76px;border:1px solid #9c5e7d;background:#490b2a;border-radius:18px;padding:12px;cursor:pointer}.theme-options input{accent-color:var(--accent);width:20px;height:20px}.theme-options label:has(input:checked){border-color:var(--accent-soft);box-shadow:0 0 0 1px var(--accent-soft)}.swatch{width:37px;height:37px;border-radius:50%;border:2px solid white}.swatch-pink{background:#ff007f}.swatch-raspberry{background:#e30b5d}.theme-options label span:last-child{display:grid;gap:4px}.theme-options small{color:#ddc8d2}.settings-note{margin:22px 0;color:#e5ccd9;line-height:1.5}.toast{position:fixed;z-index:20;left:50%;bottom:105px;transform:translate(-50%,20px);max-width:min(90vw,500px);border-radius:18px;background:#fff2df;color:#3b0721;padding:13px 20px;box-shadow:0 12px 25px #1b000eaa;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;text-align:center}.toast.is-visible{opacity:1;transform:translate(-50%,0)}\r\n@media(max-width:700px){.site-shell{padding-inline:16px;padding-bottom:118px}.brand-header{padding:54px 12px 22px}.ornament{width:160px;height:165px;opacity:.8}.brand-header h1{font-size:clamp(3.25rem,13vw,4.8rem);margin-top:18px}.brand-subtitle{font-size:.71rem;letter-spacing:.15em;line-height:1.6}.settings-link{top:9px;right:0;width:35px;height:35px}.metrics{grid-template-columns:repeat(2,1fr);gap:11px}.metric{min-height:132px;border-radius:25px}.metric svg{width:29px;height:29px;margin-bottom:0}.metric strong{font-size:1.85rem}.metric .metric-label{font-size:1.1rem}.metric span{font-size:.89rem}.quick-actions{gap:10px;margin:22px 0 25px}.action{min-height:72px;border-radius:29px;font-size:1rem;gap:8px;padding:7px}.action svg{width:29px;height:29px}.section-heading h2{font-size:1.9rem}.section-heading button{font-size:.9rem}.recent-card{min-height:105px;border-radius:24px;padding:10px 32px 10px 10px;gap:12px}.recent-card img{width:55px;height:82px}.recent-copy{gap:5px}.recent-copy strong{font-size:1.38rem}.recent-type{font-size:.66rem;letter-spacing:.08em}.recent-date{font-size:.81rem}.status{font-size:.68rem;padding:5px 7px;align-self:flex-start}.card-chevron{right:9px;top:37px;font-size:1.7rem}.bottom-nav{border-radius:26px 26px 0 0}.nav-item{font-size:.7rem;border-radius:18px}.nav-item svg{width:24px;height:24px}.subpage{margin:30px 0}.subpage h2{font-size:2.5rem}.library-grid{grid-template-columns:1fr}.library-grid>div{min-height:90px;flex-direction:row;align-items:center;flex-wrap:wrap}.library-grid span{width:100%;padding-left:42px;margin-top:-18px}}@media(max-width:370px){.brand-header h1{font-size:3.1rem}.action{font-size:.86rem}.action svg{width:23px;height:23px}.recent-type{font-size:.61rem}.status{max-width:76px;white-space:normal;text-align:center}.nav-item{font-size:.65rem}}@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}\r\n","base64":false},"/pink-theme.css":{"type":"text/css; charset=utf-8","content":"/* Both themes use pink surfaces and rose botanical artwork. */\r\n:root { background: #280920; }\r\nbody {\r\n  --cream: #fff1df;\r\n  --mint: #ffb8d3;\r\n  --gold: #dfbd85;\r\n  --line: #c86592;\r\n  background:\r\n    radial-gradient(circle at 50% -12%, #a21961 0, #6a174e 25%, transparent 54%),\r\n    radial-gradient(circle at 100% 72%, #6c1648 0, transparent 44%),\r\n    #280920;\r\n}\r\n.site-shell:before { opacity: .18; background: repeating-radial-gradient(circle at 12% 20%, transparent 0 24px, #ffc1dc17 25px 26px); }\r\n.ornament { opacity: .94; }\r\n.eyebrow { color: #ffd0e3; }\r\n.settings-link { background: #691348; border-color: #d577a2; }\r\n.demo-banner { color: #ffe2eb; border-color: #bd5f88; background: #5b133f; }\r\n.metric {\r\n  background: linear-gradient(145deg, #8c1d59, #59113f 72%);\r\n  border-color: #cc6b94;\r\n  box-shadow: 0 12px 22px #21071970, inset 0 0 23px #dc5b9430;\r\n}\r\n.metric svg { color: #ffe4df; }\r\n.metric:hover { border-color: var(--accent-soft); }\r\n.action-primary { background: linear-gradient(135deg, #ffffff24, transparent 65%), var(--accent); }\r\n.action-light { color: #4b1434; }\r\n.section-heading button { color: #ffbdd7; }\r\n.recent-card {\r\n  background: linear-gradient(117deg, #651645, #431037 64%, #5b1743);\r\n  border-color: #bd6893;\r\n  box-shadow: inset 0 0 28px #e4519130, 0 6px 15px #21071955;\r\n}\r\n.recent-card:after { opacity: .32; }\r\n.recent-date { color: #f8dfe9; }\r\n.status { background: #ffc6dd; color: #501039; }\r\n.status-waiting { background: #f8e8cf; color: #501039; }\r\n.bottom-nav {\r\n  background: linear-gradient(135deg, #681747f5, #330b2cf9);\r\n  border-color: #d5b07e;\r\n  box-shadow: 0 -10px 28px #210719aa;\r\n}\r\n.nav-item { color: #ffe4eb; }\r\n.nav-item.is-active { background: var(--accent); box-shadow: inset 0 0 0 1px #ffd2e6; }\r\n.nav-item.is-active svg { color: white; }\r\n.subpage > p:not(.eyebrow) { color: #f3dce7; }\r\n.toolbar input { background: #5d1642; border-color: #bb7396; }\r\n.toolbar input::placeholder { color: #efd0df; }\r\n.filter { border-color: #bb7396; color: #ffe3ec; }\r\n.filter.active { background: var(--accent); color: white; border-color: var(--accent); }\r\n.catalog-card, .library-grid > div, .theme-options label, .report-preview { background: #5a153f; border-color: #b85f8b; }\r\n.catalog-card p, .library-grid span { color: #f4dce7; }\r\n.catalog-card span:not(.avatar) { color: #ffb9d4; }\r\n.avatar { background: #ffbad2; color: #4b1434; }\r\n.theme-options { border-color: #bd6e93; }\r\n.theme-options small, .settings-note { color: #f6dce7; }\r\n.toast { box-shadow: 0 12px 25px #210719aa; }\r\nbody[data-accent=raspberry] {\r\n  --accent: #e30b5d;\r\n  --accent-soft: #ff96b9;\r\n}\r\n","base64":false},"/desktop.css":{"type":"text/css; charset=utf-8","content":":root{--bg:#ff007f;--surface:#751044;--surface-deep:#430b32;--surface-light:#9d1b5c;--pale:#ffd6e7;--accent:#ff007f;--accent-text:#fff;--gold:#e8c98d;--cream:#fff3e5;background:var(--bg)}\r\n:root[data-theme=raspberry]{--bg:#e30b5d;--surface:#6e1439;--surface-deep:#400d2c;--surface-light:#922a54;--pale:#ffd8e4;--accent:#e30b5d;--gold:#ebca98}\r\nbody{background:var(--bg)}.site-shell{background:radial-gradient(circle at 50% -20%,#ffffff33,transparent 45%),var(--bg)}.site-shell:before{background:repeating-radial-gradient(circle at 12% 20%,transparent 0 25px,#fff2e416 26px 27px)}.metric{background:linear-gradient(145deg,var(--surface-light),var(--surface));border-color:var(--gold)}.recent-card,.catalog-card,.client-tile,.reading-tile,.history-item,.note-item,.file-row,.report-grid>div,.settings-grid>section{background:linear-gradient(120deg,var(--surface),var(--surface-deep));border:1px solid var(--gold);color:var(--cream);box-shadow:0 8px 20px #34082355}.bottom-nav{background:var(--surface-deep)}.nav-item.is-active{background:var(--accent)}.action-primary,.small-accent,.wide-action,.submit-button{background:var(--accent);color:var(--accent-text);border:1px solid #ffe2ee}.action-light{background:var(--cream);color:var(--surface-deep)}.settings-link{display:flex;gap:8px;align-items:center;justify-content:center;width:auto;height:auto;min-height:39px;border-radius:999px;padding:6px 13px;background:var(--surface);border:1px solid var(--gold);font-size:.85rem;font-weight:700}.settings-link svg{width:19px;height:19px}.settings-link span{white-space:nowrap}.brand-header h1{color:var(--cream)}.eyebrow,.brand-subtitle,.section-heading button{color:var(--cream)}.status{background:var(--pale);color:var(--surface-deep)}.quick-actions .action-primary{background:var(--accent)}.quick-actions .action-light{background:var(--cream)}.theme-options{margin-bottom:25px}.theme-options label{background:var(--surface);border-color:var(--gold)}.theme-options label:has(input:checked){border-color:white;box-shadow:0 0 0 2px white}.theme-options input{accent-color:var(--accent)}.subpage{max-width:none}.subpage>p:not(.eyebrow){color:var(--cream)}.toolbar{max-width:620px}.toolbar input,.toolbar select,.settings-grid input,.settings-grid select{background:var(--surface-deep);color:white;border:1px solid var(--gold);border-radius:13px;padding:12px}.toolbar input::placeholder{color:#ffe1ee}.toolbar select{min-width:120px}.page-title{display:flex;align-items:center;justify-content:space-between;gap:15px}.page-title h2{margin:12px 0}.page-title>div{display:flex;gap:8px}.small-accent{font-size:.9rem;min-height:43px;border-radius:13px;padding:8px 14px;font-weight:700}.small-accent.secondary{background:var(--surface)}.dashboard-grid{display:block}.dashboard-left{min-width:0}.dashboard-right{min-width:0}.dashboard-left>.wide-action{margin:0 0 18px;border-radius:17px;padding:13px;font-size:1rem;font-weight:700}.recent-list .empty-state{min-height:260px}.empty-state{display:flex;align-items:center;justify-content:center;gap:10px;flex-direction:column;min-height:160px;text-align:center;padding:24px;background:var(--surface);border:1px dashed var(--gold);border-radius:22px;color:var(--cream)}.empty-state img{width:57px;height:86px}.empty-state p{margin:0}.empty-state button{border:1px solid var(--gold);border-radius:12px;background:var(--cream);color:var(--surface-deep);padding:8px 13px}.catalog-grid,.client-grid,.report-grid,.settings-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}.reading-tile{min-width:0;border-radius:23px;padding:16px;display:flex;gap:17px}.reading-tile>img{width:88px;height:132px;object-fit:cover;border:1px solid var(--gold);border-radius:6px;flex:none}.reading-tile>div{min-width:0}.reading-tile h3{font:400 1.5rem Georgia,serif;margin:10px 0}.reading-tile p{line-height:1.45;margin:0 0 10px;max-height:65px;overflow:hidden}.reading-tile strong,.reading-tile small{display:block;margin-top:6px}.item-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:13px}.item-actions button,.category-row button,.file-row button,.text-button{border:1px solid #ffffff88;border-radius:9px;background:var(--surface-deep);color:white;padding:6px 9px}.client-tile{display:flex;flex-direction:column;align-items:flex-start;gap:9px;text-align:left;border-radius:20px;padding:19px;min-height:137px}.client-tile>span{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--pale);color:var(--surface-deep);font-weight:700}.client-tile strong{font:400 1.45rem Georgia,serif}.client-tile small{color:var(--pale)}.client-profile{display:flex;justify-content:space-between;gap:15px;padding:25px;background:var(--surface);border:1px solid var(--gold);border-radius:23px}.client-profile h3{font:400 2.3rem Georgia,serif;margin:0 0 10px}.client-profile p{margin:7px 0;white-space:pre-wrap}.client-profile button,.profile-actions button{height:max-content;border:1px solid var(--gold);background:var(--surface-deep);color:white;padding:10px 13px;border-radius:12px}.profile-actions{display:flex;gap:10px;flex-wrap:wrap;margin:16px 0 25px}.client-profile~h3,#client-detail>h3{font:400 1.75rem Georgia,serif;margin:28px 0 13px}.history-item,.note-item{padding:20px;border-radius:20px;margin-bottom:12px}.history-item>div{display:flex;justify-content:space-between;gap:15px}.history-item strong,.note-item strong{font:400 1.4rem Georgia,serif}.history-item p,.note-item p{line-height:1.5;white-space:pre-wrap}.history-item>button,.note-item>button{border:0;background:transparent;color:var(--pale);text-decoration:underline}.note-item{display:grid;gap:7px}.note-item small{color:var(--pale)}.file-row{display:flex;align-items:center;gap:12px;border-radius:17px;padding:13px;margin:9px 0}.file-row>div{flex:1;min-width:0;display:grid;gap:5px}.file-row strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.file-row small{color:var(--pale)}.report-grid>div{border-radius:22px;min-height:160px;padding:22px;display:grid;align-content:center;gap:7px}.report-grid strong{font:400 2.8rem Georgia,serif}.settings-grid>section{border-radius:20px;padding:20px}.settings-grid h3{font:400 1.6rem Georgia,serif}.settings-grid label{display:grid;gap:6px;margin:12px 0}.settings-grid input,.settings-grid select{width:100%}.category-row{display:flex;align-items:center;gap:8px;border-top:1px solid #ffffff55;padding:10px 0}.category-row span{flex:1}.category-row button{font-size:.8rem}.settings-note{color:var(--cream)}dialog{border:1px solid var(--gold);border-radius:25px;box-shadow:0 25px 80px #21061bb0;background:var(--surface-deep);color:white;padding:23px;width:min(620px,calc(100vw - 25px));max-height:90svh;overflow:auto}dialog::backdrop{background:#1c0616bd}.dialog-top{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-bottom:19px}.dialog-top h2{font:400 2rem Georgia,serif;margin:0}.dialog-top button{border:0;background:transparent;color:white;font-size:2rem}.dialog-top button:hover{color:var(--pale)}#editor-form{display:grid;gap:13px}#editor-form label{display:grid;gap:7px}#editor-form label small{color:var(--pale)}#editor-form input:not([type=checkbox]),#editor-form textarea,#editor-form select{width:100%;min-height:43px;padding:9px 11px;border:1px solid var(--gold);border-radius:11px;background:var(--cream);color:var(--surface-deep)}#editor-form textarea{resize:vertical}#editor-form .form-two{display:grid;grid-template-columns:1fr 1fr;gap:12px}#editor-form .check{display:flex;align-items:center;gap:9px}#editor-form .check input{width:20px;height:20px;accent-color:var(--accent)}.submit-button{border-radius:12px;padding:12px;font-weight:700;margin-top:10px}.preview-dialog{width:min(900px,calc(100vw - 20px))}.preview-dialog img,.preview-dialog video{max-width:100%;max-height:70svh;display:block;margin:auto}.preview-dialog audio{width:100%}.preview-dialog iframe{width:100%;height:70svh;border:0;background:white}\r\n@media(min-width:900px){.site-shell{display:grid;grid-template-columns:255px minmax(0,1fr);grid-template-rows:auto 1fr;max-width:1500px;min-height:100svh;padding:24px 30px 40px;column-gap:30px;overflow:visible}.ornament-left{left:0;top:0;width:190px}.ornament-right{right:15px;width:200px}.brand-header{grid-column:1;grid-row:1;position:relative;min-width:0;text-align:left;padding:70px 14px 25px;border:1px solid var(--gold);border-bottom:0;border-radius:26px 26px 0 0;background:var(--surface-deep)}.brand-header h1{font-size:2.7rem;white-space:normal;line-height:1.02}.brand-header .eyebrow{font-size:.68rem;letter-spacing:.1em}.brand-divider{margin:9px 0;width:175px}.brand-subtitle{font-size:.64rem;letter-spacing:.1em;line-height:1.7}.settings-link{position:static;margin-top:22px}.site-shell main{grid-column:2;grid-row:1 / span 2;min-width:0;padding:20px 0}.bottom-nav{position:sticky;top:0;align-self:start;grid-column:1;grid-row:2;transform:none;left:auto;bottom:auto;width:auto;height:calc(100svh - 236px);min-height:410px;display:flex;flex-direction:column;justify-content:flex-start;gap:5px;padding:20px 11px;border:1px solid var(--gold);border-top:0;border-radius:0 0 26px 26px;box-shadow:0 15px 25px #24051b55}.nav-item{max-width:none;flex:none;display:flex;align-items:center;justify-content:flex-start;gap:14px;width:100%;min-height:49px;padding:8px 13px;border-radius:13px;font-size:.98rem}.nav-item svg{width:22px;height:22px}.nav-settings{display:flex}.dashboard-grid{display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);gap:25px}.metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.metric{min-height:137px;border-radius:25px}.quick-actions{margin-top:17px}.action{min-height:72px;border-radius:22px;font-size:1rem;gap:9px}.action svg{width:26px;height:26px}.recent-list{display:grid;gap:11px}.recent-card{min-height:112px;border-radius:23px;padding:10px 45px 10px 11px;gap:12px}.recent-card img{width:57px;height:85px}.recent-copy strong{font-size:1.55rem}.recent-type{font-size:.74rem}.recent-date{font-size:.85rem}.status{font-size:.75rem;padding:6px 9px}.section-heading h2{font-size:2rem}.subpage{margin:0}.subpage h2{font-size:3.2rem}.site-shell main{padding-top:25px}}\r\n@media(min-width:1200px){.site-shell{grid-template-columns:285px minmax(0,1fr);column-gap:40px}.brand-header h1{font-size:3.15rem}.metric{min-height:153px}.action{min-height:82px}.recent-card{min-height:124px}.recent-card img{width:67px;height:100px}}\r\n@media(max-width:899px){.nav-settings{display:none}.dashboard-right{margin-top:22px}.site-shell{padding-bottom:118px}.settings-link{right:0;top:8px}.brand-header{padding-top:58px}.catalog-grid,.client-grid,.report-grid,.settings-grid{grid-template-columns:1fr}.reading-tile{margin:10px 0}.page-title{align-items:flex-start}.page-title>div{flex-wrap:wrap}.recent-list{display:grid}.client-profile{display:block}.client-profile button{margin-top:10px}}\r\n@media(max-width:390px){.brand-header h1{font-size:3.1rem}.settings-link{font-size:.73rem;padding:5px 9px}.page-title{display:block}.page-title>button,.page-title>div{margin:10px 0}.form-two{grid-template-columns:1fr!important}.recent-card .status{max-width:84px;white-space:normal;text-align:center}}\r\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}\r\n","base64":false},"/app.js":{"type":"text/javascript; charset=utf-8","content":"const empty={readings:[],clients:[],sessions:[],notes:[],files:[],categories:[],settings:{}};\r\nlet data=empty, page=\"home\", clientId=null, editing=null, toastTimer;\r\nconst $=(selector)=>document.querySelector(selector);\r\nconst html=(value)=>String(value??\"\").replace(/[&<>\"']/g,(c)=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"})[c]);\r\nconst money=(cents)=>new Intl.NumberFormat(\"pt-PT\",{style:\"currency\",currency:\"EUR\"}).format((Number(cents)||0)/100);\r\nconst displayDate=(value)=>value?new Date(value).toLocaleDateString(\"pt-PT\",{day:\"2-digit\",month:\"short\",year:\"numeric\"}):\"\";\r\nconst byId=(items,id)=>items.find(x=>x.id===id);\r\nfunction notice(value){const toast=$(\".toast\");toast.textContent=value;toast.classList.add(\"is-visible\");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove(\"is-visible\"),4500)}\r\nasync function request(path,options={}){const response=await fetch(path,{cache:\"no-store\",...options});let result;try{result=await response.json()}catch{throw Error(\"Resposta inesperada do servidor.\")}if(!response.ok)throw Error(result.error||\"Não foi possível concluir a operação.\");return result}\r\nasync function refresh(){data=await request(\"/api/snapshot\");applyTheme(data.settings.theme||\"pink\");render()}\r\nasync function act(action,input){const result=await request(\"/api/action\",{method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify({action,input})});await refresh();notice(\"Guardado com sucesso.\");return result.result}\r\nasync function remove(type,id,label){if(!confirm(`Apagar ${label}? Esta ação não pode ser desfeita.`))return;try{await request(\"/api/delete\",{method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify({type,id})});if(type===\"clients\")clientId=null;await refresh();notice(\"Registo apagado.\")}catch(e){notice(e.message)}}\r\nfunction applyTheme(theme){const name=theme===\"raspberry\"?\"raspberry\":\"pink\";document.documentElement.dataset.theme=name;document.body.dataset.accent=name;document.querySelector(`input[name=\"accent\"][value=\"${name}\"]`).checked=true;document.querySelector('meta[name=\"theme-color\"]').content=name===\"pink\"?\"#FF007F\":\"#E30B5D\"}\r\nfunction show(name){page=name;document.querySelectorAll(\".page\").forEach(el=>{el.hidden=el.id!==`page-${name}`;el.classList.toggle(\"is-active\",!el.hidden)});document.querySelectorAll(\".nav-item\").forEach(el=>{const active=el.dataset.page===name;el.classList.toggle(\"is-active\",active);active?el.setAttribute(\"aria-current\",\"page\"):el.removeAttribute(\"aria-current\")});window.scrollTo(0,0);if(name===\"clients\"&&!clientId)renderClients()}\r\nfunction render(){\r\n  $(\"#metric-readings\").textContent=data.readings.length;$(\"#metric-clients\").textContent=data.clients.length;$(\"#metric-files\").textContent=data.files.length;\r\n  const revenue=data.sessions.reduce((n,x)=>n+(x.courtesy?0:Number(x.priceCents)||0),0);\r\n  $(\"#metric-revenue\").textContent=money(revenue);\r\n  const recent=$(\"#home-sessions\");recent.innerHTML=data.sessions.length?data.sessions.slice(0,5).map(s=>`<button class=\"recent-card\" data-client=\"${html(s.clientId)}\"><img src=\"/assets/card-back.svg\" width=\"80\" height=\"120\" alt=\"\"><span class=\"recent-copy\"><strong>${html(byId(data.clients,s.clientId)?.name||\"Cliente\")}</strong><span class=\"recent-type\">${html(s.readingName)}</span><span class=\"recent-date\">${displayDate(s.createdAt)}</span></span><span class=\"status\">${s.courtesy?\"Cortesia\":money(s.priceCents)}</span></button>`).join(\"\"):`<div class=\"empty-state\"><img src=\"/assets/card-back.svg\" alt=\"\"><strong>O histórico começa aqui</strong><p>Registe a primeira tiragem de um cliente.</p><button data-form=\"session\">Adicionar tiragem</button></div>`;\r\n  renderReadings();renderClients();renderFiles();renderReports();renderSettings();\r\n}\r\nfunction renderReadings(){const search=$(\"#search-readings\").value.toLocaleLowerCase(),status=$(\"#filter-readings\").value;const list=data.readings.filter(r=>(status===\"all\"||r.status===status)&&`${r.name} ${r.description} ${byId(data.categories,r.categoryId)?.name||\"\"} ${(r.questions||[]).join(\" \")} ${(r.indications||[]).join(\" \")}`.toLocaleLowerCase().includes(search));\r\n  $(\"#readings-list\").innerHTML=list.length?list.map(r=>`<article class=\"reading-tile\"><img src=\"${r.imageFileId?`/api/file/${html(r.imageFileId)}`:\"/assets/card-back.svg\"}\" alt=\"Carta da tiragem\"><div><span class=\"status\">${r.status===\"active\"?\"Ativa\":r.status===\"paused\"?\"Pausada\":\"Arquivada\"}</span><h3>${html(r.name)}</h3><p>${html(r.description||\"Sem descrição.\")}</p><strong>${money(r.priceCents)}${r.priceBrlCents!=null?\" / \"+new Intl.NumberFormat(\"pt-BR\",{style:\"currency\",currency:\"BRL\"}).format(r.priceBrlCents/100):\"\"}</strong>${(r.questions||[]).length||r.questionGuidance||(r.indications||[]).length?`<details><summary>Perguntas e indicações</summary>${r.questionGuidance?`<p>${html(r.questionGuidance)}</p>`:\"\"}${(r.questions||[]).length?`<strong>O que a tiragem responde</strong><ul>${r.questions.map(q=>`<li>${html(q)}</li>`).join(\"\")}</ul>`:\"\"}${(r.indications||[]).length?`<strong>Serve pra você se:</strong><ul>${r.indications.map(q=>`<li>${html(q)}</li>`).join(\"\")}</ul>`:\"\"}</details>`:\"\"}<small>${html(byId(data.categories,r.categoryId)?.name||\"Sem categoria\")} · ${html(r.deliveryType)}</small><div class=\"item-actions\"><button data-art=\"${html(r.id)}\">Guardar arte</button><button data-edit-reading=\"${html(r.id)}\">Editar</button><button data-delete=\"readings:${html(r.id)}\">Apagar</button></div></div></article>`).join(\"\"):`<div class=\"empty-state\">Nenhuma tiragem encontrada.</div>`}\r\nfunction renderClients(){const detail=$(\"#client-detail\"),index=$(\"#clients-index\"),client=byId(data.clients,clientId);index.hidden=Boolean(client);detail.hidden=!client;if(!client){const query=$(\"#search-clients\").value.toLocaleLowerCase();const rows=data.clients.filter(c=>`${c.name} ${c.contact}`.toLocaleLowerCase().includes(query));$(\"#clients-list\").innerHTML=rows.length?rows.map(c=>`<button class=\"client-tile\" data-client=\"${html(c.id)}\"><span>${html(c.name.slice(0,1).toUpperCase())}</span><strong>${html(c.name)}</strong><small>${data.sessions.filter(s=>s.clientId===c.id).length} tiragens</small></button>`).join(\"\"):`<div class=\"empty-state\">Nenhum cliente encontrado.</div>`;return}\r\n  const sessions=data.sessions.filter(s=>s.clientId===client.id),notes=data.notes.filter(n=>n.clientId===client.id),files=data.files.filter(f=>f.clientId===client.id);\r\n  detail.innerHTML=`<button class=\"text-button\" data-back>Todos os clientes</button><div class=\"client-profile\"><div><h3>${html(client.name)}</h3><p>${html(client.contact)}</p><p>${html(client.summary)}</p></div><button data-edit-client=\"${html(client.id)}\">Editar ficha</button></div><div class=\"profile-actions\"><button data-form=\"session\">Adicionar tiragem</button><button data-form=\"note\">Nova nota</button><button data-form=\"file\">Anexar arquivo</button></div><h3>Histórico de tiragens</h3>${sessions.length?sessions.map(s=>`<article class=\"history-item\"><div><strong>${html(s.readingName)}</strong><span>${displayDate(s.createdAt)} · ${s.courtesy?\"Cortesia\":money(s.priceCents)}</span></div>${(s.questions||[]).map(q=>`<p><b>${html(q.question)}</b> · ${html((q.cards||[]).join(\", \"))}</p>`).join(\"\")}${s.taiInterpretation?`<p><b>Leitura da Tai:</b> ${html(s.taiInterpretation)}</p>`:\"\"}${s.aiInterpretation?`<p><b>Interpretação da IA:</b> ${html(s.aiInterpretation)}</p>`:\"\"}${s.notes?`<p>${html(s.notes)}</p>`:\"\"}<button data-delete=\"sessions:${html(s.id)}\">Apagar registo</button></article>`).join(\"\"):`<div class=\"empty-state\">Ainda não há tiragens.</div>`}<h3>Notas privadas</h3>${notes.map(n=>`<article class=\"note-item\"><small>${html(n.kind)} · ${displayDate(n.createdAt)} · ${html(n.source)}</small><strong>${html(n.title)}</strong><p>${html(n.body)}</p><button data-delete=\"notes:${html(n.id)}\">Apagar</button></article>`).join(\"\")||`<div class=\"empty-state\">Sem notas.</div>`}<h3>Arquivos</h3>${files.map(fileRow).join(\"\")||`<div class=\"empty-state\">Sem arquivos associados.</div>`}`;\r\n}\r\nfunction fileRow(f){return `<div class=\"file-row\"><span>▣</span><div><strong>${html(f.name)}</strong><small>${html(f.category)} · ${displayDate(f.createdAt)}</small></div><button data-preview=\"${html(f.id)}\">Abrir</button><button data-delete=\"files:${html(f.id)}\">Apagar</button></div>`}\r\nfunction renderFiles(){const query=$(\"#search-files\").value.toLocaleLowerCase();const rows=data.files.filter(f=>`${f.name} ${f.category}`.toLocaleLowerCase().includes(query));$(\"#files-list\").innerHTML=rows.map(fileRow).join(\"\")||`<div class=\"empty-state\">A biblioteca ainda está vazia.</div>`}\r\nfunction renderReports(){const paid=data.sessions.filter(s=>!s.courtesy),total=paid.reduce((n,s)=>n+Number(s.priceCents||0),0);$(\"#reports-content\").innerHTML=`<div><span>Recebido</span><strong>${money(total)}</strong><small>${paid.length} tiragens pagas</small></div><div><span>Tiragens realizadas</span><strong>${data.sessions.length}</strong><small>${data.sessions.length-paid.length} cortesias</small></div><div><span>Clientes</span><strong>${data.clients.length}</strong></div><div><span>Catálogo</span><strong>${data.readings.length}</strong><small>${data.readings.filter(r=>r.status===\"active\").length} ativas</small></div>`}\r\nfunction renderSettings(){const s=data.settings;$(\"#setting-duration\").value=s.durationMinutes||\"\";$(\"#setting-days\").value=s.deliveryDays||\"\";$(\"#setting-delivery\").value=s.deliveryType||\"texto\";$(\"#categories-list\").innerHTML=data.categories.map(c=>`<div class=\"category-row\"><span>${html(c.name)}</span><button data-edit-category=\"${html(c.id)}\">Editar</button><button data-delete=\"categories:${html(c.id)}\">Apagar</button></div>`).join(\"\")}\r\n\r\nconst formTemplates={\r\n  reading:(r)=>`<label>Nome<input name=\"name\" required value=\"${html(r.name||\"\")}\"></label><label>Descrição<textarea name=\"description\" rows=\"4\">${html(r.description||\"\")}</textarea></label><label>Preço (R$)<input name=\"priceBrl\" type=\"number\" min=\"0\" step=\"0.01\" value=\"${html(r.priceBrlCents!=null?r.priceBrlCents/100:\"\")}\"></label><label>Perguntas (uma por linha)<textarea name=\"questions\" rows=\"5\">${html((r.questions||[]).join(\"\\n\"))}</textarea></label><label>Serve pra você se (uma indicação por linha)<textarea name=\"indications\" rows=\"4\">${html((r.indications||[]).join(\"\\n\"))}</textarea></label><label>Orientação para perguntas livres<textarea name=\"questionGuidance\" rows=\"2\">${html(r.questionGuidance||\"\")}</textarea></label><div class=\"form-two\"><label>Preço (€)<input name=\"price\" type=\"number\" min=\"0\" step=\"0.01\" required value=\"${html(r.priceCents!=null?r.priceCents/100:\"\")}\"></label><label>Estado<select name=\"status\"><option value=\"active\">Ativa</option><option value=\"paused\">Pausada</option><option value=\"archived\">Arquivada</option></select></label></div><div class=\"form-two\"><label>Duração (minutos)<input name=\"durationMinutes\" type=\"number\" min=\"0\" value=\"${html(r.durationMinutes??data.settings.durationMinutes??\"\")}\"></label><label>Prazo (dias)<input name=\"deliveryDays\" type=\"number\" min=\"0\" value=\"${html(r.deliveryDays??data.settings.deliveryDays??\"\")}\"></label></div><label>Entrega<select name=\"deliveryType\"><option>texto</option><option>áudio</option><option>vídeo</option><option>chamada</option><option>presencial</option></select></label><label>Categoria<select name=\"categoryId\"><option value=\"\">Sem categoria</option>${data.categories.map(c=>`<option value=\"${html(c.id)}\">${html(c.name)}</option>`).join(\"\")}</select></label><label>Etiquetas, separadas por vírgula<input name=\"tags\" value=\"${html((r.tags||[]).join(\", \"))}\"></label><label>Foto da tiragem<input name=\"image\" type=\"file\" accept=\"image/*\"></label>`,\r\n  client:(r)=>`<label>Nome<input name=\"name\" required value=\"${html(r.name||\"\")}\"></label><label>Contacto<input name=\"contact\" value=\"${html(r.contact||\"\")}\"></label><label>Resumo privado<textarea name=\"summary\" rows=\"4\">${html(r.summary||\"\")}</textarea></label>`,\r\n  session:()=>`<label>Cliente<select name=\"clientId\" required><option value=\"\">Escolha um cliente</option>${data.clients.map(c=>`<option value=\"${html(c.id)}\" ${c.id===clientId?\"selected\":\"\"}>${html(c.name)}</option>`).join(\"\")}</select></label><label>Tiragem<select name=\"readingId\" id=\"reading-choice\"><option value=\"\">Tiragem avulsa</option>${data.readings.map(r=>`<option value=\"${html(r.id)}\">${html(r.name)}</option>`).join(\"\")}</select></label><label>Nome da tiragem<input name=\"readingName\" required></label><div class=\"form-two\"><label>Valor pago (€)<input name=\"price\" type=\"number\" min=\"0\" step=\"0.01\"></label><label class=\"check\"><input name=\"courtesy\" type=\"checkbox\"> Cortesia / teste grátis</label></div><label>Perguntas e cartas <small>Uma linha por pergunta: Pergunta | Carta 1, Carta 2</small><textarea name=\"questions\" rows=\"4\"></textarea></label><label>Leitura da Tai<textarea name=\"taiInterpretation\" rows=\"3\"></textarea></label><label>Interpretação da IA<textarea name=\"aiInterpretation\" rows=\"3\"></textarea></label><label>Observações<textarea name=\"notes\" rows=\"2\"></textarea></label>`,\r\n  note:()=>`<label>Tipo<select name=\"kind\"><option value=\"contexto\">Contexto</option><option value=\"preferencia\">Preferência</option><option value=\"observacao\">Observação</option><option value=\"acompanhamento\">Acompanhamento</option></select></label><label>Título<input name=\"title\" required></label><label>Nota<textarea name=\"body\" required rows=\"5\"></textarea></label>`,\r\n  category:(r)=>`<label>Nome da categoria<input name=\"name\" required value=\"${html(r.name||\"\")}\"></label>`,\r\n  file:()=>`<label>Arquivo<input name=\"file\" type=\"file\" required accept=\"image/*,audio/*,application/pdf,text/plain,video/mp4\"></label><label>Categoria<input name=\"category\" placeholder=\"Ex.: Baralhos\"></label><label>Cliente (opcional)<select name=\"clientId\"><option value=\"\">Biblioteca geral</option>${data.clients.map(c=>`<option value=\"${html(c.id)}\" ${c.id===clientId?\"selected\":\"\"}>${html(c.name)}</option>`).join(\"\")}</select></label>`,\r\n  link:()=>`<label>Nome<input name=\"name\" required></label><label>URL HTTPS<input name=\"url\" type=\"url\" required></label><label>Categoria<input name=\"category\"></label><label>Cliente (opcional)<select name=\"clientId\"><option value=\"\">Biblioteca geral</option>${data.clients.map(c=>`<option value=\"${html(c.id)}\">${html(c.name)}</option>`).join(\"\")}</select></label>`\r\n};\r\nfunction openForm(type,record={}){editing={type,record};$(\"#dialog-title\").textContent=({reading:\"Tiragem\",client:\"Cliente\",session:\"Tiragem do cliente\",note:\"Nota do cliente\",category:\"Categoria\",file:\"Enviar arquivo\",link:\"Guardar link\"})[type];$(\"#editor-form\").innerHTML=formTemplates[type](record)+`<button type=\"submit\" class=\"submit-button\">Guardar</button>`;const f=$(\"#editor-form\");if(type===\"reading\"){f.elements.status.value=record.status||\"active\";f.elements.deliveryType.value=record.deliveryType||data.settings.deliveryType||\"texto\";f.elements.categoryId.value=record.categoryId||\"\"}$(\"#form-dialog\").showModal()}\r\nasync function submitForm(event){event.preventDefault();const {type,record}=editing,form=event.currentTarget,values=Object.fromEntries(new FormData(form).entries());form.querySelector(\"button[type=submit]\").disabled=true;\r\n  try{\r\n    if(type===\"file\"){\r\n      const result=await request(\"/api/upload\",{method:\"POST\",body:new FormData(form)});await refresh();notice(`Arquivo ${result.result.name} guardado.`);\r\n    }else{\r\n      if(type===\"reading\"){\r\n        values.tags=String(values.tags||\"\").split(\",\").map(x=>x.trim()).filter(Boolean);\r\n        const file=form.elements.image.files[0];if(file){const payload=new FormData();payload.set(\"file\",file);payload.set(\"category\",\"Imagens de tiragens\");const result=await request(\"/api/upload\",{method:\"POST\",body:payload});values.imageFileId=result.result.id}else values.imageFileId=record.imageFileId||null;\r\n      }\r\n      if(type===\"session\"){\r\n        values.clientId=values.clientId||clientId;\r\n        values.courtesy=Boolean(form.elements.courtesy.checked);\r\n        values.questions=String(values.questions||\"\").split(\"\\n\").filter(Boolean).map(line=>{const [question,cards=\"\"]=line.split(\"|\");return{question:question.trim(),cards:cards.split(\",\").map(x=>x.trim()).filter(Boolean)}});\r\n      }\r\n      if(type===\"note\")values.clientId=clientId;\r\n      const map={reading:\"save_reading\",client:\"save_client\",session:\"add_session\",note:\"add_client_note\",category:\"save_category\",link:\"add_file_link\"};\r\n      await act(map[type],{...values,id:record.id||undefined});\r\n    }\r\n    $(\"#form-dialog\").close();\r\n  }catch(e){notice(e.message)}finally{form.querySelector(\"button[type=submit]\").disabled=false}\r\n}\r\nfunction previewFile(id){const f=byId(data.files,id);if(!f)return;if(f.externalUrl){window.open(`/api/file/${id}`,\"_blank\",\"noopener\");return}const dialog=document.createElement(\"dialog\");dialog.className=\"preview-dialog\";const url=`/api/file/${encodeURIComponent(id)}`;dialog.innerHTML=`<div class=\"dialog-top\"><h2>${html(f.name)}</h2><button aria-label=\"Fechar\">×</button></div>${f.mimeType.startsWith(\"image/\")?`<img src=\"${url}\" alt=\"${html(f.name)}\">`:f.mimeType.startsWith(\"audio/\")?`<audio src=\"${url}\" controls></audio>`:f.mimeType===\"application/pdf\"||f.mimeType.startsWith(\"text/\")?`<iframe src=\"${url}\" title=\"${html(f.name)}\"></iframe>`:`<video src=\"${url}\" controls></video>`}`;document.body.append(dialog);dialog.querySelector(\"button\").onclick=()=>dialog.close();dialog.onclose=()=>dialog.remove();dialog.showModal()}\r\nfunction wrap(ctx,value,x,y,maxWidth,lineHeight,maxLines){const words=String(value).split(/\\s+/);let line=\"\",count=0;for(const word of words){const next=line?`${line} ${word}`:word;if(ctx.measureText(next).width>maxWidth&&line){ctx.fillText(line,x,y+count*lineHeight);if(++count===maxLines)return;line=word}else line=next}if(line)ctx.fillText(line,x,y+count*lineHeight)}\r\nasync function exportArt(id){const r=byId(data.readings,id);if(!r)return;const canvas=document.createElement(\"canvas\");canvas.width=1080;canvas.height=1350;const ctx=canvas.getContext(\"2d\"),accent=document.documentElement.dataset.theme===\"raspberry\"?\"#E30B5D\":\"#FF007F\";const gradient=ctx.createLinearGradient(0,0,1080,1350);gradient.addColorStop(0,accent);gradient.addColorStop(1,\"#350b2d\");ctx.fillStyle=gradient;ctx.fillRect(0,0,1080,1350);ctx.strokeStyle=\"#E6C98C\";ctx.lineWidth=5;ctx.strokeRect(38,38,1004,1274);ctx.strokeRect(57,57,966,1236);ctx.textAlign=\"center\";ctx.fillStyle=\"#FFF4E4\";ctx.font=\"70px Georgia\";ctx.fillText(\"Tai Marzell\",540,160);ctx.font=\"25px Arial\";ctx.fillText(\"T I R A G E M   D E   T A R O T\",540,215);const image=new Image();image.src=r.imageFileId?`/api/file/${r.imageFileId}`:\"/assets/card-back.svg\";try{await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject});ctx.drawImage(image,390,270,300,450)}catch{}ctx.font=\"bold 64px Georgia\";wrap(ctx,r.name,540,805,880,75,2);ctx.font=\"34px Arial\";wrap(ctx,r.description||\"Uma leitura para olhar com atenção para a sua pergunta.\",540,950,850,48,4);ctx.font=\"bold 55px Georgia\";ctx.fillText(money(r.priceCents),540,1200);canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement(\"a\");a.href=url;a.download=`tiragem-${r.name.toLowerCase().replace(/[^a-z0-9]+/g,\"-\")}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)},\"image/png\")}\r\ndocument.addEventListener(\"click\",async(event)=>{const target=event.target.closest(\"[data-page],[data-form],[data-client],[data-back],[data-edit-reading],[data-edit-client],[data-edit-category],[data-delete],[data-preview],[data-art]\");if(!target)return;if(target.dataset.page)show(target.dataset.page);else if(target.dataset.form)openForm(target.dataset.form);else if(target.dataset.client){clientId=target.dataset.client;show(\"clients\");renderClients()}else if(target.hasAttribute(\"data-back\")){clientId=null;renderClients()}else if(target.dataset.editReading)openForm(\"reading\",byId(data.readings,target.dataset.editReading));else if(target.dataset.editClient)openForm(\"client\",byId(data.clients,target.dataset.editClient));else if(target.dataset.editCategory)openForm(\"category\",byId(data.categories,target.dataset.editCategory));else if(target.dataset.delete){const [type,id]=target.dataset.delete.split(\":\");await remove(type,id,\"este registo\")}else if(target.dataset.preview)previewFile(target.dataset.preview);else if(target.dataset.art)exportArt(target.dataset.art)});\r\n$(\"#editor-form\").addEventListener(\"submit\",submitForm);$(\"#close-dialog\").addEventListener(\"click\",()=>$(\"#form-dialog\").close());\r\n$(\"#editor-form\").addEventListener(\"change\",event=>{if(event.target.id===\"reading-choice\"){const r=byId(data.readings,event.target.value),form=event.currentTarget;form.elements.readingName.value=r?.name||\"\";form.elements.price.value=r?r.priceCents/100:\"\";if(!form.elements.questions.value.trim()||confirm(\"Substituir as perguntas atuais pelas perguntas desta tiragem?\"))form.elements.questions.value=(r?.questions||[]).join(\"\\n\")}if(event.target.name===\"courtesy\")event.currentTarget.elements.price.disabled=event.target.checked});\r\n[\"readings\",\"clients\",\"files\"].forEach(kind=>{const field=$(`#search-${kind}`);field.addEventListener(\"input\",()=>({readings:renderReadings,clients:renderClients,files:renderFiles})[kind]())});$(\"#filter-readings\").addEventListener(\"change\",renderReadings);\r\ndocument.querySelectorAll('input[name=\"accent\"]').forEach(input=>input.addEventListener(\"change\",async()=>{applyTheme(input.value);try{await act(\"save_setting\",{key:\"theme\",value:input.value})}catch(e){notice(e.message)}}));\r\n[[\"setting-duration\",\"durationMinutes\"],[\"setting-days\",\"deliveryDays\"],[\"setting-delivery\",\"deliveryType\"]].forEach(([id,key])=>$(\"#\"+id).addEventListener(\"change\",e=>act(\"save_setting\",{key,value:e.target.value}).catch(x=>notice(x.message))));\r\n$(\"#export-backup\").addEventListener(\"click\",()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:\"application/json\"}),url=URL.createObjectURL(blob),a=document.createElement(\"a\");a.href=url;a.download=\"tai-marzell-backup.json\";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});\r\nrefresh().catch(e=>notice(e.message));if(\"serviceWorker\" in navigator)navigator.serviceWorker.register(\"/sw.js\").catch(()=>{});\r\n","base64":false},"/assets/botanical-corner.svg":{"type":"image/svg+xml","content":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 260\" fill=\"none\">\r\n  <path d=\"M0 228C38 189 35 138 83 112c38-21 54-7 86-41C196 43 232 40 359 8M0 173c44-28 77-27 100-61M5 251c58-24 75-65 91-103\" stroke=\"#C9A76B\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\r\n  <g fill=\"#8D2D62\" stroke=\"#E4B68D\" stroke-width=\"1.2\">\r\n    <path d=\"M62 130C17 128 22 97 28 81c28 3 43 20 34 49Z\"/><path d=\"M76 117c2-39 33-56 58-55-2 29-19 51-58 55Z\"/>\r\n    <path d=\"M126 99C93 82 101 48 118 29c26 19 29 46 8 70Z\"/><path d=\"M168 72c11-35 35-47 62-44-10 27-31 44-62 44Z\"/>\r\n    <path d=\"M37 179C9 172 8 150 12 135c24 1 37 18 25 44Z\"/><path d=\"M96 148c18-29 43-34 62-24-16 25-35 32-62 24Z\"/>\r\n    <path d=\"M68 210c-1-34 20-49 42-50-2 27-16 46-42 50Z\"/>\r\n  </g>\r\n  <g stroke=\"#F5C8AB\" stroke-width=\"1\" opacity=\".75\"><path d=\"M28 81c10 15 22 31 34 49M134 62c-23 12-42 31-58 55M118 29c4 26 5 44 8 70M230 28c-23 11-44 28-62 44M110 160c-22 18-32 35-42 50\"/></g>\r\n  <g transform=\"translate(263 44)\"><path d=\"M0 10C-16-16-29-11-28 7-48 0-47 22-30 27c-18 12-6 31 12 23C-11 70 8 65 12 47c17 13 33 0 22-17 23-8 12-31-7-28C25-16 7-16 0 10Z\" fill=\"#FFF2D7\" stroke=\"#D5BA82\" stroke-width=\"1.8\"/><path d=\"M-15 11 19 35M-18 31 22 15M1 0 4 47\" stroke=\"#C8A971\"/><circle cx=\"3\" cy=\"25\" r=\"6\" fill=\"#D4A64C\"/></g>\r\n</svg>\r\n","base64":false},"/assets/card-back.svg":{"type":"image/svg+xml","content":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 160 240\">\r\n  <rect x=\"1\" y=\"1\" width=\"158\" height=\"238\" rx=\"13\" fill=\"#4F1039\" stroke=\"#D5B77D\" stroke-width=\"2\"/>\r\n  <rect x=\"10\" y=\"10\" width=\"140\" height=\"220\" rx=\"7\" fill=\"none\" stroke=\"#A88D5E\" stroke-width=\"1.5\"/>\r\n  <rect x=\"20\" y=\"20\" width=\"120\" height=\"200\" rx=\"4\" fill=\"none\" stroke=\"#CC6C98\"/>\r\n  <path d=\"M80 44v152M31 120h98M45 85l70 70M45 155l70-70\" stroke=\"#FF9DC5\" opacity=\".5\"/>\r\n  <path d=\"m80 76 9 35 35 9-35 9-9 35-9-35-35-9 35-9Z\" fill=\"#FF007F\"/>\r\n  <circle cx=\"80\" cy=\"120\" r=\"19\" fill=\"#4F1039\" stroke=\"#FFF2D7\" stroke-width=\"2\"/>\r\n  <path d=\"m80 107 3.5 9.5 10 3.5-10 3.5-3.5 9.5-3.5-9.5-10-3.5 10-3.5Z\" fill=\"#FFF2D7\"/>\r\n  <circle cx=\"31\" cy=\"31\" r=\"3\" fill=\"#D5B77D\"/><circle cx=\"129\" cy=\"31\" r=\"3\" fill=\"#D5B77D\"/><circle cx=\"31\" cy=\"209\" r=\"3\" fill=\"#D5B77D\"/><circle cx=\"129\" cy=\"209\" r=\"3\" fill=\"#D5B77D\"/>\r\n</svg>\r\n","base64":false},"/assets/icon-192.png":{"type":"image/png","content":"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","base64":true},"/assets/icon-512.png":{"type":"image/png","content":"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","base64":true},"/manifest.webmanifest":{"type":"application/manifest+json","content":"{\"name\":\"Tai Marzell\",\"short_name\":\"Tai\",\"start_url\":\"/\",\"display\":\"standalone\",\"background_color\":\"#FF007F\",\"theme_color\":\"#FF007F\",\"icons\":[{\"src\":\"/assets/icon-192.png\",\"sizes\":\"192x192\",\"type\":\"image/png\"},{\"src\":\"/assets/icon-512.png\",\"sizes\":\"512x512\",\"type\":\"image/png\"}]}","base64":false},"/sw.js":{"type":"text/javascript; charset=utf-8","content":"self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));","base64":false}};
const prefix = "data/";
const CATALOG_CATEGORIES = [
  {
    "id": "catalogo-1",
    "name": "Amor • Panorama e perguntas rápidas"
  },
  {
    "id": "catalogo-2",
    "name": "Amor • Início e novas conexões"
  },
  {
    "id": "catalogo-3",
    "name": "Amor • Relação atual e intimidade"
  },
  {
    "id": "catalogo-4",
    "name": "Amor • Afastamento e decisões"
  },
  {
    "id": "catalogo-5",
    "name": "Autoconhecimento • Identidade e amor-próprio"
  },
  {
    "id": "catalogo-6",
    "name": "Autoconhecimento • Padrões e escolhas"
  },
  {
    "id": "catalogo-7",
    "name": "Autoconhecimento • Limites e relações saudáveis"
  },
  {
    "id": "catalogo-8",
    "name": "Autoconhecimento • Apego e reconstrução"
  },
  {
    "id": "catalogo-9",
    "name": "Autoconhecimento • Segurança emocional e comunicação"
  }
];
const CATALOG_READINGS = [
  {
    "id": "catalogo-tiragem-01",
    "name": "Panorama Amoroso",
    "categoryId": "catalogo-1",
    "priceCents": 3000,
    "priceBrlCents": 18000,
    "description": "Um panorama geral, sem foco em uma pessoa específica: o que tende a se mover na sua vida amorosa no próximo mês: encontros, decisões importantes, mudanças, reviravoltas.",
    "questions": [
      "Principais movimentos amorosos do mês",
      "Decisões importantes que podem surgir",
      "Possíveis encontros ou reviravoltas",
      "Conselho geral pra aproveitar o período"
    ],
    "indications": [
      "Não tem uma pergunta específica, mas quer se planejar emocionalmente pro mês que vem",
      "Está numa fase de transição amorosa (fim de relação, começo de algo novo, indecisão) e quer um panorama mais amplo",
      "Gosta de acompanhar sua energia mês a mês, como um “check-up” amoroso"
    ]
  },
  {
    "id": "catalogo-tiragem-02",
    "name": "Perguntas Rápidas",
    "categoryId": "catalogo-1",
    "priceCents": 900,
    "priceBrlCents": 5500,
    "description": "Você escolhe até duas perguntas objetivas sobre amor, e recebe a resposta direta, sem enrolação.",
    "questions": [],
    "indications": [
      "Só quer saber algo pontual, tipo “ele(a) vai me chamar essa semana?” ou “essa pessoa pensa em mim?”",
      "Já sabe exatamente o que quer perguntar e não precisa de uma leitura completa sobre a relação",
      "Quer conhecer meu trabalho antes de pedir uma consulta maior"
    ],
    "questionGuidance": "Até duas perguntas objetivas sobre amor, escolhidas pela cliente (não há perguntas fixas)."
  },
  {
    "id": "catalogo-tiragem-03",
    "name": "Novo Amor Está Chegando",
    "categoryId": "catalogo-2",
    "priceCents": 2300,
    "priceBrlCents": 14000,
    "description": "Pra quem está de coração aberto pra uma pessoa nova. Vejo características dessa pessoa, como vocês provavelmente vão se conhecer, e uma estimativa de tempo até isso acontecer.",
    "questions": [
      "Qual a energia e o jeito de ser dessa pessoa (personalidade, não aparência)",
      "Em que contexto vocês podem se conhecer: por acaso, por indicação de alguém, num ambiente que já faz parte da sua rotina (trabalho, academia, grupo de amigos) ou em algo novo que você ainda não frequenta",
      "Que tipo de conexão vocês vão construir",
      "O que essa pessoa vai trazer de diferente pra sua vida",
      "O que você precisa resolver em si antes dela chegar",
      "Conselho pra se preparar pra essa chegada"
    ],
    "indications": [
      "Está solteira(o) e curiosa(o) sobre quem vem por aí",
      "Quer se preparar emocionalmente pra uma nova fase amorosa"
    ]
  },
  {
    "id": "catalogo-tiragem-04",
    "name": "Conhecendo o Crush",
    "categoryId": "catalogo-2",
    "priceCents": 1600,
    "priceBrlCents": 9500,
    "description": "Leitura focada numa conexão que ainda está no início: ficante, crush, alguém que você conheceu recentemente. Eu vejo compatibilidade, intenção da outra pessoa e pra onde essa conexão tende a caminhar.",
    "questions": [
      "Qual é a energia de vocês?",
      "O que você deve saber sobre essa pessoa?",
      "Quais são as reais intenções dele com você?",
      "O que pode fortalecer a relação?",
      "O que pode atrapalhar a relação?",
      "Possível futuro da relação"
    ],
    "indications": [
      "Está ficando com alguém e quer saber se rola algo mais sério",
      "Conheceu uma pessoa há pouco tempo e sente uma conexão, mas não sabe se é mútua",
      "Está em dúvida se essa pessoa é de confiança ou só está enrolando"
    ]
  },
  {
    "id": "catalogo-tiragem-05",
    "name": "Desejo, Intimidade e Conexão",
    "categoryId": "catalogo-3",
    "priceCents": 2500,
    "priceBrlCents": 15000,
    "description": "Consulta voltada pro lado íntimo da relação: o que essa pessoa sente e pensa nos momentos de intimidade com você, se ela pensa em você depois, e coisas que ela sente mas ainda não teve coragem de te dizer.",
    "questions": [
      "O que essa pessoa sente durante a intimidade com você",
      "Se ela pensa em você depois desses momentos",
      "Se existe algo que ela sente mas não teve coragem de dizer",
      "Se é apenas desejo físico ou tem sentimento envolvido",
      "Se vocês terão novos momentos assim no futuro"
    ],
    "indications": [
      "Quer entender melhor a conexão física e emocional que existe entre vocês",
      "Sente que existe uma tensão ou desejo não resolvido entre vocês dois",
      "Quer saber se, pra essa pessoa, é só atração física ou se tem sentimento por trás"
    ]
  },
  {
    "id": "catalogo-tiragem-06",
    "name": "Energia Profunda do Casal",
    "categoryId": "catalogo-3",
    "priceCents": 2800,
    "priceBrlCents": 17000,
    "description": "A consulta mais completa pra quem já está numa relação estabelecida. Vai além do “está bem ou mal”: entra em conexão emocional, comunicação, intenções reais de cada lado, o que está atrapalhando o casal e pra onde a relação está indo.",
    "questions": [
      "Conexão emocional/espiritual entre vocês",
      "Como está a comunicação do casal",
      "Intenções reais de cada lado",
      "O que está atrapalhando o casal",
      "Futuro da relação",
      "Conselho pra fortalecer o vínculo"
    ],
    "indications": [
      "Está numa relação séria (namoro, casamento, união) e quer um olhar mais profundo, não só uma resposta rápida",
      "Sente que existe um padrão de briga ou desentendimento que se repete e quer entender a raiz",
      "Quer saber o que fazer pra fortalecer a relação, não só “se vai dar certo”"
    ]
  },
  {
    "id": "catalogo-tiragem-07",
    "name": "Raio-X da Relação",
    "categoryId": "catalogo-3",
    "priceCents": 1800,
    "priceBrlCents": 11000,
    "description": "Uma leitura completa sobre o estado atual do seu relacionamento: não é um simples sim ou não, é um raio-x da relação inteira: sentimentos dos dois lados, pontos fortes, o que está travando, o que está por trás dos comportamentos e um conselho pra seguir.",
    "questions": [
      "Como está a relação nesse momento",
      "O que o(a) parceiro(a) está sentindo",
      "O que você está sentindo",
      "Pontos fortes da relação",
      "O que está gerando desgaste ou travando",
      "O que está oculto e não foi dito",
      "Conselho prático pra seguir"
    ],
    "indications": [
      "Está numa relação e sente que “tem algo estranho no ar”, mas não sabe nomear o quê",
      "Quer entender se os dois estão na mesma página",
      "A relação mudou recentemente e você quer entender o motivo antes de tomar qualquer atitude"
    ]
  },
  {
    "id": "catalogo-tiragem-08",
    "name": "Vai Deixar Quem Está Com Ele(a)?",
    "categoryId": "catalogo-4",
    "priceCents": 2500,
    "priceBrlCents": 15000,
    "description": "Pra situações de rivalidade ou triângulo amoroso, quando essa pessoa está (ou pode estar) envolvida com outra além de você. Vejo se ela tende a deixar esse outro vínculo, se existe chance de ela voltar pra você, e o motivo real do afastamento.",
    "questions": [
      "Se essa pessoa pretende romper o outro vínculo",
      "Se existe chance real de ela voltar/ficar com você",
      "Por que ela se afastou ou ficou em cima do muro",
      "Conselho sobre como agir nessa situação"
    ],
    "indications": [
      "Está numa situação onde existe uma “terceira pessoa” envolvida (seja um ex, um affair ou outro relacionamento)",
      "Quer entender se essa pessoa vai romper o outro vínculo pra ficar com você",
      "Precisa entender por que a pessoa se afastou ou ficou em cima do muro"
    ]
  },
  {
    "id": "catalogo-tiragem-09",
    "name": "Amor Atual OU Um Novo?",
    "categoryId": "catalogo-4",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Pra quando você está no meio de uma dúvida entre duas possibilidades: reatar com alguém do passado ou abrir espaço pra uma pessoa nova. Mostro qual dessas duas situações tende a se concretizar primeiro na sua vida.",
    "questions": [
      "Se existe chance real de reatar com a pessoa do passado",
      "Se existe uma pessoa nova a caminho",
      "Qual das duas situações se concretiza primeiro",
      "Onde vale mais a pena focar sua energia agora"
    ],
    "indications": [
      "Ainda pensa em uma pessoa do passado, mas também está aberta(o) a conhecer alguém novo",
      "Não sabe se deve “esperar” por alguém ou seguir em frente",
      "Quer entender pra onde sua vida amorosa está realmente caminhando"
    ]
  },
  {
    "id": "catalogo-tiragem-10",
    "name": "Chá de Sumissu?",
    "categoryId": "catalogo-4",
    "priceCents": 1900,
    "priceBrlCents": 11500,
    "description": "Feita especificamente pra quando alguém te deixou sem resposta: sumiu, ficou frio(a), bloqueou ou parou de dar satisfação. Vejo o que essa pessoa está pensando/sentindo agora, e quais serão as próximas atitudes dela em relação a você.",
    "questions": [
      "Por que essa pessoa se afastou/sumiu",
      "O que ela está sentindo/pensando agora em relação a você",
      "Se ela pretende voltar a dar sinal",
      "Quais serão as próximas atitudes dela",
      "Conselho sobre como agir nessa situação"
    ],
    "indications": [
      "Mandou mensagem e não teve resposta (ou a resposta veio seca e sem explicação)",
      "A pessoa te bloqueou ou sumiu sem dar um motivo claro",
      "Quer saber se ela vai voltar a dar sinal ou se o silêncio vai continuar"
    ]
  },
  {
    "id": "catalogo-tiragem-11",
    "name": "Sentimento Verdadeiro?",
    "categoryId": "catalogo-4",
    "priceCents": 2100,
    "priceBrlCents": 13000,
    "description": "Consulta voltada pra depois de um término. Vejo se o sentimento dessa pessoa por você era (e ainda é) verdadeiro, se existe chance real de reconciliação, e o que está acontecendo com ela nesse momento de afastamento.",
    "questions": [
      "Se o sentimento dela(e) era/é verdadeiro",
      "Motivo real do afastamento ou término",
      "Se existe chance real de reconciliação",
      "O que essa pessoa está sentindo/pensando agora",
      "O que fazer nesse momento"
    ],
    "indications": [
      "Terminou recentemente e ainda tem dúvida se o que vocês tinham era real",
      "Quer saber se existe chance de reatar, mesmo com a pessoa distante ou fria agora",
      "Está tentando entender se deve esperar por uma volta ou seguir em frente"
    ]
  },
  {
    "id": "catalogo-tiragem-12",
    "name": "Insistir OU Desistir?",
    "categoryId": "catalogo-4",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Pra quando você está num impasse emocional: não sabe se continua tentando ou se solta de vez. Vejo o que essa pessoa realmente sente, se há chance real da relação evoluir, e te dou um conselho direto sobre o melhor caminho.",
    "questions": [
      "O que essa pessoa sente por você agora",
      "Se existe motivo real pra insistir",
      "O que tende a acontecer se você continuar tentando",
      "O que tende a acontecer se você desistir",
      "Conselho direto sobre o melhor caminho"
    ],
    "indications": [
      "Está numa relação (ou quase-relação) desgastante e não sabe se vale continuar lutando por ela",
      "Já tentou várias vezes se aproximar e sente que está gastando energia à toa",
      "Precisa de clareza pra parar de girar em torno da mesma dúvida"
    ]
  },
  {
    "id": "catalogo-tiragem-13",
    "name": "Amor-Próprio: O Que Preciso Reconhecer em Mim?",
    "categoryId": "catalogo-5",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para voltar a atenção para você. Descubra aspectos da sua personalidade que talvez estejam sendo deixados de lado, reconheça suas qualidades e compreenda o que precisa ser trabalhado para construir uma relação mais saudável consigo mesma.",
    "questions": [
      "Como você realmente se enxerga neste momento?",
      "Quais qualidades e forças pessoais você ainda não reconhece?",
      "O que pode estar prejudicando sua autoestima?",
      "Em quais situações você costuma deixar de priorizar a si mesma?",
      "O que precisa desenvolver para fortalecer sua relação consigo mesma?"
    ],
    "indications": [
      "Está com a autoestima abalada.",
      "Sente que perdeu sua identidade dentro de relacionamentos.",
      "Tem dificuldade em reconhecer suas próprias qualidades.",
      "Costuma depender da aprovação ou atenção de outras pessoas para se sentir valorizada."
    ]
  },
  {
    "id": "catalogo-tiragem-14",
    "name": "A Mulher que Você Está se Tornando",
    "categoryId": "catalogo-5",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura dedicada ao seu desenvolvimento pessoal. Compreenda o momento que está vivendo, reconheça aquilo que precisa transformar e identifique quais aspectos de si mesma merecem mais atenção para construir uma nova fase da sua vida.",
    "questions": [
      "Que fase de transformação pessoal você está vivendo?",
      "Quais características suas precisam ser valorizadas?",
      "O que você precisa deixar para trás para evoluir?",
      "Quais atitudes podem estar impedindo seu crescimento pessoal?",
      "Que direção pode favorecer a mulher que deseja se tornar?"
    ],
    "indications": [
      "Sente que está passando por mudanças internas.",
      "Quer deixar para trás uma versão sua que já não representa quem deseja ser.",
      "Está cansada de repetir comportamentos e escolhas.",
      "Deseja se conhecer melhor e desenvolver sua melhor versão."
    ]
  },
  {
    "id": "catalogo-tiragem-15",
    "name": "Estou Me Perdendo Para Não Perder Alguém?",
    "categoryId": "catalogo-5",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para mulheres que, muitas vezes, acabam colocando a relação acima da própria identidade. Investigue até que ponto você tem cedido, mudado seus comportamentos ou abandonado suas vontades para manter alguém por perto.",
    "questions": [
      "Quanto você tem mudado ou deixado de lado para manter alguém na sua vida?",
      "Quais partes da sua identidade podem estar sendo negligenciadas?",
      "O que você tem tolerado por medo de perder essa pessoa?",
      "Como essa relação pode estar afetando sua autoestima e autonomia?",
      "O que precisa recuperar ou transformar para voltar a priorizar a si mesma?"
    ],
    "indications": [
      "Sente que deixou de ser quem era depois de entrar numa relação.",
      "Mudou sua personalidade ou seus hábitos para agradar alguém.",
      "Tem dificuldade em defender suas vontades.",
      "Percebe que está colocando a felicidade de outra pessoa sempre à frente da sua."
    ]
  },
  {
    "id": "catalogo-tiragem-16",
    "name": "Quem Sou Eu Fora dos Meus Relacionamentos?",
    "categoryId": "catalogo-5",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para mulheres que sentem que a vida amorosa ocupa tanto espaço que acabam esquecendo quem são individualmente.",
    "questions": [
      "Como está sua identidade individual neste momento?",
      "Quais partes de si mesma você tem negligenciado?",
      "O quanto sua felicidade depende da vida amorosa?",
      "Quais interesses, desejos e características precisa resgatar?",
      "Como pode fortalecer sua individualidade?"
    ],
    "indications": [
      "Sente que vive em função de relacionamentos.",
      "Deixou hobbies, amizades ou objetivos pessoais de lado.",
      "Não sabe mais o que deseja para si mesma.",
      "Quer recuperar sua individualidade."
    ]
  },
  {
    "id": "catalogo-tiragem-17",
    "name": "Estou Sendo Fiel a Mim Mesma?",
    "categoryId": "catalogo-5",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para refletir sobre suas escolhas, comportamentos e a maneira como tem conduzido a própria vida.",
    "questions": [
      "Suas escolhas atuais estão alinhadas com aquilo que realmente deseja?",
      "Em quais situações você tem ignorado suas próprias vontades?",
      "O que está fazendo apenas para corresponder às expectativas de outras pessoas?",
      "Quais verdades sobre si mesma precisa reconhecer?",
      "O que precisa mudar para viver de maneira mais coerente com quem você é?"
    ],
    "indications": [
      "Sente que está vivendo para agradar outras pessoas.",
      "Tem dificuldade em reconhecer suas próprias vontades.",
      "Costuma se anular para evitar conflitos.",
      "Sente que precisa mudar de direção, mas não sabe por onde começar."
    ]
  },
  {
    "id": "catalogo-tiragem-18",
    "name": "Padrões que se Repetem",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para olhar além das pessoas que passaram pela sua vida e compreender o que existe em comum entre essas histórias. Identifique comportamentos recorrentes, escolhas emocionais e situações que talvez estejam fazendo você reviver os mesmos ciclos.",
    "questions": [
      "Quais padrões você costuma repetir nas suas relações amorosas?",
      "Que tipo de pessoa você tende a atrair ou escolher?",
      "Quais comportamentos seus podem contribuir para ciclos que se repetem?",
      "O que você ainda não conseguiu reconhecer ou compreender sobre suas escolhas amorosas?",
      "O que precisa mudar para romper esses padrões?"
    ],
    "indications": [
      "Percebe que sempre acaba vivendo histórias amorosas parecidas.",
      "Costuma se envolver com homens que apresentam os mesmos comportamentos.",
      "Sente que muda de relacionamento, mas os problemas continuam sendo os mesmos.",
      "Quer entender por que certas situações se repetem na sua vida amorosa."
    ]
  },
  {
    "id": "catalogo-tiragem-19",
    "name": "O Que Eu Preciso Parar de Confundir com Amor?",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para mulheres que desejam compreender melhor a diferença entre amor, apego, carência, dependência emocional e idealização. Identifique comportamentos que talvez esteja romantizando e perceba se aquilo que você procura nas relações realmente corresponde ao amor que deseja viver.",
    "questions": [
      "O que você costuma interpretar como demonstração de amor, mas pode não ser?",
      "Você confunde intensidade emocional com conexão verdadeira?",
      "Quais comportamentos acaba romantizando nas suas relações?",
      "O que pode estar impedindo você de reconhecer um amor saudável?",
      "O que precisa aprender a diferenciar para construir relações mais equilibradas?"
    ],
    "indications": [
      "Costuma confundir ciúmes com demonstração de amor.",
      "Acredita que sofrer por alguém é sinal de amar muito.",
      "Romantiza atitudes inconsistentes ou relações complicadas.",
      "Tem dificuldade em reconhecer quando está recebendo menos do que merece."
    ]
  },
  {
    "id": "catalogo-tiragem-20",
    "name": "Por Que Me Envolvo com Homens Indisponíveis?",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para investigar por que você pode acabar se envolvendo repetidamente com homens que não estão emocionalmente preparados ou disponíveis para construir uma relação. Compreenda suas escolhas, expectativas e comportamentos diante de pessoas que não conseguem oferecer a reciprocidade que procura.",
    "questions": [
      "Que características você costuma procurar nas pessoas por quem se interessa?",
      "O que pode fazer você se envolver com homens emocionalmente indisponíveis?",
      "Quais necessidades ou expectativas podem influenciar essas escolhas?",
      "O que faz você continuar investindo mesmo quando não existe reciprocidade suficiente?",
      "O que precisa reconhecer para mudar esse padrão de escolha?"
    ],
    "indications": [
      "Costuma gostar de homens que não sabem o que querem.",
      "Sempre acaba envolvida com alguém que não está disponível emocionalmente.",
      "Sente que precisa conquistar a atenção e o interesse de alguém.",
      "Investe muito em relações nas quais recebe pouco em troca."
    ]
  },
  {
    "id": "catalogo-tiragem-21",
    "name": "Estou Preparada Para um Amor Saudável?",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura voltada para compreender seu momento emocional e sua disponibilidade para construir uma nova história. Identifique questões que ainda precisam de atenção, reconheça suas necessidades e compreenda o que pode favorecer relações mais maduras e recíprocas.",
    "questions": [
      "Como você se encontra emocionalmente para viver uma nova relação?",
      "Quais experiências passadas ainda podem influenciar suas escolhas?",
      "Quais comportamentos precisam ser trabalhados antes de construir uma nova relação?",
      "O que você realmente procura e precisa num relacionamento?",
      "O que pode ajudar você a se preparar para viver uma relação mais saudável?"
    ],
    "indications": [
      "Está solteira e deseja voltar a conhecer alguém.",
      "Saiu de um relacionamento e não sabe se está pronta para outro.",
      "Tem medo de repetir os erros do passado.",
      "Deseja construir uma relação diferente das que já viveu."
    ]
  },
  {
    "id": "catalogo-tiragem-22",
    "name": "O Que Me Impede de Ser Feliz no Amor?",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para investigar os obstáculos emocionais e comportamentais que podem estar dificultando a construção de uma vida amorosa satisfatória. Compreenda o que precisa ser reconhecido, trabalhado ou transformado para deixar de viver relações que não correspondem ao que deseja.",
    "questions": [
      "Quais fatores internos podem estar dificultando sua vida amorosa?",
      "Quais expectativas podem estar influenciando negativamente suas escolhas?",
      "Que comportamentos seus merecem mais atenção?",
      "O que você precisa deixar de carregar das experiências anteriores?",
      "Qual mudança de postura pode favorecer sua vida amorosa?"
    ],
    "indications": [
      "Sente que nunca consegue viver uma relação verdadeiramente feliz.",
      "Percebe que sempre encontra dificuldades quando começa a gostar de alguém.",
      "Está cansada de repetir histórias amorosas frustrantes.",
      "Deseja compreender o que pode mudar em si e nas suas escolhas."
    ]
  },
  {
    "id": "catalogo-tiragem-23",
    "name": "O Que Eu Realmente Preciso em um Relacionamento?",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para mulheres que desejam compreender melhor suas necessidades afetivas e deixar de escolher relacionamentos apenas pela atração ou pelo envolvimento emocional. Descubra o que realmente importa para você e quais aspectos devem ser valorizados na construção de uma relação.",
    "questions": [
      "Quais são suas necessidades emocionais mais importantes numa relação?",
      "O que você costuma procurar num homem e o que realmente precisa?",
      "Quais características e comportamentos são essenciais para você?",
      "O que não deveria mais aceitar ou negociar numa relação?",
      "Como pode alinhar suas escolhas amorosas com aquilo que realmente deseja viver?"
    ],
    "indications": [
      "Não sabe exatamente o que procura num relacionamento.",
      "Costuma se envolver antes de perceber se existe compatibilidade.",
      "Tem dificuldade em identificar suas próprias necessidades.",
      "Deseja estabelecer critérios mais claros para suas escolhas amorosas."
    ]
  },
  {
    "id": "catalogo-tiragem-24",
    "name": "Estou Escolhendo ou Apenas Aceitando o Que Aparece?",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender como você escolhe as pessoas com quem se envolve e se suas decisões estão alinhadas com aquilo que realmente deseja viver.",
    "questions": [
      "Você escolhe seus relacionamentos de acordo com suas necessidades ou pelo medo de ficar sozinha?",
      "Quais critérios utiliza para decidir se alguém merece fazer parte da sua vida?",
      "O que costuma fazer você ignorar incompatibilidades?",
      "Quais características deveria valorizar mais nas suas escolhas?",
      "O que precisa mudar para assumir uma postura mais consciente na vida amorosa?"
    ],
    "indications": [
      "Costuma aceitar qualquer oportunidade de relacionamento.",
      "Tem dificuldade em reconhecer incompatibilidades.",
      "Insiste em pessoas que não correspondem às suas expectativas.",
      "Deseja ser mais criteriosa nas suas escolhas amorosas."
    ]
  },
  {
    "id": "catalogo-tiragem-25",
    "name": "Por Que Me Saboto Quando Algo Dá Certo?",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender por que, em determinadas situações, você acaba dificultando algo que gostaria que desse certo. Investigue inseguranças, mecanismos de defesa e comportamentos que podem estar interferindo na sua vida amorosa.",
    "questions": [
      "Quais comportamentos seus podem estar sabotando suas oportunidades amorosas?",
      "O que pode despertar medo ou resistência quando alguém demonstra interesse verdadeiro?",
      "Quais inseguranças influenciam suas atitudes?",
      "Por que pode acabar afastando pessoas ou situações que deseja viver?",
      "O que precisa reconhecer para desenvolver comportamentos mais saudáveis?"
    ],
    "indications": [
      "Costuma afastar pessoas quando começa a gostar delas.",
      "Encontra defeitos em alguém assim que a relação começa a evoluir.",
      "Tem dificuldade em aceitar que alguém goste verdadeiramente de você.",
      "Percebe que acaba estragando oportunidades que gostaria de viver."
    ]
  },
  {
    "id": "catalogo-tiragem-26",
    "name": "Estou Presa à Expectativa ou à Realidade Dessa Pessoa?",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para mulheres que se encontram emocionalmente envolvidas com alguém e sentem dificuldade em separar aquilo que realmente acontece daquilo que gostariam que acontecesse. Uma oportunidade para confrontar expectativas, idealizações e comportamentos reais.",
    "questions": [
      "Como você realmente enxerga essa pessoa?",
      "O quanto suas expectativas podem estar influenciando a maneira como a interpreta?",
      "Quais atitudes concretas dessa pessoa você pode estar ignorando?",
      "Você está envolvida com quem ela demonstra ser ou com quem gostaria que ela fosse?",
      "O que precisa reconhecer para enxergar essa relação com mais clareza?"
    ],
    "indications": [
      "Está apaixonada pelo potencial de alguém.",
      "Sempre acredita que a pessoa vai mudar.",
      "Encontra justificativas para atitudes que não correspondem às suas expectativas.",
      "Sente que está mais envolvida com a possibilidade de um futuro do que com a realidade atual."
    ]
  },
  {
    "id": "catalogo-tiragem-27",
    "name": "Estou Repetindo a História das Mulheres da Minha Família?",
    "categoryId": "catalogo-6",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para investigar como as experiências familiares, os exemplos recebidos e as crenças aprendidas podem influenciar sua maneira de amar e se relacionar. Reconheça possíveis padrões transmitidos entre gerações e reflita sobre quais deles deseja continuar ou transformar.",
    "questions": [
      "Quais referências familiares podem ter influenciado sua maneira de compreender o amor?",
      "Que comportamentos ou crenças sobre relacionamentos você pode ter aprendido ao longo da vida?",
      "Existem padrões familiares que você reconhece nas suas próprias escolhas?",
      "O que você deseja manter e o que precisa fazer diferente?",
      "Como pode construir uma história amorosa mais alinhada com aquilo que deseja viver?"
    ],
    "indications": [
      "Percebe semelhanças entre seus relacionamentos e os das mulheres da sua família.",
      "Cresceu observando relações amorosas difíceis.",
      "Tem medo de repetir a história da sua mãe ou de outras mulheres da família.",
      "Deseja construir uma maneira diferente de viver o amor."
    ]
  },
  {
    "id": "catalogo-tiragem-28",
    "name": "Por Que Aceito Tão Pouco?",
    "categoryId": "catalogo-7",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura voltada para compreender por que, em determinadas situações, você acaba colocando as necessidades de outra pessoa acima das suas. Vamos investigar comportamentos, inseguranças e padrões que podem fazer você tolerar situações que não correspondem ao amor que deseja viver.",
    "questions": [
      "Como você enxerga o seu próprio valor dentro de uma relação?",
      "Por que pode acabar aceitando menos do que realmente deseja e merece?",
      "Quais necessidades emocionais podem estar influenciando suas escolhas?",
      "O que faz você permanecer em situações que não lhe fazem bem?",
      "O que precisa reconhecer para começar a se posicionar de maneira diferente?"
    ],
    "indications": [
      "Aceita migalhas de atenção e carinho.",
      "Tem dificuldade em exigir reciprocidade.",
      "Sempre encontra justificativas para comportamentos que a machucam.",
      "Tem medo de perder alguém e acaba deixando suas próprias necessidades de lado."
    ]
  },
  {
    "id": "catalogo-tiragem-29",
    "name": "Sinais de Alerta: O Que Estou Ignorando?",
    "categoryId": "catalogo-7",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para observar a relação com mais clareza e refletir sobre atitudes, incoerências e possíveis sinais de alerta, sem romantizar situações que merecem atenção. As cartas não comprovam intenções ou abuso.",
    "questions": [
      "Quais comportamentos dessa pessoa merecem sua atenção?",
      "Que possíveis sinais de alerta vale observar na maneira como ele se relaciona com você?",
      "Existe alguma diferença entre o que ele demonstra e o que realmente pratica?",
      "O que você pode estar minimizando ou justificando nessa relação?",
      "Qual postura seria mais saudável para você diante dessa situação?"
    ],
    "indications": [
      "Está conhecendo alguém e ainda não sabe se pode confiar.",
      "Percebe atitudes contraditórias e não sabe como interpretá-las.",
      "Sente que alguma coisa não está certa, mas não consegue identificar o quê.",
      "Costuma justificar comportamentos que a deixam desconfortável."
    ]
  },
  {
    "id": "catalogo-tiragem-30",
    "name": "Limites: Até Onde Você Está Disposta a Ir?",
    "categoryId": "catalogo-7",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender como você se posiciona diante das pessoas e até que ponto tem respeitado suas próprias necessidades. Reconheça onde precisa estabelecer limites e o que pode estar impedindo você de se colocar em primeiro lugar.",
    "questions": [
      "Você consegue reconhecer e respeitar os próprios limites?",
      "Em quais situações costuma ultrapassar seus limites para agradar alguém?",
      "O que dificulta dizer não ou se posicionar?",
      "Como a falta de limites pode afetar suas relações?",
      "O que precisa mudar para estabelecer relações mais equilibradas?"
    ],
    "indications": [
      "Tem dificuldade em dizer não.",
      "Tem medo de desagradar ou perder alguém ao se posicionar.",
      "Costuma aceitar situações com as quais não concorda.",
      "Sente que entrega muito e recebe pouco nas relações."
    ]
  },
  {
    "id": "catalogo-tiragem-31",
    "name": "Estou Sendo Amada ou Apenas Conveniente?",
    "categoryId": "catalogo-7",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para analisar a dinâmica de uma relação e compreender se existe equilíbrio, consideração e reciprocidade ou se você está ocupando um lugar que atende mais às necessidades da outra pessoa do que às suas.",
    "questions": [
      "Como você tem sido posicionada nessa relação?",
      "Existe reciprocidade entre o que você oferece e recebe?",
      "Quais comportamentos dessa pessoa merecem sua atenção?",
      "Você pode estar aceitando uma relação nos termos e conveniências da outra pessoa?",
      "O que precisa observar antes de continuar investindo emocionalmente?"
    ],
    "indications": [
      "Ele procura você apenas quando precisa de alguma coisa.",
      "Sente que está sempre disponível, mas não recebe a mesma atenção.",
      "Percebe que a relação acontece somente quando é conveniente para ele.",
      "Não sabe se está sendo realmente valorizada."
    ]
  },
  {
    "id": "catalogo-tiragem-32",
    "name": "Por Que Sempre Sou Eu Que Corro Atrás?",
    "categoryId": "catalogo-7",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para mulheres que sentem estar sempre fazendo o esforço necessário para manter alguém por perto. Compreenda seus comportamentos diante da falta de iniciativa e reconheça quando o investimento emocional deixa de ser equilibrado.",
    "questions": [
      "Por que você costuma assumir a iniciativa e a responsabilidade de manter o contato?",
      "O que faz você continuar procurando alguém que demonstra pouca iniciativa?",
      "Como reage quando não recebe a atenção que espera?",
      "Você consegue reconhecer quando está investindo mais do que recebe?",
      "O que precisa mudar na sua postura para buscar relações mais recíprocas?"
    ],
    "indications": [
      "É sempre quem manda a primeira mensagem.",
      "Sente que precisa implorar por atenção.",
      "Tem dificuldade em parar de procurar alguém.",
      "Percebe que, se não tomar iniciativa, a relação simplesmente não acontece."
    ]
  },
  {
    "id": "catalogo-tiragem-33",
    "name": "Estou Vivendo uma Relação Emocionalmente Saudável?",
    "categoryId": "catalogo-7",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para observar a dinâmica do relacionamento e compreender como ele está afetando sua vida emocional. Analise comportamentos, limites, respeito e reciprocidade para identificar aspectos positivos e situações que precisam ser revistas.",
    "questions": [
      "Como essa relação está afetando seu bem-estar emocional?",
      "Existe equilíbrio entre respeito, atenção, liberdade e reciprocidade?",
      "Quais comportamentos dentro dessa relação merecem atenção?",
      "Você consegue expressar suas necessidades sem medo de represálias?",
      "O que precisa considerar para decidir como deseja conduzir essa relação?"
    ],
    "indications": [
      "Não sabe se está vivendo uma relação saudável.",
      "Sente que precisa medir constantemente suas palavras e atitudes.",
      "Tem dificuldade em conversar sobre o que a incomoda.",
      "Percebe que está emocionalmente desgastada dentro da relação."
    ]
  },
  {
    "id": "catalogo-tiragem-34",
    "name": "Por Que Me Sinto Responsável pelos Sentimentos dos Outros?",
    "categoryId": "catalogo-7",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender a necessidade constante de agradar, evitar conflitos e assumir a responsabilidade pelo bem-estar emocional das outras pessoas. Investigue como esse comportamento pode estar prejudicando sua individualidade e seus relacionamentos.",
    "questions": [
      "Por que você sente necessidade de agradar e evitar desagradar as pessoas?",
      "Como reage quando alguém fica chateado com você?",
      "O que faz você assumir responsabilidades emocionais que não são suas?",
      "Como essa necessidade de agradar interfere nos seus limites pessoais?",
      "O que precisa desenvolver para respeitar suas próprias necessidades sem se sentir culpada?"
    ],
    "indications": [
      "Sente culpa quando diz não.",
      "Tem medo de decepcionar as pessoas.",
      "Coloca as necessidades dos outros sempre em primeiro lugar.",
      "Acaba se responsabilizando até pelas reações e emoções alheias."
    ]
  },
  {
    "id": "catalogo-tiragem-35",
    "name": "Dependência Emocional ou Amor?",
    "categoryId": "catalogo-8",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para refletir sobre os sentimentos que mantêm você ligada a alguém. Compreenda se suas escolhas estão sendo guiadas pelo amor, pelo medo da solidão, pela insegurança ou pela dificuldade de desapegar.",
    "questions": [
      "O que mantém você emocionalmente ligada a essa pessoa?",
      "O quanto o medo da perda influencia suas atitudes?",
      "Você consegue distinguir o que sente da necessidade de ter essa pessoa por perto?",
      "Quais comportamentos podem indicar uma ligação emocional desequilibrada?",
      "O que precisa compreender para desenvolver mais autonomia emocional?"
    ],
    "indications": [
      "Sente que não consegue se afastar de alguém, mesmo quando sofre.",
      "Tem medo constante de ser abandonada.",
      "Pensa excessivamente em uma pessoa e sente dificuldade em se concentrar em si mesma.",
      "Confunde saudade, apego e necessidade emocional."
    ]
  },
  {
    "id": "catalogo-tiragem-36",
    "name": "Depois Dele: Como Me Reconstruir?",
    "categoryId": "catalogo-8",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para mulheres que estão tentando se reencontrar depois de uma experiência amorosa difícil. Mais do que olhar para quem ficou para trás, esta tiragem direciona a atenção para você, para o que viveu e para aquilo que precisa reconstruir dentro de si.",
    "questions": [
      "O que essa experiência amorosa deixou emocionalmente em você?",
      "Quais sentimentos ou situações você ainda precisa elaborar?",
      "O que essa relação revelou sobre suas necessidades e escolhas?",
      "O que precisa deixar para trás para seguir em frente?",
      "Qual caminho pode ajudar você a recuperar sua autonomia e confiança?"
    ],
    "indications": [
      "Saiu recentemente de um relacionamento.",
      "Ainda sente dificuldade em superar alguém.",
      "Percebe que a experiência afetou sua autoestima.",
      "Quer seguir em frente sem carregar os mesmos padrões para uma próxima relação."
    ]
  },
  {
    "id": "catalogo-tiragem-37",
    "name": "Por Que Tenho Medo de Ficar Sozinha?",
    "categoryId": "catalogo-8",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender a relação que você tem com a própria companhia e investigar como o medo de ficar sozinha pode influenciar suas decisões amorosas. Reflita sobre o que precisa trabalhar para não transformar a presença de alguém numa condição para se sentir feliz ou valorizada.",
    "questions": [
      "Como você se sente quando não tem alguém ao seu lado?",
      "O que pode estar por trás do medo da solidão?",
      "Como esse medo influencia suas escolhas amorosas?",
      "O que faz você permanecer em situações que talvez já não queira viver?",
      "O que precisa desenvolver para se sentir completa independentemente de um relacionamento?"
    ],
    "indications": [
      "Tem dificuldade em ficar solteira.",
      "Costuma entrar rapidamente em novos relacionamentos.",
      "Permanece com alguém por medo de recomeçar.",
      "Sente que precisa ter uma pessoa ao seu lado para se sentir completa."
    ]
  },
  {
    "id": "catalogo-tiragem-38",
    "name": "Por Que Não Consigo Desapegar?",
    "categoryId": "catalogo-8",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender os motivos pelos quais você continua emocionalmente ligada a alguém, mesmo quando sabe que precisa seguir em frente.",
    "questions": [
      "O que ainda mantém você emocionalmente ligada a essa pessoa?",
      "O que torna tão difícil aceitar o encerramento dessa história?",
      "Você está presa à pessoa ou àquilo que imaginou viver com ela?",
      "Quais sentimentos ou expectativas ainda precisa elaborar?",
      "O que pode ajudar você a recuperar sua liberdade emocional?"
    ],
    "indications": [
      "Não consegue esquecer alguém.",
      "Continua esperando uma pessoa que já não está presente.",
      "Tem dificuldade em aceitar o fim de uma relação.",
      "Sente que vive emocionalmente presa ao passado."
    ]
  },
  {
    "id": "catalogo-tiragem-39",
    "name": "Quais Feridas do Passado Ainda Influenciam Minha Vida Amorosa?",
    "categoryId": "catalogo-8",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender como experiências anteriores podem continuar influenciando suas escolhas, reações e expectativas amorosas.",
    "questions": [
      "Quais experiências passadas ainda podem influenciar sua maneira de amar?",
      "Como essas experiências afetam sua confiança e segurança emocional?",
      "Quais medos ou comportamentos podem ter sido desenvolvidos a partir dessas vivências?",
      "O que você ainda precisa reconhecer ou elaborar?",
      "O que pode ajudar você a construir relações sem repetir antigas defesas emocionais?"
    ],
    "indications": [
      "Tem dificuldade em confiar novamente.",
      "Carrega inseguranças de relacionamentos anteriores.",
      "Percebe que reage às situações atuais como se estivesse revivendo o passado.",
      "Deseja compreender melhor suas próprias reações emocionais."
    ]
  },
  {
    "id": "catalogo-tiragem-40",
    "name": "Intuição ou Insegurança? O Que Estou Sentindo?",
    "categoryId": "catalogo-9",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para mulheres que sentem que alguma coisa está incomodando, mas não conseguem entender se estão percebendo sinais importantes ou se estão sendo influenciadas por medos e experiências anteriores. Uma oportunidade para olhar para suas emoções e compreender melhor suas reações.",
    "questions": [
      "O que está por trás dos sentimentos que você vem experimentando?",
      "Quais situações estão despertando suas inseguranças?",
      "Existe algum comportamento concreto que merece sua atenção?",
      "Você pode estar interpretando situações atuais através de experiências passadas?",
      "Como pode desenvolver mais clareza e confiança na própria percepção?"
    ],
    "indications": [
      "Vive desconfiada dentro das relações.",
      "Tem medo de ser enganada ou abandonada.",
      "Não sabe se deve confiar no que sente.",
      "Já passou por situações difíceis e sente que isso influencia suas relações atuais."
    ]
  },
  {
    "id": "catalogo-tiragem-41",
    "name": "Por Que Tenho Tanto Medo de Não Ser Escolhida?",
    "categoryId": "catalogo-9",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender a necessidade de aprovação e o medo de não ser suficiente para alguém.",
    "questions": [
      "De onde pode vir a necessidade de ser escolhida e validada por alguém?",
      "Como o medo da rejeição influencia suas atitudes amorosas?",
      "Você costuma competir por atenção ou tentar provar o seu valor?",
      "O que faz você sentir que precisa ser suficientemente boa para alguém ficar?",
      "O que precisa reconhecer para deixar de procurar validação nas outras pessoas?"
    ],
    "indications": [
      "Sente necessidade constante de ser desejada.",
      "Fica insegura quando um homem demonstra menos interesse.",
      "Costuma se comparar com outras mulheres.",
      "Sente que precisa provar que merece ser amada."
    ]
  },
  {
    "id": "catalogo-tiragem-42",
    "name": "Por Que Tenho Dificuldade em Confiar nas Pessoas?",
    "categoryId": "catalogo-9",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender as dificuldades relacionadas à confiança e como elas podem influenciar seus relacionamentos.",
    "questions": [
      "O que pode estar por trás da sua dificuldade em confiar?",
      "Como experiências anteriores influenciam sua confiança?",
      "Você costuma desconfiar mesmo quando não existem motivos concretos?",
      "Quais comportamentos podem estar prejudicando suas relações?",
      "O que precisa desenvolver para construir relações com mais segurança?"
    ],
    "indications": [
      "Tem dificuldade em confiar num novo parceiro.",
      "Vive esperando ser decepcionada.",
      "Sente necessidade de controlar determinadas situações.",
      "Tem medo de voltar a sofrer como sofreu anteriormente."
    ]
  },
  {
    "id": "catalogo-tiragem-43",
    "name": "Por Que Tenho Ciúmes e Medo de Ser Trocada?",
    "categoryId": "catalogo-9",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender a origem dos ciúmes, das comparações e do medo de não ser suficiente. Identifique como essas emoções podem influenciar suas atitudes e suas relações.",
    "questions": [
      "O que pode estar por trás do seu ciúme e medo de perder alguém?",
      "Quais inseguranças são despertadas quando existe outra mulher envolvida?",
      "Como você costuma reagir quando sente que está perdendo a atenção de alguém?",
      "Até que ponto o medo de ser substituída influencia seus comportamentos?",
      "O que precisa trabalhar para desenvolver mais segurança emocional?"
    ],
    "indications": [
      "Sente ciúmes excessivos.",
      "Tem medo de que seu parceiro se interesse por outra mulher.",
      "Costuma se comparar com outras mulheres.",
      "Precisa constantemente de provas de que é desejada e valorizada."
    ]
  },
  {
    "id": "catalogo-tiragem-44",
    "name": "Por Que Tenho Dificuldade em Demonstrar o Que Sinto?",
    "categoryId": "catalogo-9",
    "priceCents": 2000,
    "priceBrlCents": 12000,
    "description": "Uma leitura para compreender as barreiras emocionais que podem dificultar a comunicação e a demonstração de sentimentos. Investigue seus mecanismos de proteção e a maneira como se relaciona com a própria vulnerabilidade.",
    "questions": [
      "Como você costuma lidar com seus próprios sentimentos?",
      "O que dificulta expressar suas emoções e necessidades?",
      "Quais medos podem surgir quando precisa demonstrar vulnerabilidade?",
      "Como sua dificuldade de comunicação pode afetar seus relacionamentos?",
      "O que precisa desenvolver para expressar seus sentimentos com mais segurança?"
    ],
    "indications": [
      "Tem dificuldade em dizer que gosta de alguém.",
      "Guarda sentimentos até chegar ao limite.",
      "Evita conversas importantes por medo da reação da outra pessoa.",
      "Costuma parecer indiferente mesmo quando está emocionalmente envolvida."
    ]
  }
];
const CATALOG_RULES = "REGRAS GERAIS\n\n🎙️ Resposta em áudio, de forma objetiva, com foto das cartas tiradas.\n\n⏱️ Prazo padrão: até 2 a 3 dias úteis.\n\n⚡ Atendimento no mesmo dia: disponível mediante pagamento da consulta + taxa de urgência (dobro do valor da consulta escolhida).\n\n💳 Em caso de desistência, não há reembolso.\n\n🔒 São tendências com base na energia do momento, não sentenças definitivas.\n\n🚫 Não atendo tarólogas/cartomantes ou quem faz trabalhos espirituais.\n\n### Orientação adicional para as novas tiragens\n\nAs leituras são instrumentos de reflexão e não substituem acompanhamento psicológico. As cartas não comprovam intenções, traição, manipulação ou abuso. Diante de risco ou violência, priorize a segurança e busque apoio especializado.";
const catalogName = s => String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
async function seedCatalog(bucket) {
  if(await item(bucket,"settings","catalog44Seeded"))return;
  const categories=await list(bucket,"categories"), readings=await list(bucket,"readings"), now=today();
  const ids=new Map();
  for(const category of CATALOG_CATEGORIES){
    const old=categories.find(c=>c.id===category.id||catalogName(c.name)===catalogName(category.name));
    ids.set(category.id,old?.id||category.id);
    if(!old)await put(bucket,"categories",{...category,createdAt:now});
  }
  for(const template of CATALOG_READINGS){
    const old=readings.find(r=>r.id===template.id||catalogName(r.name)===catalogName(template.name));
    const categoryId=ids.get(template.categoryId);
    if(old){
      const updated={...old,priceBrlCents:old.priceBrlCents??template.priceBrlCents,questions:old.questions?.length?old.questions:template.questions,indications:old.indications?.length?old.indications:template.indications,questionGuidance:old.questionGuidance||template.questionGuidance||"",description:old.description||template.description,categoryId:old.categoryId||categoryId};
      await put(bucket,"readings",updated);
    }else{
      await put(bucket,"readings",{...template,categoryId,durationMinutes:null,deliveryDays:3,deliveryType:"áudio",tags:[],status:"active",imageFileId:null,createdAt:now,updatedAt:now});
    }
  }
  await put(bucket,"settings",{id:"catalog44Seeded",value:"1"});
}
const valid = new Set(["readings", "clients", "sessions", "notes", "categories", "files", "settings"]);
const today = () => new Date().toISOString();
const uid = () => crypto.randomUUID();
const clean = (v, max=5000) => String(v ?? "").trim().slice(0,max);
const required = (v,label,max=200) => { const s=clean(v,max); if(!s)throw Error(`${label} é obrigatório.`); return s; };
const euros = (v) => { const n=Number(v??0); if(!Number.isFinite(n)||n<0||n>1000000)throw Error("Valor inválido."); return Math.round(n*100); };
const arr = (v) => Array.isArray(v)?v:[];
const json = (v,status=200) => Response.json(v,{status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
const key = (type,id) => `${prefix}${type}/${id}.json`;
async function item(bucket,type,id){if(!valid.has(type)||!id)return null;const obj=await bucket.get(key(type,id));return obj?await obj.json():null}
async function put(bucket,type,record){await bucket.put(key(type,record.id),JSON.stringify(record),{httpMetadata:{contentType:"application/json"}});return record}
async function list(bucket,type){
  const keys=[];let cursor;
  do {const batch=await bucket.list({prefix:`${prefix}${type}/`,cursor,limit:1000});keys.push(...batch.objects.map(x=>x.key));cursor=batch.truncated?batch.cursor:undefined}while(cursor);
  const out=[];
  for(let i=0;i<keys.length;i+=25){const chunk=await Promise.all(keys.slice(i,i+25).map(async k=>{const o=await bucket.get(k);return o?await o.json():null}));out.push(...chunk.filter(Boolean))}
  return out;
}
async function seed(bucket){
  if(await item(bucket,"settings","categoriesSeeded"))return;
  for(const [id,name] of [["amor","Amor"],["carreira","Carreira"],["autoconhecimento","Autoconhecimento"],["familia","Família"],["espiritualidade","Espiritualidade"]]){if(!await item(bucket,"categories",id))await put(bucket,"categories",{id,name,createdAt:today()})}
  await put(bucket,"settings",{id:"categoriesSeeded",value:"1"});
}
async function snapshot(bucket){
  await seed(bucket);
  await seedCatalog(bucket);
  const [readings,clients,sessions,notes,files,categories,settings]=await Promise.all(["readings","clients","sessions","notes","files","categories","settings"].map(t=>list(bucket,t)));
  readings.sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt));clients.sort((a,b)=>a.name.localeCompare(b.name,"pt"));
  sessions.sort((a,b)=>b.createdAt.localeCompare(a.createdAt));notes.sort((a,b)=>b.createdAt.localeCompare(a.createdAt));files.sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
  return {readings,clients,sessions,notes,files,categories:categories.sort((a,b)=>a.name.localeCompare(b.name,"pt")),settings:Object.fromEntries(settings.map(x=>[x.id,x.value]))};
}
async function execute(bucket,action,input){
  const now=today();
  if(action==="save_category"){
    const old=await item(bucket,"categories",input.id);
    return put(bucket,"categories",{id:old?.id||uid(),name:required(input.name,"Nome",80),createdAt:old?.createdAt||now});
  }
  if(action==="save_reading"){
    const old=await item(bucket,"readings",input.id);
    const duration=input.durationMinutes===""||input.durationMinutes==null?null:Number(input.durationMinutes);
    const days=input.deliveryDays===""||input.deliveryDays==null?null:Number(input.deliveryDays);
    if(duration!==null&&(!Number.isInteger(duration)||duration<0||duration>1440))throw Error("Duração inválida.");
    if(days!==null&&(!Number.isInteger(days)||days<0||days>365))throw Error("Prazo inválido.");
    const record={id:old?.id||uid(),name:required(input.name,"Nome",160),description:clean(input.description,8000),priceCents:euros(input.price),priceBrlCents:input.priceBrl==null?(old?.priceBrlCents??null):input.priceBrl===""?null:euros(input.priceBrl),questions:input.questions==null?(old?.questions||[]):(Array.isArray(input.questions)?input.questions:String(input.questions).split("\n")).map(x=>clean(x,1000)).filter(Boolean).slice(0,30),indications:input.indications==null?(old?.indications||[]):(Array.isArray(input.indications)?input.indications:String(input.indications).split("\n")).map(x=>clean(x,1000)).filter(Boolean).slice(0,30),questionGuidance:input.questionGuidance==null?(old?.questionGuidance||""):clean(input.questionGuidance,1000),durationMinutes:duration,deliveryDays:days,deliveryType:["texto","áudio","vídeo","chamada","presencial"].includes(input.deliveryType)?input.deliveryType:"texto",categoryId:clean(input.categoryId,80)||null,tags:arr(input.tags).map(x=>clean(x,40)).filter(Boolean).slice(0,20),status:["active","paused","archived"].includes(input.status)?input.status:"active",imageFileId:clean(input.imageFileId,80)||null,createdAt:old?.createdAt||now,updatedAt:now};
    return put(bucket,"readings",record);
  }
  if(action==="save_client"){
    const old=await item(bucket,"clients",input.id);
    return put(bucket,"clients",{id:old?.id||uid(),name:required(input.name,"Nome",160),contact:clean(input.contact,500),summary:clean(input.summary,8000),createdAt:old?.createdAt||now,updatedAt:now});
  }
  if(action==="add_session"){
    const clientId=required(input.clientId,"Cliente",80),client=await item(bucket,"clients",clientId);
    if(!client)throw Error("Cliente não encontrado.");
    const readingId=clean(input.readingId,80)||null,reading=readingId?await item(bucket,"readings",readingId):null;
    const courtesy=Boolean(input.courtesy);
    const priceCents=courtesy?0:input.price==null||input.price===""?(reading?.priceCents||0):euros(input.price);
    const questions=arr(input.questions??reading?.questions?.map(question=>({question,cards:[]}))).slice(0,30).map(q=>({question:clean(q.question,1000),cards:arr(q.cards).map(c=>clean(c,100)).filter(Boolean).slice(0,30)}));
    return put(bucket,"sessions",{id:uid(),clientId,readingId,readingName:required(input.readingName||reading?.name,"Tiragem",160),priceCents,courtesy,questions,taiInterpretation:clean(input.taiInterpretation,30000),aiInterpretation:clean(input.aiInterpretation,30000),notes:clean(input.notes,10000),createdAt:now});
  }
  if(action==="add_client_note"){
    const clientId=required(input.clientId,"Cliente",80);
    if(!await item(bucket,"clients",clientId))throw Error("Cliente não encontrado.");
    return put(bucket,"notes",{id:uid(),clientId,kind:["contexto","preferencia","observacao","acompanhamento"].includes(input.kind)?input.kind:"observacao",title:required(input.title,"Título",160),body:required(input.body,"Nota",12000),source:input.source==="ai"?"ai":"manual",createdAt:now});
  }
  if(action==="save_setting"){
    const id=required(input.key,"Chave",80);
    if(!["durationMinutes","deliveryDays","deliveryType","fileCategories","theme"].includes(id))throw Error("Configuração desconhecida.");
    let value=clean(input.value,2000);
    if(id==="theme"&&!['pink','raspberry'].includes(value))throw Error("Tema inválido.");
    return put(bucket,"settings",{id,value,updatedAt:now});
  }
  if(action==="add_file_link"){
    const url=required(input.url,"Ligação",2000);
    if(!/^https:\/\//i.test(url))throw Error("A ligação deve começar por https://.");
    return put(bucket,"files",{id:uid(),name:required(input.name,"Nome",200),mimeType:"text/uri-list",size:0,externalUrl:url,storageKey:null,category:clean(input.category,80)||"Geral",clientId:clean(input.clientId,80)||null,sessionId:clean(input.sessionId,80)||null,createdAt:now});
  }
  throw Error("Ação desconhecida.");
}
async function remove(bucket,type,id){
  if(!["readings","clients","sessions","notes","categories","files"].includes(type))throw Error("Tipo desconhecido.");
  const record=await item(bucket,type,id);
  if(!record)throw Error("Registo não encontrado.");
  if(type==="clients"){
    const sessions=await list(bucket,"sessions");if(sessions.some(s=>s.clientId===id))throw Error("Este cliente tem histórico. Apague primeiro as tiragens do histórico.");
  }
  if(type==="files"&&record.storageKey)await bucket.delete(record.storageKey);
  await bucket.delete(key(type,id));return {ok:true};
}
const schema={type:"object",additionalProperties:false};
const txt=(description)=>({type:"string",description});
const tool=(name,description,properties,required=[])=>({name,description,inputSchema:{...schema,properties,required}});
const tools=[
  tool("list_readings","Ler o catálogo e os preços da Tai.",{}),
  tool("list_clients","Procurar clientes antes de alterar a ficha ou guardar um histórico.",{query:txt("Parte do nome; vazio lista todos.")}),
  tool("get_client_history","Ler a ficha, as leituras, as notas e os arquivos de um cliente por ID.",{clientId:txt("ID exato retornado por list_clients.")},["clientId"]),
  tool("save_reading","Criar ou editar uma tiragem; preço em euros. Use o ID existente para editar.",{id:txt("ID existente opcional."),name:txt("Nome."),description:txt("Descrição."),price:{type:"number"},priceBrl:{type:"number",description:"Preço em reais."},questions:{type:"array",items:{type:"string"}},indications:{type:"array",items:{type:"string"}},questionGuidance:txt("Orientação para perguntas livres."),durationMinutes:{type:"integer"},deliveryDays:{type:"integer"},deliveryType:{type:"string",enum:["texto","áudio","vídeo","chamada","presencial"]},categoryId:txt("ID da categoria."),tags:{type:"array",items:{type:"string"}},status:{type:"string",enum:["active","paused","archived"]},imageFileId:txt("ID de imagem guardada no site.")},["name","price"]),
  tool("save_client","Criar ou editar uma ficha de cliente. Use o ID existente para editar.",{id:txt("ID opcional."),name:txt("Nome."),contact:txt("Contacto."),summary:txt("Resumo privado.")},["name"]),
  tool("register_reading_for_client","Registar uma tiragem já paga, preservando separadamente perguntas, cartas, leitura da Tai e interpretação da IA. Confirme o ID do cliente.",{clientId:txt("ID exato do cliente."),readingId:txt("ID da tiragem no catálogo."),readingName:txt("Nome para tiragem avulsa."),price:{type:"number",description:"Valor personalizado em euros; omita para usar o catálogo."},courtesy:{type:"boolean"},questions:{type:"array",items:{type:"object",properties:{question:{type:"string"},cards:{type:"array",items:{type:"string"}}},required:["question","cards"]}},taiInterpretation:txt("Leitura da Tai."),aiInterpretation:txt("Interpretação da IA."),notes:txt("Observações.")},["clientId"]),
  tool("save_client_note","Acrescentar nota datada ao cliente sem reescrever histórico, sempre num dos tipos estruturados.",{clientId:txt("ID exato do cliente."),kind:{type:"string",enum:["contexto","preferencia","observacao","acompanhamento"]},title:txt("Título."),body:txt("Conteúdo verificado.")},["clientId","kind","title","body"]),
  tool("add_file_link","Guardar uma ligação HTTPS na biblioteca ou ficha de cliente. Arquivos locais são enviados pelo painel.",{name:txt("Nome."),url:txt("URL HTTPS."),category:txt("Categoria."),clientId:txt("ID opcional do cliente.")},["name","url"]),
  tool("list_files","Listar arquivos e ligações guardados.",{clientId:txt("Filtrar pelo cliente."),category:txt("Filtrar categoria.")}),
];
const rpc=(id,result)=>json({jsonrpc:"2.0",id,result});
const toolContent=(value)=>({content:[{type:"text",text:JSON.stringify(value)}]});
async function mcp(request,bucket){
  let body;try{body=await request.json()}catch{return json({jsonrpc:"2.0",id:null,error:{code:-32700,message:"JSON inválido."}})}
  const id=body.id??null,args=body.params?.arguments||{},name=body.params?.name;
  if(body.method==="server/discover")return rpc(id,{supportedVersions:["2026-07-28"],capabilities:{tools:{}}});
  if(body.method==="tools/list")return rpc(id,{tools});
  if(body.method!=="tools/call")return json({jsonrpc:"2.0",id,error:{code:-32601,message:"Método desconhecido."}});
  try{
    const data=await snapshot(bucket);
    if(name==="list_readings")return rpc(id,toolContent({readings:data.readings,categories:data.categories,rules:CATALOG_RULES}));
    if(name==="list_clients")return rpc(id,toolContent(data.clients.filter(x=>x.name.toLowerCase().includes(clean(args.query).toLowerCase()))));
    if(name==="get_client_history"){
      const client=data.clients.find(x=>x.id===args.clientId);if(!client)throw Error("Cliente não encontrado.");
      return rpc(id,toolContent({client,sessions:data.sessions.filter(x=>x.clientId===args.clientId),notes:data.notes.filter(x=>x.clientId===args.clientId),files:data.files.filter(x=>x.clientId===args.clientId)}));
    }
    if(name==="list_files")return rpc(id,toolContent(data.files.filter(x=>(!args.clientId||x.clientId===args.clientId)&&(!args.category||x.category===args.category)).map(x=>({...x,viewUrl:`/api/file/${x.id}`}))));
    const action={save_reading:"save_reading",save_client:"save_client",register_reading_for_client:"add_session",save_client_note:"add_client_note",add_file_link:"add_file_link"}[name];
    if(!action)throw Error("Ferramenta desconhecida.");
    return rpc(id,toolContent(await execute(bucket,action,{...args,source:name==="save_client_note"?"ai":"manual"})));
  }catch(e){return rpc(id,{content:[{type:"text",text:e.message||"Erro inesperado."}],isError:true})}
}
const staticResponse=(path)=>{const entry=ASSETS[path];if(!entry)return null;return new Response(entry.base64?Uint8Array.from(atob(entry.content),c=>c.charCodeAt(0)):entry.content,{headers:{"Content-Type":entry.type,"Cache-Control":path==="/"?"private, no-store":"private, max-age=3600","X-Content-Type-Options":"nosniff"}})};
export default {async fetch(request,env){
  const url=new URL(request.url),path=url.pathname;
  if(!request.headers.get("oai-authenticated-user-id"))return new Response("Acesso privado",{status:401});
  if(!env.BUCKET)return new Response("Armazenamento indisponível",{status:503});
  if(path==="/mcp"&&request.method==="POST")return mcp(request,env.BUCKET);
  if(path==="/api/snapshot"&&request.method==="GET")return json(await snapshot(env.BUCKET));
  if(path==="/api/action"&&request.method==="POST"){
    if(request.headers.get("origin")&&request.headers.get("origin")!==url.origin)return json({error:"Origem inválida."},403);
    try{const {action,input}=await request.json();return json({result:await execute(env.BUCKET,action,input||{})})}catch(e){return json({error:e.message||"Erro inesperado."},400)}
  }
  if(path==="/api/delete"&&request.method==="POST"){
    if(request.headers.get("origin")&&request.headers.get("origin")!==url.origin)return json({error:"Origem inválida."},403);
    try{const {type,id}=await request.json();return json(await remove(env.BUCKET,type,id))}catch(e){return json({error:e.message||"Erro inesperado."},400)}
  }
  if(path==="/api/upload"&&request.method==="POST"){
    if(request.headers.get("origin")&&request.headers.get("origin")!==url.origin)return json({error:"Origem inválida."},403);
    try{const form=await request.formData(),file=form.get("file");if(!(file instanceof File)||!file.size||file.size>20_000_000)throw Error("Escolha um arquivo de até 20 MB.");
      if(!["image/","audio/","application/pdf","text/plain","video/mp4"].some(x=>file.type.startsWith(x)))throw Error("Tipo não permitido.");
      const id=uid(),storageKey=`uploads/${id}`,record={id,name:clean(file.name,200),mimeType:file.type,size:file.size,storageKey,externalUrl:null,category:clean(form.get("category"),80)||"Geral",clientId:clean(form.get("clientId"),80)||null,sessionId:null,createdAt:today()};
      await env.BUCKET.put(storageKey,file.stream(),{httpMetadata:{contentType:file.type}});try{await put(env.BUCKET,"files",record)}catch(e){await env.BUCKET.delete(storageKey);throw e}return json({result:record});
    }catch(e){return json({error:e.message||"Erro inesperado."},400)}
  }
  if(path.startsWith("/api/file/")&&request.method==="GET"){
    const record=await item(env.BUCKET,"files",path.slice(10));if(!record)return new Response("Não encontrado",{status:404});
    if(record.externalUrl)return Response.redirect(record.externalUrl,302);
    const obj=await env.BUCKET.get(record.storageKey);if(!obj)return new Response("Não encontrado",{status:404});
    const type=/^(image\/|audio\/|video\/|application\/pdf|text\/plain)/.test(record.mimeType)?record.mimeType:"application/octet-stream";
    return new Response(obj.body,{headers:{"Content-Type":type,"Content-Disposition":`inline; filename*=UTF-8''${encodeURIComponent(record.name)}`,"X-Content-Type-Options":"nosniff","Cache-Control":"private, no-store"}});
  }
  if(request.method==="GET")return staticResponse(path==="/"?"/":path)||staticResponse("/");
  return new Response("Não encontrado",{status:404});
}};
