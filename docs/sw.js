<!DOCTYPE html>
<html lang="pt-BR" class="scroll-smooth dark font-medium">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no, viewport-fit=cover">
<title>Sistema de Gestão Definitivo</title>
<meta name="theme-color" content="#0f172a">
<link rel="manifest" href="manifest.json">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='22' fill='%230f172a'/%3E%3Ctext x='50' y='71' font-family='Inter,Arial,sans-serif' font-size='64' font-weight='900' fill='%23ffffff' text-anchor='middle'%3ES%3C/text%3E%3C/svg%3E">
<link rel="apple-touch-icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='22' fill='%230f172a'/%3E%3Ctext x='50' y='71' font-family='Inter,Arial,sans-serif' font-size='64' font-weight='900' fill='%23ffffff' text-anchor='middle'%3ES%3C/text%3E%3C/svg%3E">
<script src="https://cdn.tailwindcss.com"></script>
<script>
if (typeof tailwind !== "undefined") tailwind.config = {
  darkMode: 'class',
  theme: { extend: { fontFamily: { sans: ['Inter', 'sans-serif'] }, colors: { brand: { 50: '#eff6ff', 100: '#dbeafe', 300: '#93c5fd', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8', 900: '#1e3a8a' } } } }
};
</script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
.dark header.glass{background:linear-gradient(120deg,rgba(37,99,235,.30) 0%,rgba(15,23,42,.92) 55%,rgba(2,6,23,.96) 100%);border-bottom:1px solid rgba(96,165,250,.35);box-shadow:0 8px 24px rgba(30,58,138,.35)}
#ord-list > div{border-left:4px solid #3b82f6;background:rgba(59,130,246,.07);margin:8px;border-radius:14px;box-shadow:0 4px 12px rgba(15,23,42,.10)}
#splashR{position:fixed;inset:0;z-index:99999;background:#0F172A;display:flex;align-items:center;justify-content:center;overflow:hidden;transition:opacity .4s ease}
#splashR .sq{width:112px;height:112px;border-radius:28px;background:#00CFFF;display:flex;align-items:center;justify-content:center;box-shadow:0 18px 40px rgba(0,207,255,.25);animation:cairR .7s cubic-bezier(.55,.05,.9,.4) forwards,sumirR .3s ease .8s forwards}
#splashR .s{font-size:72px;font-weight:900;color:#fff;font-family:Inter,Arial,sans-serif;line-height:1;animation:pularR 1.3s ease-in-out 1s forwards}
@keyframes cairR{0%{transform:translateY(-70vh) rotate(-6deg)}85%{transform:translateY(0) rotate(0)}100%{transform:translateY(0) scaleY(.92) scaleX(1.08)}}
@keyframes sumirR{to{background:transparent;box-shadow:none}}
@keyframes pularR{0%{transform:translate(0,0) rotate(0)}15%{transform:translate(-16px,-22px) rotate(-10deg)}30%{transform:translate(0,0)}45%{transform:translate(16px,-22px) rotate(10deg)}60%{transform:translate(0,0)}75%{transform:translate(-10px,-14px) rotate(-6deg)}100%{transform:translate(0,0)}}
:root{--font-scale:16px}html.font-small{--font-scale:14px}html.font-medium{--font-scale:16px}html.font-large{--font-scale:18px}html.font-xl{--font-scale:20px}
html{font-size:var(--font-scale);touch-action:pan-x pan-y;-ms-touch-action:pan-x pan-y;overscroll-behavior:none;-webkit-text-size-adjust:100%}
body{font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;-webkit-tap-highlight-color:transparent;padding-bottom:112px;transition:background-color .4s ease;background:radial-gradient(circle at top right,#f8fafc,#e2e8f0);background-attachment:fixed;overflow-x:hidden;word-break:break-word;touch-action:pan-x pan-y;-ms-touch-action:pan-x pan-y;overscroll-behavior:none}
.dark body{background:radial-gradient(1200px 620px at 100% 0%,#1c2a5e 0%,#0b1220 45%,#020617 100%)}
.glass{background:rgba(255,255,255,.86);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-bottom:1px solid rgba(15,23,42,.08)}
.dark .glass{background:rgba(15,23,42,.78);border-bottom:1px solid rgba(255,255,255,.08)}
.fume-menu{background:rgba(248,250,252,.86);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(15,23,42,.14);box-shadow:0 18px 40px rgba(15,23,42,.16)}
.dark .fume-menu{background:rgba(30,41,59,.78);border:1px solid rgba(148,163,184,.24);box-shadow:0 20px 44px rgba(2,6,23,.45)}
.qr-card{background:rgba(255,255,255,.94);border:1px solid rgba(15,23,42,.1);border-radius:20px;padding:14px;box-shadow:0 18px 40px rgba(15,23,42,.08)}
.dark .qr-card{background:rgba(30,41,59,.88);border-color:rgba(148,163,184,.18);box-shadow:0 20px 50px rgba(2,6,23,.4)}
.qr-panel{margin-top:10px;padding-top:10px;border-top:1px solid rgba(148,163,184,.22)}
.qr-pill{background:#e2e8f0;border:1px solid rgba(15,23,42,.12);color:#334155}
.dark .qr-pill{background:#1e263d;border-color:rgba(148,163,184,.16);color:#cbd5e1}
.qr-subbox{background:#f1f5f9;border:1px solid rgba(15,23,42,.1)}
.dark .qr-subbox{background:#0f172a;border-color:rgba(148,163,184,.16)}
.field{width:100%;background:#f8fafc;border:1px solid #cbd5e1;border-radius:.75rem;padding:0 1rem;font-size:.875rem;outline:none;height:46px;transition:all .2s;color:#0f172a;font-variant-numeric:tabular-nums}
.dark .field{background:#1e293b;border-color:#334155;color:#f8fafc}
.field:focus{border-color:#2563eb;box-shadow:0 0 0 4px rgba(37,99,235,.18);background:#fff}
.dark .field:focus{border-color:#60a5fa;background:#0f172a;color:#fff}
.lbl{font-size:.65rem;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:.05em;margin-bottom:5px;display:flex;align-items:center;justify-content:space-between}
.dark .lbl{color:#94a3b8}
.nav-item{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:54px;padding:8px 4px;color:#64748b;transition:all .25s;cursor:pointer;border:none;background:transparent}
.dark .nav-item{color:#94a3b8}
.nav-item.active{color:#2563eb;transform:translateY(-2px)}
.dark .nav-item.active{color:#60a5fa}
.nav-item.active svg{stroke-width:2.5;filter:drop-shadow(0 4px 6px rgba(99,102,241,.4))}
.scroll-x{display:flex;overflow-x:auto;gap:12px;padding-bottom:8px;scrollbar-width:none;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y}
.scroll-x::-webkit-scrollbar{display:none}
.fin-card-uniform{width:200px;min-width:200px;max-width:200px;height:126px;min-height:126px;max-height:126px;flex:0 0 200px;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;overflow:hidden;user-select:none;touch-action:manipulation}
.card-num-boost{font-size:clamp(1.05rem,1.85vw,1.25rem)!important;line-height:1.15!important;font-variant-numeric:tabular-nums;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.animate-in{animation:fadeSlideUp .22s cubic-bezier(.16,1,.3,1) forwards}
@keyframes fadeSlideUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
.money-wrap{position:relative;display:flex;align-items:center;width:100%}
.money-prefix{position:absolute;left:.85rem;top:50%;transform:translateY(-50%);pointer-events:none;z-index:2}
.num-align{font-variant-numeric:tabular-nums}
.hidden{display:none!important}
.qr-pct-fab{position:fixed;left:18px;bottom:22px;width:56px;height:56px;border-radius:9999px;border:none;background:#10b981;color:#fff;font-size:15px;font-weight:900;box-shadow:0 12px 28px rgba(16,185,129,.35);cursor:pointer;z-index:45;display:inline-flex;align-items:center;justify-content:center;transition:transform .2s ease,background .3s ease}
.qr-nav-fab{position:fixed;right:18px;bottom:22px;width:56px;height:56px;border-radius:9999px;background:#1e293b;color:#f8fafc;border:1px solid rgba(148,163,184,.25);box-shadow:0 12px 28px rgba(15,23,42,.45);cursor:pointer;z-index:45;display:inline-flex;align-items:center;justify-content:center;transition:transform .2s ease,border-color .2s ease}
html:not(.dark) .qr-nav-fab{background:#fff;color:#1e293b;border-color:rgba(15,23,42,.14);box-shadow:0 12px 28px rgba(15,23,42,.16)}
#bottom-nav{display:none}#bottom-nav.show{display:flex}
#ptr-indicator{position:fixed;top:10px;left:50%;transform:translateX(-50%) translateY(-60px);width:40px;height:40px;background:#fff;border-radius:50%;box-shadow:0 4px 12px rgba(0,0,0,.15);display:flex;align-items:center;justify-content:center;z-index:9999;transition:transform .2s ease;pointer-events:none}
#ptr-indicator svg{width:20px;height:20px;stroke:#2563eb;transition:transform .2s ease}
#ptr-indicator.active{transform:translateX(-50%) translateY(0)}
#ptr-indicator.loading svg,.ptr-spinning{animation:spin 1s linear infinite}
@keyframes spin{100%{transform:rotate(360deg)}}
#ptr-indicator{background:transparent!important;box-shadow:none!important;width:34px!important;height:34px!important;opacity:0;visibility:hidden}
#ptr-indicator.active{opacity:.45;visibility:visible}
#ptr-indicator.loading{opacity:.85;visibility:visible}
#ptr-indicator svg{stroke:#60a5fa!important;width:18px!important;height:18px!important}
.modal-scroll::-webkit-scrollbar{width:5px}
.modal-scroll::-webkit-scrollbar-track{background:transparent}
.modal-scroll::-webkit-scrollbar-thumb{background:#334155;border-radius:9999px}
.cc-physical{position:relative;overflow:hidden;box-shadow:0 12px 26px rgba(2,6,23,.38),inset 0 1px 0 rgba(255,255,255,.25)}
.cc-physical::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 85% 15%,rgba(255,255,255,.22),transparent 52%),linear-gradient(125deg,rgba(255,255,255,.08) 0%,transparent 48%,rgba(0,0,0,.18) 100%);pointer-events:none}
.cc-physical > *{position:relative;z-index:1}
#orderModal input,#orderModal select,#orderModal textarea{color-scheme:dark}
.dark input:not([type="checkbox"]):not([type="radio"]):not([type="color"]),.dark select,.dark textarea,.dark .field,.dark .money-wrap{background-color:#020617!important;color:#f8fafc!important;border-color:#334155!important;color-scheme:dark!important}
.dark .money-in{background-color:transparent!important;border:0!important;box-shadow:none!important}
.dark input:not([type="checkbox"]):not([type="radio"]):not([type="color"]):focus,.dark select:focus,.dark textarea:focus,.dark .field:focus{background-color:#000000!important;color:#ffffff!important;border-color:#3b82f6!important}
.dark input::placeholder,.dark textarea::placeholder{color:#64748b!important}
.dark option{background-color:#020617;color:#f8fafc}
#orderModal input:-webkit-autofill,#orderModal input:-webkit-autofill:hover,#orderModal input:-webkit-autofill:focus{-webkit-box-shadow:0 0 0 1000px #222d44 inset!important;-webkit-text-fill-color:#ffffff!important;caret-color:#ffffff!important;transition:background-color 5000s ease-in-out 0s}
@media print{body>:not(#detalheModal){display:none!important}#detalheModal{position:static!important;background:#fff!important;padding:0!important}#detalheModal>div{box-shadow:none!important;border:1px solid #cbd5e1!important;max-height:none!important;background:#fff!important;color:#0f172a!important}#detalheModal .no-print-recibo{display:none!important}}
:where(.flex){display:flex}:where(.inline-flex){display:inline-flex}:where(.grid){display:grid}:where(.block){display:block}
:where(.grid-cols-2){grid-template-columns:repeat(2,minmax(0,1fr))}:where(.grid-cols-3){grid-template-columns:repeat(3,minmax(0,1fr))}:where(.grid-cols-4){grid-template-columns:repeat(4,minmax(0,1fr))}
:where(.flex-col){flex-direction:column}:where(.flex-1){flex:1 1 0%}:where(.items-center){align-items:center}:where(.items-start){align-items:flex-start}:where(.justify-between){justify-content:space-between}:where(.justify-center){justify-content:center}
:where(.gap-1){gap:.25rem}:where(.gap-1\.5){gap:.375rem}:where(.gap-2){gap:.5rem}:where(.gap-2\.5){gap:.625rem}:where(.gap-3){gap:.75rem}
:where(.w-full){width:100%}:where(.max-w-md){max-width:28rem}:where(.max-w-sm){max-width:24rem}:where(.max-w-5xl){max-width:64rem;margin-left:auto;margin-right:auto}
:where(.fixed){position:fixed}:where(.sticky){position:sticky}:where(.relative){position:relative}:where(.inset-0){inset:0}:where(.top-0){top:0}:where(.bottom-0){bottom:0}:where(.z-30){z-index:30}:where(.z-40){z-index:40}:where(.z-50){z-index:50}
:where(.p-2){padding:.5rem}:where(.p-3){padding:.75rem}:where(.p-3\.5){padding:.875rem}:where(.p-4){padding:1rem}:where(.p-5){padding:1.25rem}
:where(.rounded-xl){border-radius:.75rem}:where(.rounded-2xl){border-radius:1rem}:where(.rounded-full){border-radius:9999px}
:where(.hidden){display:none}:where(.truncate){overflow:hidden;text-overflow:ellipsis;white-space:nowrap}:where(.min-w-0){min-width:0}:where(.shrink-0){flex-shrink:0}
:where(.space-y-2)>:not([hidden])~:not([hidden]){margin-top:.5rem}:where(.space-y-3)>:not([hidden])~:not([hidden]){margin-top:.75rem}:where(.space-y-4)>:not([hidden])~:not([hidden]){margin-top:1rem}
:where(.px-3){padding-left:.75rem;padding-right:.75rem}:where(.px-3\.5){padding-left:.875rem;padding-right:.875rem}:where(.px-4){padding-left:1rem;padding-right:1rem}:where(.py-2){padding-top:.5rem;padding-bottom:.5rem}:where(.py-2\.5){padding-top:.625rem;padding-bottom:.625rem}
:where(.mt-1){margin-top:.25rem}:where(.mt-2){margin-top:.5rem}:where(.mt-3){margin-top:.75rem}:where(.mt-3\.5){margin-top:.875rem}:where(.mb-2){margin-bottom:.5rem}:where(.mb-3){margin-bottom:.75rem}:where(.mb-3\.5){margin-bottom:.875rem}
:where(.text-xs){font-size:.75rem;line-height:1rem}:where(.text-sm){font-size:.875rem;line-height:1.25rem}:where(.text-base){font-size:1rem;line-height:1.5rem}:where(.text-lg){font-size:1.125rem;line-height:1.75rem}
:where(.font-bold){font-weight:700}:where(.font-extrabold){font-weight:800}:where(.font-black){font-weight:900}
:where(.text-white){color:#fff}:where(.text-slate-400){color:#94a3b8}:where(.text-emerald-500){color:#10b981}:where(.text-rose-500){color:#f43f5e}:where(.text-sky-500){color:#0ea5e9}:where(.text-orange-500){color:#f97316}
:where(.bg-slate-800){background-color:#1e293b}:where(.bg-slate-900){background-color:#0f172a}:where(.bg-blue-600){background-color:#2563eb}:where(.bg-emerald-600){background-color:#059669}
:where(.border){border-width:1px;border-style:solid}:where(.border-slate-700){border-color:#334155}:where(.overflow-hidden){overflow:hidden}:where(.overflow-y-auto){overflow-y:auto}

html,body{height:100%;overflow:hidden;overscroll-behavior-y:none}
body{height:100dvh;padding-bottom:0}
header.glass{flex:0 0 auto}
main{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
main.no-print{padding-bottom:112px}
</style>
</head>
<body class="text-slate-800 dark:text-slate-200 min-h-screen flex flex-col">
<div id="splashR"><div class="sq"><div class="s">S</div></div></div>
<script>
setTimeout(function(){
  var s = document.getElementById('splashR');
  if (s) { s.style.opacity = '0'; setTimeout(function(){ s.remove(); }, 400); }
}, 2500);
</script>
<div id="ptr-indicator"><svg viewBox="0 0 24 24" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path></svg></div>
<div id="appToast" role="status" aria-live="polite" class="hidden fixed top-20 left-1/2 -translate-x-1/2 z-[80] w-[92%] max-w-md no-print animate-in"><div id="appToastInner" class="rounded-2xl px-4 py-3 text-xs font-bold shadow-2xl border flex items-center justify-between gap-3 bg-emerald-900 text-white border-emerald-700"><span id="appToastText">Aviso</span><button type="button" onclick="hideToast()" class="text-slate-300 hover:text-white font-black px-1.5 cursor-pointer">✕</button></div></div>
<div id="appConfirmModal" role="dialog" aria-modal="true" class="hidden fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-[80] flex items-center justify-center p-4 no-print animate-in"><div class="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700 p-5 space-y-4"><div><p class="text-[10px] font-extrabold uppercase tracking-wider text-rose-500">CONFIRMAÇÃO</p><h3 id="appConfirmTitle" class="text-base font-black text-slate-900 dark:text-white mt-1">Confirmar ação?</h3><p id="appConfirmMessage" class="text-xs text-slate-500 dark:text-slate-400 mt-1 whitespace-pre-line">Deseja prosseguir?</p></div><div class="flex gap-2.5"><button type="button" onclick="resolveAppConfirm(false)" class="flex-1 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer">Cancelar</button><button type="button" id="appConfirmOkBtn" onclick="resolveAppConfirm(true)" class="flex-1 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-extrabold cursor-pointer">Confirmar</button></div></div></div>
<div id="appPromptModal" role="dialog" aria-modal="true" class="hidden fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-[85] flex items-center justify-center p-4 no-print animate-in"><div class="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700 p-5 space-y-4"><div><p class="text-[10px] font-extrabold uppercase tracking-wider text-blue-500">ENTRADA</p><h3 id="appPromptTitle" class="text-base font-black text-slate-900 dark:text-white mt-1">Informar</h3><p id="appPromptMessage" class="text-xs text-slate-500 dark:text-slate-400 mt-1 whitespace-pre-line"></p></div><input type="text" id="appPromptInput" class="field font-bold" onkeydown="if(event.key==='Enter'){event.preventDefault();resolveAppPrompt(true);}"><div class="flex gap-2.5"><button type="button" onclick="resolveAppPrompt(false)" class="flex-1 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer">Cancelar</button><button type="button" onclick="resolveAppPrompt(true)" class="flex-1 py-2.5 rounded-xl bg-brand-600 text-white text-xs font-extrabold cursor-pointer">OK</button></div></div></div>
<header class="glass sticky top-0 z-30 shadow-xs no-print">
<div class="max-w-5xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2">
<div class="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
<div class="w-10 h-10 rounded-xl bg-brand-600/15 dark:bg-brand-500/20 border border-brand-500/35 text-brand-600 dark:text-blue-300 flex items-center justify-center shrink-0"><span id="header-tab-icon-slot" class="flex items-center justify-center"></span></div>
<div class="min-w-0 flex-1 pr-1"><h1 id="header-title" class="text-xs sm:text-base font-extrabold text-slate-900 dark:text-white leading-tight truncate">Busca Rápida</h1><p id="header-subtitle" class="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 font-medium truncate">Busca · Operação · Cliente · Cartão · Despesa</p></div>
</div>
<div class="flex items-center gap-1.5 shrink-0"><div class="relative"><button type="button" id="notif-bell-btn" onclick="toggleMenu(event)" class="p-2.5 rounded-xl bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 shadow-xs border border-slate-200/70 dark:border-slate-700/80 relative cursor-pointer"><span id="notif-badge" class="hidden absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold shadow-xs num-align">0</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg></button>
<div id="menu" class="hidden fume-menu absolute right-0 mt-2 w-64 rounded-2xl py-1.5 z-50 no-print animate-in">
<div class="px-3.5 py-2 border-b border-slate-300/60 dark:border-slate-600/40 flex items-center justify-between gap-2">
<div class="min-w-0"><p class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-300/80">Perfil Ativo</p><p id="menu-user-name" class="text-xs font-bold text-slate-900 dark:text-white truncate">Meu Perfil</p></div>
<span class="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
</div>
<div class="py-1">
<button type="button" onclick="toggleNotifPanel(event)" class="w-full text-left px-3.5 py-2 text-[13px] font-semibold text-slate-800 dark:text-slate-100 hover:bg-white/60 dark:hover:bg-slate-700/50 flex items-center justify-between gap-2.5 cursor-pointer"><span class="flex items-center gap-2.5"><span>🔔</span><span>Notificações</span></span><span id="menu-notif-count" class="hidden bg-rose-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold num-align">0</span></button>
<div id="notifPanel" class="hidden px-2.5 pb-2 pt-1 border-b border-slate-300/40 dark:border-slate-600/40 space-y-2"><div class="flex items-center justify-between gap-2"><span class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Avisos</span><button type="button" onclick="event.stopPropagation();markAllNotifsRead()" class="text-[10px] font-extrabold text-sky-400 hover:underline cursor-pointer">✓ Marcar como lidas</button></div><div id="notifPanelList" class="space-y-1.5 max-h-56 overflow-y-auto modal-scroll text-xs"></div></div>
<button type="button" onclick="closeMenu();openProfileModal();" class="w-full text-left px-3.5 py-2 text-[13px] font-semibold text-slate-800 dark:text-slate-100 hover:bg-white/60 dark:hover:bg-slate-700/50 flex items-center gap-2.5 cursor-pointer"><span>👤</span><span>Perfil</span></button>
<button type="button" onclick="toggleDarkMode()" class="w-full text-left px-3.5 py-2 text-[13px] font-semibold text-slate-800 dark:text-slate-100 hover:bg-white/60 dark:hover:bg-slate-700/50 flex items-center gap-2.5 cursor-pointer"><span>🌗</span><span id="menu-theme-label">Modo Claro</span></button>
<button type="button" onclick="closeMenu();openSettingsModal();" class="w-full text-left px-3.5 py-2 text-[13px] font-semibold text-slate-800 dark:text-slate-100 hover:bg-white/60 dark:hover:bg-slate-700/50 flex items-center gap-2.5 cursor-pointer"><span>⚙</span><span>Configurações</span></button>
</div>
</div>
</div>
</div>
</div>
</header>
<main class="max-w-5xl mx-auto px-3 sm:px-4 py-3 flex-1 w-full space-y-5 no-print">
<div id="view-quick" class="max-w-[360px] mx-auto space-y-2.5 animate-in pb-24">
<section class="qr-card">
<div class="flex items-center justify-between gap-2 mb-1.5"><span class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">BUSCA RÁPIDA / LANÇAMENTO</span><span id="qrModeChip" class="hidden qr-pill text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0"></span></div>
<div class="relative flex items-center">
<input type="text" id="qrBuscaInput" placeholder="Ex: op, cli, gasto, fixa, obs, ou cartão..." autocomplete="off" oninput="handleQuickInput()" onkeydown="if(event.key==='Enter'){event.preventDefault();handleQuickInput();}" class="field h-10 text-xs sm:text-sm pr-9 font-semibold" />
<button type="button" id="qrClearBtn" onclick="clearQuickSearch()" class="hidden absolute right-2 w-6 h-6 rounded-lg qr-pill text-xs font-bold flex items-center justify-center cursor-pointer">×</button>
</div>
<div id="qrLatestObsRow" class="mt-2.5 pt-2.5 border-t border-slate-200/70 dark:border-slate-700/60 flex items-center justify-between gap-2">
<button type="button" onclick="openQuickPanel('obs')" class="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 truncate text-left cursor-pointer hover:text-brand-500"><span class="shrink-0">📝</span><span id="qrObsPreviewText" class="truncate">Sem lembretes...</span></button>
</div>
<div id="qrSearchMatches" class="hidden mt-2 pt-2 border-t border-slate-200/70 dark:border-slate-700/60 space-y-1.5 num-align"></div>
<div id="qrDynamicPanel" class="hidden qr-panel space-y-2.5">
<div class="flex items-center justify-between gap-2"><span id="qrPanelTag" class="text-[9px] font-extrabold uppercase tracking-wider text-brand-600 dark:text-blue-400">LANÇAMENTO</span><button type="button" onclick="closeQuickPanel()" class="text-[10px] font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer">Fechar</button></div>
<div id="qrTxPanel" class="hidden space-y-2">
<div><label class="lbl">Descrição</label><input type="text" id="qrTxDesc" class="field font-semibold" placeholder="Descrição..."></div>
<div class="grid grid-cols-2 gap-2"><div><label class="lbl">Valor (R$)</label><div class="money-wrap"><span class="money-prefix text-xs font-extrabold text-slate-500">R$</span><input type="text" id="qrTxVal" inputmode="decimal" placeholder="0,00" class="field pl-10 font-bold"></div></div><div><label class="lbl">Conta</label><select id="qrTxAcc" class="field font-semibold py-0"></select></div></div>
<div><label class="lbl">Forma de Pagamento</label><select id="qrTxMethod" class="field font-semibold py-0 text-xs"><option value="Pix">Pix</option><option value="Débito">Débito</option><option value="Crédito">Crédito</option><option value="Dinheiro">Dinheiro</option></select></div>
<button type="button" id="qrTxSubmitBtn" onclick="confirmQuickTx()" class="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold cursor-pointer">Registrar</button>
</div>
<div id="qrCardPanel" class="hidden space-y-2">
<div><label class="lbl">Compra no Cartão</label><input type="text" id="qrCardNote" class="field font-semibold" placeholder="Ex: Mercado"></div>
<div><label class="lbl">Valor (R$)</label><div class="money-wrap"><span class="money-prefix text-xs font-extrabold text-purple-500">R$</span><input type="text" id="qrCardVal" inputmode="decimal" placeholder="0,00" class="field pl-10 font-bold"></div></div>
<button type="button" onclick="confirmQuickCard()" class="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold cursor-pointer">Lançar no Cartão</button>
</div>
<div id="qrFixaPanel" class="hidden space-y-2">
<div><label class="lbl">Conta Fixa / Assinatura</label><input type="text" id="qrFixaDesc" class="field font-semibold" placeholder="Ex: Aluguel, Energia, Internet..."></div>
<div class="grid grid-cols-2 gap-2">
<div><label class="lbl">Valor (R$)</label><div class="money-wrap"><span class="money-prefix text-xs font-extrabold text-amber-500">R$</span><input type="text" id="qrFixaVal" inputmode="decimal" placeholder="0,00" class="field pl-10 font-bold"></div></div>
<div><label class="lbl">Vencimento</label><input type="date" id="qrFixaDate" class="field text-xs font-semibold"></div>
</div>
<div><label class="lbl">Categoria</label><select id="qrFixaCat" class="field font-semibold py-0 text-xs"><option value="Despesas Fixas">Despesas Fixas</option><option value="Aluguel">Aluguel</option><option value="Assinaturas">Assinaturas</option><option value="Saúde">Saúde</option><option value="Transporte">Transporte</option><option value="Outros">Outros</option></select></div>
<button type="button" onclick="confirmQuickFixa()" class="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold cursor-pointer">Salvar em Contas a Pagar</button>
</div>
<div id="qrObsPanel" class="hidden space-y-2"><textarea id="qrObsInput" placeholder="Escreva seu lembrete..." class="field h-20 py-2 resize-none text-xs"></textarea><button type="button" onclick="saveObs()" class="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold cursor-pointer">Salvar Lembrete</button><div id="qrObsList" class="space-y-1.5 max-h-44 overflow-y-auto"></div></div>
</div>
</section>
<div class="flex justify-center">
<section id="qrAgendaCard" class="bg-slate-900/20 dark:bg-white/[0.03] border border-slate-400/20 dark:border-white/10 rounded-full px-6 py-1 transition-all max-w-full">
<button type="button" onclick="toggleAgendaBar()" class="flex items-center justify-center gap-1.5 cursor-pointer mx-auto text-slate-500 dark:text-slate-400 hover:text-slate-200">
<span class="text-[10px] opacity-80 shrink-0">📅</span>
<span class="text-[10px] font-semibold tracking-wide shrink-0">Agenda por vencimento</span>
<span id="qrAgendaSummary" class="text-[10px] text-amber-400 font-bold"></span>
<span id="qrAgendaChevron" class="text-[9px] opacity-75 shrink-0 transition-transform">▾</span>
</button>
<div id="qrAgendaBody" class="hidden mt-2 pt-2 border-t border-slate-200/70 dark:border-slate-700/60 space-y-1.5 max-h-56 overflow-y-auto modal-scroll"></div>
</section>
</div>
</div>
<div id="view-orders" class="hidden space-y-5 animate-in">
<div class="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 num-align">
<div class="bg-white/90 dark:bg-slate-800/90 p-3.5 rounded-2xl border border-slate-200/70 dark:border-slate-700 shadow-xs min-w-0 h-24 flex flex-col justify-between"><button type="button" onclick="openOrderModal()" class="bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white px-3 py-1.5 rounded-xl text-xs font-semibold shadow-lg shadow-blue-600/20 w-max cursor-pointer transition">+ Pedido</button><h3 id="ord-count" class="card-num-boost font-black text-slate-900 dark:text-white truncate">0</h3></div>
<div class="bg-white/90 dark:bg-slate-800/90 p-3.5 rounded-2xl border border-slate-200/70 dark:border-slate-700 shadow-xs min-w-0 h-24 flex flex-col justify-between"><p class="text-[10px] font-bold uppercase text-slate-500 truncate">Investimento</p><h3 id="ord-inv" class="card-num-boost font-black text-slate-800 dark:text-slate-200 truncate">R$ 0,00</h3></div>
<div class="bg-white/90 dark:bg-slate-800/90 p-3.5 rounded-2xl border border-slate-200/70 dark:border-slate-700 shadow-xs min-w-0 h-24 flex flex-col justify-between"><p class="text-[10px] font-bold uppercase text-brand-600 truncate">Faturamento</p><h3 id="ord-fat" class="card-num-boost font-black text-brand-600 truncate">R$ 0,00</h3></div>
<div class="bg-gradient-to-br from-white/95 to-emerald-50/90 dark:from-slate-800/95 dark:to-emerald-900/30 p-3.5 rounded-2xl border border-emerald-200/70 dark:border-emerald-800/50 shadow-xs min-w-0 h-24 flex flex-col justify-between"><p class="text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-400 truncate">Lucro Líq.</p><h3 id="ord-profit" class="card-num-boost font-black text-emerald-700 dark:text-emerald-400 truncate">R$ 0,00</h3></div>
</div>
<div class="bg-white/90 dark:bg-slate-800/90 rounded-2xl border border-slate-200/70 dark:border-slate-700 shadow-xs overflow-hidden"><div class="p-3.5 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between gap-2 bg-white/50 dark:bg-slate-800/50"><h2 class="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white shrink-0">Histórico de Pedidos</h2><input type="text" id="ord-search" oninput="clearTimeout(window._ordT);window._ordT=setTimeout(renderOrders,150)" placeholder="Buscar pedido ou cliente..." class="max-w-[200px] h-9 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-2.5 text-[11px] outline-none"></div><div id="ord-list" class="divide-y divide-slate-100 dark:divide-slate-700/50 num-align"></div></div>
</div>
<div id="view-finance" class="hidden space-y-5 animate-in">
<div class="grid grid-cols-2 gap-3">
<button type="button" onclick="openFinModal()" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-md shadow-blue-500/20 flex justify-center items-center text-xs sm:text-sm cursor-pointer">+ Novo Lançamento</button>
<button type="button" onclick="openPendingModal()" class="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold py-3.5 rounded-xl shadow-md shadow-amber-500/20 flex justify-center items-center text-xs sm:text-sm cursor-pointer">Contas a Pagar</button>
</div>
<div>
<div class="flex justify-between items-center mb-2 px-1">
<h2 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Minhas Contas</h2>
<button type="button" onclick="openTransferModal()" class="text-[11px] font-bold text-brand-700 bg-brand-50 dark:bg-brand-900/30 dark:text-brand-300 px-2.5 py-1.5 rounded-lg cursor-pointer">↔️ Transferir</button>
</div>
<div class="scroll-x num-align" id="accounts-container"></div>
</div>
<div>
<div class="flex justify-between items-center mb-2 px-1">
<h2 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Cartões de Crédito</h2>
<span class="text-[10px] font-bold text-purple-600 dark:text-purple-400">1x: detalhes · 2x: histórico</span>
</div>
<div class="scroll-x num-align" id="cards-container"></div>
</div>
<div class="grid grid-cols-2 gap-3 num-align">
<div onclick="showFinanceInfo('total')" class="bg-white/90 dark:bg-slate-800/90 p-3.5 rounded-2xl border-l-4 border-blue-500 border-y border-r border-slate-200/70 dark:border-slate-700 shadow-xs flex flex-col justify-between cursor-pointer hover:shadow-md transition">
<div class="flex items-center justify-between gap-1">
<p class="text-[10px] font-bold uppercase text-blue-600 dark:text-blue-400 truncate">Valor Total</p>
<div class="flex items-center gap-1 shrink-0">
<button type="button" onclick="event.stopPropagation();showFinanceInfo('total')" title="Informações" class="text-[11px] px-1.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-700/80 cursor-pointer">ℹ️</button>
<button type="button" id="btn-patrimonio-eye" onclick="event.stopPropagation();togglePatrimonioEye()" class="text-xs px-1.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-700/80 cursor-pointer">👁️</button>
</div>
</div>
<h3 id="fin-patrimonio" class="card-num-boost font-black text-slate-900 dark:text-white truncate mt-1">R$ 0,00</h3>
</div>
<div id="fin-receber-card" onclick="openAReceberModal()" class="bg-white/90 dark:bg-slate-800/90 p-3.5 rounded-2xl border-l-4 border-amber-500 border-y border-r border-slate-200/70 dark:border-slate-700 shadow-xs flex flex-col justify-between cursor-pointer hover:shadow-md transition">
<div class="flex items-center justify-between gap-1">
<p class="text-[10px] font-bold uppercase text-amber-600 truncate">A Receber</p>
<button type="button" onclick="event.stopPropagation();showFinanceInfo('receber')" title="Informações" class="text-[11px] px-1.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-700/80 cursor-pointer shrink-0">ℹ️</button>
</div>
<h3 id="fin-receber" class="card-num-boost font-black text-amber-600 truncate mt-1">R$ 0,00</h3>
</div>
</div>
<div class="bg-white/90 dark:bg-slate-800/90 rounded-2xl border border-slate-200/70 dark:border-slate-700 shadow-xs overflow-hidden">
<div class="p-3.5 border-b border-slate-100 dark:border-slate-700 flex flex-wrap justify-between items-center gap-2 bg-white/50 dark:bg-slate-800/50">
<div>
<h2 class="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white">Extrato e Lançamentos</h2>
<p class="text-[10px] text-slate-400">Temporário · guarda 45 dias (definitivo na Admin)</p>
</div>
<div class="flex items-center gap-1.5">
<select id="fin-period" onchange="renderFinance()" class="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-2 py-1.5 text-[11px] font-semibold"><option value="30" selected>Últimos 30 dias</option><option value="45">Últimos 45 dias</option></select>
<select id="fin-filter" onchange="renderFinance()" class="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-2 py-1.5 text-[11px] font-semibold"><option value="all">Tudo</option><option value="income">Receitas</option><option value="expense">Despesas</option></select>
</div>
</div>
<div id="fin-list" class="divide-y divide-slate-100 dark:divide-slate-700/50 max-h-[420px] overflow-y-auto num-align"></div>
</div>
</div>
<div id="view-admin" class="hidden space-y-5 animate-in">
<div class="bg-white/90 dark:bg-slate-800/90 rounded-2xl border border-slate-200/70 dark:border-slate-700 shadow-xs p-4 num-align">
<div class="flex items-center justify-between gap-2 mb-3">
<div>
<p class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Conta Negócio</p>
<p id="adm-cn-mes" class="text-xs font-bold text-slate-900 dark:text-white">—</p>
</div>
<button type="button" onclick="openFechamento()" class="bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold px-3 py-2 rounded-xl shadow-md cursor-pointer">📅 Fechamento</button>
</div>
<div class="grid grid-cols-3 gap-2 text-center">
<div><p class="text-[10px] uppercase font-bold text-slate-500">Entradas</p><p id="adm-cn-ent" class="text-sm font-black text-emerald-600">R$ 0,00</p></div>
<div><p class="text-[10px] uppercase font-bold text-slate-500">Saídas</p><p id="adm-cn-sai" class="text-sm font-black text-rose-600">R$ 0,00</p></div>
<div><p class="text-[10px] uppercase font-bold text-slate-500">Resultado</p><p id="adm-cn-res" class="text-sm font-black text-slate-900 dark:text-white">R$ 0,00</p></div>
</div>
</div>
<button type="button" onclick="openBens()" class="w-full bg-white/90 dark:bg-slate-800/90 rounded-2xl border border-slate-200/70 dark:border-slate-700 shadow-xs p-3.5 flex items-center justify-between gap-2 cursor-pointer">
<div class="flex items-center gap-2.5">
<span class="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center text-lg">🏛</span>
<div class="text-left"><p class="text-xs font-extrabold text-slate-900 dark:text-white">Gerenciar Bens</p><p class="text-[10px] text-slate-500">Patrimônio · não afeta o caixa</p></div>
</div>
<span class="text-xs font-black text-emerald-600 num-align" id="adm-bens-total">R$ 0,00</span>
</button>
<div class="grid grid-cols-2 gap-2">
<button type="button" data-adm-tab="pedidos" onclick="setAdmTab('pedidos')" class="py-2.5 rounded-xl text-xs font-extrabold">Pedidos</button>
<button type="button" data-adm-tab="relatorio" onclick="setAdmTab('relatorio')" class="py-2.5 rounded-xl text-xs font-extrabold">Relatório Financeiro</button>
</div>
<div id="adm-tab-pedidos" class="space-y-3">
<div class="bg-white/90 dark:bg-slate-800/90 rounded-2xl border border-slate-200/70 dark:border-slate-700 shadow-xs overflow-hidden">
<div class="p-3.5 border-b border-slate-100 dark:border-slate-700"><h2 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Histórico de Pedidos</h2></div>
<div id="adm-historico" class="divide-y divide-slate-100 dark:divide-slate-700/50 max-h-96 overflow-y-auto num-align"></div>
</div>
<div class="bg-white/90 dark:bg-slate-800/90 rounded-2xl border border-slate-200/70 dark:border-slate-700 shadow-xs overflow-hidden">
<div class="p-3.5 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between gap-2"><h2 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Ranking de Clientes</h2><span class="text-[10px] text-slate-400">Toque p/ detalhes ou excluir</span></div>
<div id="adm-ranking" class="divide-y divide-slate-100 dark:divide-slate-700/50 max-h-96 overflow-y-auto num-align"></div>
</div>
</div>
<div id="adm-tab-relatorio" class="hidden space-y-3">
<div class="bg-white/90 dark:bg-slate-800/90 rounded-2xl border border-slate-200/70 dark:border-slate-700 shadow-xs p-4 num-align">
<div class="flex items-center justify-between gap-2 mb-3">
<p class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Investimentos</p>
<button type="button" onclick="addInvestimento()" class="text-[10px] bg-blue-600 hover:bg-blue-700 text-white font-bold px-2.5 py-1 rounded-lg cursor-pointer shrink-0">+ Investimento</button>
</div>
<div class="grid grid-cols-3 gap-2 text-center items-start">
<div><p class="text-[10px] uppercase font-bold text-slate-500">Aplicado</p><p id="adm-inv-apl" class="text-sm font-black text-slate-900 dark:text-white mt-0.5">R$ 0,00</p></div>
<div><p class="text-[10px] uppercase font-bold text-slate-500">Retornado</p><p id="adm-inv-ret" class="text-sm font-black text-emerald-600 mt-0.5">R$ 0,00</p></div>
<div><p class="text-[10px] uppercase font-bold text-slate-500">Em aberto</p><p id="adm-inv-open" class="text-sm font-black text-amber-600 mt-0.5">R$ 0,00</p></div>
</div>
<div id="adm-inv-list" class="mt-3 space-y-2"></div>
</div>
<div class="bg-white/90 dark:bg-slate-800/90 rounded-2xl border border-slate-200/70 dark:border-slate-700 shadow-xs overflow-hidden">
<div class="p-3.5 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between gap-2">
<div>
<h2 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Histórico Financeiro</h2>
<p class="text-[10px] text-slate-400">Toque em um item para abrir os detalhes</p>
</div>
<select id="adm-rel-filter" onchange="renderAdmRelatorio()" class="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-2.5 py-1.5 text-xs font-semibold"><option value="all">Tudo</option></select>
</div>
<div id="adm-rel-list" class="divide-y divide-slate-100 dark:divide-slate-700/50 max-h-[28rem] overflow-y-auto num-align"></div>
</div>
</div>
</div>
</main>
<div id="finModal" class="hidden fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in">
<div class="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700 max-h-[92vh] overflow-y-auto">
<div class="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
<h3 class="font-bold text-slate-900 dark:text-white text-sm">Novo Lançamento</h3>
<button type="button" onclick="closeModal('finModal')" class="text-slate-400 hover:text-white text-xl font-bold px-2 cursor-pointer">×</button>
</div>
<form onsubmit="saveFinTx(event)" class="p-5 space-y-3.5 num-align">
<input type="hidden" id="fType" value="expense">
<div class="grid grid-cols-2 gap-2">
<button type="button" id="btn-type-income" onclick="setFinType('income')" class="py-2.5 rounded-xl text-xs font-bold border-2 border-slate-200 dark:border-slate-700 text-slate-500 cursor-pointer">+ Receita</button>
<button type="button" id="btn-type-expense" onclick="setFinType('expense')" class="py-2.5 rounded-xl text-xs font-bold border-2 border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300 cursor-pointer">− Despesa</button>
</div>
<div><label class="lbl">Descrição</label><input type="text" id="fDesc" required placeholder="Ex: Internet..." class="field"></div>
<div><label class="lbl">Categoria</label><select id="fCategory" required class="field text-xs font-semibold"></select></div>
<div class="grid grid-cols-2 gap-3">
<div><label class="lbl">Valor (R$)</label><div class="money-wrap"><span class="money-prefix text-xs font-extrabold text-brand-600">R$</span><input type="text" id="fAmount" inputmode="decimal" required placeholder="0,00" class="field pl-10 font-bold"></div></div>
<div><label class="lbl">Data</label><input type="date" id="fDate" required class="field text-xs"></div>
</div>
<div class="grid grid-cols-2 gap-3">
<div><label class="lbl">Conta</label><select id="fAccount" class="field text-xs font-semibold"></select></div>
<div><label class="lbl">Situação</label><select id="fStatus" class="field text-xs font-semibold"><option value="paid">Pago / Recebido</option><option value="pending">Pendente</option></select></div>
</div>
<div><label class="lbl">Forma de Pagamento</label><select id="fPaymentMethod" class="field text-xs font-semibold"><option value="Pix">Pix</option><option value="Débito">Débito</option><option value="Crédito">Crédito</option><option value="Dinheiro">Dinheiro</option></select></div>
<button type="submit" class="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-md cursor-pointer">Salvar Lançamento</button>
</form>
</div>
</div>
<div id="transferModal" class="hidden fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in"><div class="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700"><div class="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50"><h3 class="font-bold text-slate-900 dark:text-white text-sm">Transferir entre Contas</h3><button type="button" onclick="closeModal('transferModal')" class="text-slate-400 hover:text-white text-xl font-bold px-2 cursor-pointer">×</button></div><form onsubmit="saveTransfer(event)" class="p-5 space-y-4 num-align"><div><label class="lbl">Origem</label><select id="tFrom" onchange="updateTransferHint()" class="field font-semibold"></select></div><p id="tTransferHint" class="hidden text-[11px] font-bold text-amber-600 bg-amber-500/10 px-3 py-2 rounded-xl">Saindo da Caixa Econômica: registra como despesa (Pró-labore / Retirada).</p><div><label class="lbl">Destino</label><select id="tTo" class="field font-semibold"></select></div><div><label class="lbl">Valor (R$)</label><div class="money-wrap"><span class="money-prefix text-xs font-extrabold text-brand-600">R$</span><input type="text" id="tAmount" inputmode="decimal" required placeholder="0,00" class="field pl-10 font-bold"></div></div><button type="submit" class="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold shadow-md cursor-pointer">Confirmar Transferência</button></form></div></div>
<div id="pendingModal" class="hidden fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in"><div class="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700"><div class="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50"><h3 class="font-bold text-slate-900 dark:text-white text-sm">Contas a Pagar</h3><button type="button" onclick="closeModal('pendingModal')" class="text-slate-400 hover:text-white text-xl font-bold px-2 cursor-pointer">×</button></div><div id="pending-list" class="p-4 space-y-2.5 max-h-[65vh] overflow-y-auto num-align"></div></div></div>
<div id="baixarModal" class="hidden fixed inset-0 bg-slate-900/80 backdrop-blur-xs z-[65] flex items-center justify-center p-4 animate-in">
<div class="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-xs shadow-2xl border border-slate-200 dark:border-slate-700 p-5 space-y-3.5 num-align">
<div class="flex justify-between items-center">
<h3 class="font-extrabold text-slate-900 dark:text-white text-sm">Baixar Conta</h3>
<button type="button" onclick="closeModal('baixarModal')" class="text-slate-400 hover:text-white text-xl font-bold cursor-pointer">×</button>
</div>
<input type="hidden" id="bxTxId">
<div class="qr-subbox rounded-xl p-3 text-xs space-y-1">
<p id="bxDesc" class="font-bold truncate">—</p>
<p class="text-slate-500">Conta: <strong id="bxAcc" class="text-slate-800 dark:text-white">—</strong></p>
<p class="text-slate-500">Valor: <strong id="bxVal" class="text-rose-500">R$ 0,00</strong></p>
</div>
<div><label class="lbl">Forma de Pagamento</label><select id="bxForma" class="field font-semibold"><option value="Pix">Pix</option><option value="Dinheiro">Dinheiro</option><option value="Débito">Débito</option><option value="Crédito">Crédito</option><option value="Boleto">Boleto</option></select></div>
<p class="text-[10px] text-slate-400">O valor sai da conta pré-cadastrada neste momento.</p>
<button type="button" onclick="confirmBaixarTx()" class="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-extrabold cursor-pointer">Confirmar Baixa</button>
</div>
</div>
<div id="tetoModal" onclick="if(event.target.id==='tetoModal')closeModal('tetoModal')" class="hidden fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in">
<div class="qr-card w-full max-w-md space-y-3.5 num-align max-h-[90vh] overflow-y-auto modal-scroll">
<div class="flex items-start justify-between gap-2">
<div>
<p class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-500">CONTROLE DE TETO · PESSOAL</p>
<h2 class="text-lg font-black text-slate-900 dark:text-white">Teto de Gasto</h2>
</div>
<div class="flex items-center gap-2">
<select id="tetoMesSel" onchange="renderTetoModal(this.value)" class="bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-800 dark:text-slate-100 cursor-pointer"></select>
<button type="button" onclick="closeModal('tetoModal')" class="w-8 h-8 rounded-xl qr-pill text-sm font-bold cursor-pointer">✕</button>
</div>
</div>
<div class="qr-subbox rounded-xl p-3 space-y-2 text-xs">
<div class="flex justify-between items-center"><span class="text-slate-500">Teto (Limite):</span><div class="flex items-center gap-1.5"><strong id="tetoLimitDisplay" class="text-slate-900 dark:text-white">R$ 3.000,00</strong><button type="button" onclick="editTetoLimit()" class="px-2 py-0.5 rounded-lg qr-pill text-[11px] cursor-pointer">✏️</button></div></div>
<div id="tetoAlertaRow" class="flex justify-between items-center"><span class="text-slate-500">Alerta em:</span><div class="flex items-center gap-1.5"><strong id="tetoAlertDisplay" class="text-slate-900 dark:text-white">R$ 1.800,00</strong><button type="button" onclick="editTetoAlerta()" class="px-2 py-0.5 rounded-lg qr-pill text-[11px] cursor-pointer">✏️</button></div></div>
<div class="flex justify-between"><span class="text-slate-500">Essencial / não marcado:</span><strong id="tetoEssencialDisplay" class="text-slate-900 dark:text-white">R$ 0,00 · 0%</strong></div>
<div class="flex justify-between"><span class="text-slate-500">Evitável marcado:</span><strong id="tetoEvitavelDisplay" class="text-amber-500">R$ 0,00 · 0%</strong></div>
<div class="flex justify-between"><span class="text-slate-500">Consumido no mês (total):</span><strong id="tetoConsumedDisplay" class="text-rose-500">R$ 0,00</strong></div>
<div class="flex justify-between"><span class="text-slate-500">Restante:</span><strong id="tetoRemDisplay" class="text-emerald-500">R$ 3.000,00</strong></div>
<div class="pt-1 space-y-1"><div class="flex justify-between text-[10px] font-bold"><span class="text-slate-400">Uso do teto (total)</span><span id="tetoPctDisplay" class="text-emerald-500">0%</span></div><div class="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden"><div id="tetoBar" class="bg-emerald-500 h-full rounded-full transition-all" style="width: 0%"></div></div></div>
</div>
<div class="qr-subbox rounded-xl p-3 space-y-2.5 text-xs">
<div class="flex items-center justify-between"><p class="text-[10px] font-extrabold uppercase tracking-wider text-blue-500">Gráfico de Consumo Pessoal</p><span id="tetoChartCount" class="text-[10px] font-bold text-slate-400">0 gasto(s)</span></div>
<div id="tetoChartBars" class="space-y-2"></div>
</div>
<div class="qr-subbox rounded-xl p-3 space-y-2 text-xs">
<p class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Detalhamento (só consumo pessoal)</p>
<div id="tetoTxList" class="space-y-1.5 max-h-48 overflow-y-auto modal-scroll"></div>
</div>
</div>
</div>
<div id="cardModal" onclick="if(event.target.id==='cardModal')closeModal('cardModal')" class="hidden fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in">
<div class="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700 p-5 space-y-4 num-align">
<div class="flex justify-between items-center"><h3 id="cardModalTitle" class="font-extrabold text-slate-900 dark:text-white text-sm">Cartão</h3><button type="button" onclick="closeModal('cardModal')" class="text-slate-400 hover:text-white text-xl font-bold cursor-pointer">×</button></div>
<input type="hidden" id="cardEditId">
<div class="qr-subbox rounded-xl p-3 text-xs space-y-1.5">
<div class="flex justify-between"><span class="text-slate-500">Limite:</span><strong id="cardDetLimit">R$ 0,00</strong></div>
<div class="flex justify-between"><span class="text-slate-500">Vencimento:</span><strong id="cardDetDue">Dia 10</strong></div>
<div class="flex justify-between"><span class="text-slate-500">Fatura Atual:</span><strong id="cardDetBill" class="text-purple-500">R$ 0,00</strong></div>
<div class="flex justify-between"><span class="text-slate-500">Disponível:</span><strong id="cardDetAvail" class="text-emerald-500">R$ 0,00</strong></div>
</div>
<div class="space-y-2">
<label class="lbl">Valor a Pagar (R$)</label>
<div class="money-wrap"><span class="money-prefix text-xs font-extrabold text-purple-500">R$</span><input type="text" id="cardPayVal" inputmode="decimal" placeholder="0,00" class="field pl-10 font-bold text-purple-500"></div>
<label class="lbl">Pagar Fatura usando qual conta?</label>
<select id="cardPayAcc" class="field font-semibold"></select>
<label class="flex items-center gap-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300 cursor-pointer pt-1"><input type="checkbox" id="cardPayInherited" class="rounded accent-purple-600"><span>Fatura herdada (veio de antes do sistema)</span></label>
<button type="button" onclick="payCardBill()" class="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold cursor-pointer">💳 Pagar Fatura</button>
</div>
</div>
</div>
<div id="editCardModal" class="hidden fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in">
<div class="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
<div class="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50"><h3 class="font-bold text-slate-900 dark:text-white text-sm">Ajustar Cartão</h3><button type="button" onclick="closeModal('editCardModal')" class="text-slate-400 hover:text-white text-xl font-bold px-2 cursor-pointer">×</button></div>
<form onsubmit="saveEditCard(event)" class="p-5 space-y-3.5 num-align">
<input type="hidden" id="ecId">
<div><label class="lbl">Cartão <span class="text-[9px] font-normal normal-case text-slate-400">nome fixo</span></label><input type="text" id="ecName" readonly class="field font-bold opacity-75 cursor-not-allowed"></div>
<div class="grid grid-cols-2 gap-3"><div><label class="lbl">Limite (R$)</label><input type="text" id="ecLimit" inputmode="decimal" required class="field font-bold"></div><div><label class="lbl">Vencimento (1 a 31)</label><input type="number" id="ecDue" min="1" max="31" required class="field font-bold"></div></div>
<div><label class="lbl">Fatura Atual (R$) <span class="text-[9px] font-normal normal-case text-slate-400">fatura herdada</span></label><div class="money-wrap"><span class="money-prefix text-xs font-extrabold text-purple-500">R$</span><input type="text" id="ecBill" inputmode="decimal" required class="field pl-10 font-bold text-purple-500"></div></div>
<button type="submit" class="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold shadow-md cursor-pointer">Salvar</button>
</form>
</div>
</div>
<div id="cardHistoryModal" class="hidden fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in">
<div class="bg-white dark:bg-slate-800 w-full max-w-sm rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-5 space-y-3 max-h-[85vh] overflow-y-auto num-align">
<div class="flex justify-between items-center">
<div><p class="text-[10px] font-extrabold uppercase tracking-wider text-purple-500">HISTÓRICO DE COMPRAS</p><h3 id="chTitle" class="font-extrabold text-slate-900 dark:text-white text-sm">Cartão</h3></div>
<button type="button" onclick="closeModal('cardHistoryModal')" class="w-8 h-8 rounded-xl qr-pill text-sm font-bold cursor-pointer">✕</button>
</div>
<div id="chBody" class="space-y-2"></div>
<button type="button" onclick="closeModal('cardHistoryModal')" class="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-xs font-bold cursor-pointer">Fechar</button>
</div>
</div>
<div id="accountStatementModal" class="hidden fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in">
<div class="bg-white dark:bg-slate-800 w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-5 space-y-3.5 max-h-[88vh] overflow-y-auto num-align">
<div class="flex justify-between items-center">
<div><p class="text-[10px] font-extrabold uppercase tracking-wider text-blue-500">EXTRATO DA CONTA</p><h3 id="asTitle" class="font-extrabold text-slate-900 dark:text-white text-base">Conta</h3></div>
<button type="button" onclick="closeModal('accountStatementModal')" class="w-8 h-8 rounded-xl qr-pill text-sm font-bold cursor-pointer">✕</button>
</div>
<div class="qr-subbox rounded-xl p-3 space-y-2">
<div class="flex justify-between items-center"><span class="text-xs text-slate-500">Saldo atual</span><strong id="asBalance" class="text-base font-black text-slate-900 dark:text-white">R$ 0,00</strong></div>
<div class="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 dark:border-slate-700 text-xs"><div><span class="text-slate-500 block text-[10px] font-bold uppercase">Entradas (+)</span><strong id="asInTotal" class="text-emerald-600 font-black">R$ 0,00</strong></div><div class="text-right"><span class="text-slate-500 block text-[10px] font-bold uppercase">Saídas (−)</span><strong id="asOutTotal" class="text-rose-600 font-black">R$ 0,00</strong></div></div>
</div>
<div class="space-y-1.5"><p class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600">Entradas (+)</p><div id="asInList" class="space-y-1 max-h-40 overflow-y-auto"></div></div>
<div class="space-y-1.5"><p class="text-[10px] font-extrabold uppercase tracking-wider text-rose-600">Saídas (−)</p><div id="asOutList" class="space-y-1 max-h-40 overflow-y-auto"></div></div>
<button type="button" onclick="closeModal('accountStatementModal')" class="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer">Fechar</button>
</div>
</div>
<div id="colorModal" class="hidden fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in">
<div class="bg-white dark:bg-slate-800 w-full max-w-sm rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-5 space-y-4 max-h-[88vh] overflow-y-auto">
<div class="flex justify-between items-center"><div><p class="text-[10px] font-extrabold uppercase tracking-wider text-blue-500">PERSONALIZAR COR</p><h3 id="cmTitle" class="font-extrabold text-slate-900 dark:text-white text-sm">Card</h3></div><button type="button" onclick="closeModal('colorModal')" class="w-8 h-8 rounded-xl qr-pill text-sm font-bold cursor-pointer">✕</button></div>
<div class="qr-subbox rounded-xl p-3 space-y-2"><label class="lbl">Cor livre</label><div class="flex items-center gap-2"><input type="color" id="cmFreeColor" value="#4f46e5" class="w-12 h-10 rounded-lg border-0 bg-transparent cursor-pointer"><button type="button" onclick="applyFreeColor()" class="flex-1 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-extrabold cursor-pointer">Aplicar Cor Livre</button></div></div>
<div class="space-y-2"><p class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Instituições e Bandeiras</p><div id="cmPresets" class="grid grid-cols-3 gap-2"></div></div>
<div class="flex gap-2 pt-1"><button type="button" onclick="resetCardColor()" class="flex-1 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold cursor-pointer">Padrão</button><button type="button" onclick="closeModal('colorModal')" class="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold cursor-pointer">Concluir</button></div>
</div>
</div>
<div id="deleteTxModal" class="hidden fixed inset-0 bg-slate-900/80 backdrop-blur-xs z-[75] flex items-center justify-center p-4 animate-in">
<div class="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-sm shadow-2xl border border-slate-200 dark:border-slate-700 p-5 space-y-3.5 num-align">
<div><p class="text-[10px] font-extrabold uppercase tracking-wider text-rose-500">EXCLUSÃO</p><h3 id="dtxTitle" class="text-sm font-black text-slate-900 dark:text-white mt-0.5">Excluir lançamento?</h3><p id="dtxImpact" class="text-xs text-slate-500 dark:text-slate-300 mt-2 qr-subbox rounded-xl p-2.5"></p></div>
<input type="hidden" id="dtxId">
<div><label class="lbl">Digite <span class="text-rose-500">EXCLUIR</span> para confirmar</label><input type="text" id="dtxConfirmInput" placeholder="EXCLUIR" class="field font-extrabold uppercase"></div>
<div class="flex gap-2"><button type="button" onclick="closeModal('deleteTxModal')" class="flex-1 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-xs font-bold cursor-pointer">Cancelar</button><button type="button" onclick="confirmDeleteTx()" class="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold cursor-pointer">Excluir</button></div>
</div>
</div>
<div id="groupTxModal" class="hidden fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-[60] flex items-center justify-center p-4 animate-in">
<div class="bg-white dark:bg-slate-800 w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-5 space-y-3 max-h-[85vh] overflow-y-auto num-align">
<div class="flex justify-between items-center"><div><p id="gtxSub" class="text-[10px] font-extrabold uppercase tracking-wider text-blue-500">DETALHES DO GRUPO</p><h3 id="gtxTitle" class="font-extrabold text-slate-900 dark:text-white text-sm">Lançamentos</h3></div><button type="button" onclick="closeModal('groupTxModal')" class="w-8 h-8 rounded-xl qr-pill text-sm font-bold cursor-pointer">✕</button></div>
<div id="gtxList" class="divide-y divide-slate-100 dark:divide-slate-700/50"></div>
<button type="button" onclick="closeModal('groupTxModal')" class="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-xs font-bold cursor-pointer">Fechar</button>
</div>
</div>
<div id="editBalanceModal" class="hidden fixed inset-0 bg-slate-900/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in"><div class="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700"><div class="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50"><h3 id="editBalTitle" class="font-bold text-slate-900 dark:text-white text-sm">Ajustar Saldo</h3><button type="button" onclick="closeModal('editBalanceModal')" class="text-slate-400 hover:text-white text-xl font-bold px-2 cursor-pointer">×</button></div><form onsubmit="saveEditBalance(event)" class="p-5 space-y-4 num-align"><input type="hidden" id="editBalAccId"><div class="bg-slate-50 dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700 flex justify-between items-center text-xs"><span class="text-slate-500 font-bold">Saldo Atual:</span><strong id="editBalCurrent" class="text-slate-900 dark:text-white">R$ 0,00</strong></div><div><label class="lbl">Novo Saldo (R$)</label><div class="money-wrap"><span class="money-prefix text-xs font-extrabold text-emerald-600">R$</span><input type="text" id="editBalNew" inputmode="decimal" required class="field pl-11 font-bold text-emerald-600"></div></div><button type="submit" class="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold shadow-md cursor-pointer">Salvar Saldo</button></form></div></div>
<div id="orderModal" onclick="if(event.target.id==='orderModal')closeModal('orderModal')" class="hidden fixed inset-0 bg-slate-950/80 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-4 animate-in">
<div class="w-full max-w-md bg-[#111827] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh] text-slate-100">
<div class="px-4 py-3.5 border-b border-slate-800 flex items-start justify-between gap-3 bg-[#131b2e] shrink-0">
<div><span class="text-[11px] font-semibold tracking-wider uppercase text-blue-400 block">Conta Travada: Caixa Econômica</span><div class="flex items-center gap-2 mt-0.5 flex-wrap"><h3 id="orderModalTitle" class="text-base sm:text-lg font-bold text-white leading-tight">Cadastro do Pedido</h3><span id="oStatusBadge" class="text-[10px] font-medium px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 whitespace-nowrap">Nasce EM ABERTO</span></div></div>
<button type="button" onclick="closeModal('orderModal')" aria-label="Fechar" class="w-8 h-8 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition shrink-0 cursor-pointer">✕</button>
</div>
<form id="orderForm" onsubmit="saveOrder(event)" class="p-4 space-y-3.5 overflow-y-auto modal-scroll flex-1 num-align">
<input type="hidden" id="oEditId">
<section class="bg-[#182135] border border-slate-800 rounded-xl p-3.5 space-y-2.5">
<div class="flex items-center justify-between gap-2"><span class="text-xs font-bold tracking-wider uppercase text-blue-400">1. Cliente</span><span class="text-[11px] text-slate-400">Chave única</span></div>
<div><label for="oCliente" class="block text-[11px] font-semibold uppercase tracking-wide text-slate-300 mb-1">Nome do Cliente <span class="text-rose-400">*</span></label><input id="oCliente" type="text" list="clientesDatalist" required placeholder="Nome exato (se vazio no ranking = Cliente)" class="w-full px-3.5 py-2.5 rounded-xl bg-[#222d44] border border-slate-700/80 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition" /><datalist id="clientesDatalist"></datalist></div>
</section>
<section class="bg-[#182135] border border-slate-800 rounded-xl p-3.5 space-y-3">
<div class="flex items-center justify-between gap-2"><span class="text-xs font-bold tracking-wider uppercase text-blue-400">2. Valores</span><span id="oTotalPreview" class="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full whitespace-nowrap">A Receber: R$ 0,00</span></div>
<div class="space-y-2.5">
<div><label for="oUSD" class="block text-[11px] font-semibold uppercase text-slate-300 mb-1">1. Valor Bruto da Mercadoria (US$)</label><input id="oUSD" type="number" step="0.01" min="0" inputmode="decimal" placeholder="0,00" oninput="previewOrder()" class="w-full px-3.5 py-2.5 rounded-xl bg-[#222d44] border border-slate-700/80 text-sm text-white focus:outline-none focus:border-blue-500" /></div>
<div><label for="oCot" class="block text-[11px] font-semibold uppercase text-slate-300 mb-1">2. Cotação do Dólar (R$)</label><input id="oCot" type="number" step="0.01" min="0" inputmode="decimal" placeholder="Ex: 5,80" oninput="previewOrder()" class="w-full px-3.5 py-2.5 rounded-xl bg-[#222d44] border border-slate-700/80 text-sm text-white focus:outline-none focus:border-blue-500" /></div>
<div><label for="oValorBrl" class="block text-[11px] font-semibold uppercase text-slate-400 mb-1">3. Custo / Bruto em Real (R$)</label><input id="oValorBrl" type="text" readonly value="R$ 0,00" class="w-full px-3.5 py-2.5 rounded-xl bg-[#161e30] border border-slate-700/60 text-sm text-slate-200 font-semibold cursor-default focus:outline-none" /></div>
<div class="grid grid-cols-2 gap-2.5"><div><label for="oMargem" class="block text-[11px] font-semibold uppercase text-slate-300 mb-1">4. Margem (%)</label><input id="oMargem" type="number" step="0.1" min="0" inputmode="decimal" placeholder="Ex: 25" oninput="previewOrder()" class="w-full px-3.5 py-2.5 rounded-xl bg-[#222d44] border border-slate-700/80 text-sm text-white focus:outline-none focus:border-blue-500" /></div><div><label for="oTotalFinal" class="block text-[11px] font-semibold uppercase text-blue-300 mb-1">A Receber (R$)</label><input id="oTotalFinal" type="text" readonly value="R$ 0,00" class="w-full px-3.5 py-2.5 rounded-xl bg-blue-950/35 border border-blue-500/35 text-sm text-blue-200 font-semibold cursor-default focus:outline-none" /></div></div>
<div><div class="flex items-center justify-between mb-1"><label for="oFrete" class="text-[11px] font-semibold uppercase text-slate-300">5. Frete Previsto / Orçamento (R$)</label><span class="text-[10px] text-slate-400">Não entra na conta</span></div><input id="oFrete" type="number" step="0.01" min="0" inputmode="decimal" placeholder="0,00" oninput="previewOrder()" class="w-full px-3.5 py-2.5 rounded-xl bg-[#222d44] border border-slate-700/80 text-sm text-white focus:outline-none focus:border-blue-500" /></div>
</div>
</section>
<section class="bg-[#182135] border border-slate-800 rounded-xl p-3.5 space-y-3">
<div class="flex items-center justify-between gap-2"><span class="text-xs font-bold tracking-wider uppercase text-blue-400">3. Frete em Trechos & Diretrizes</span><span class="text-[10px] text-slate-400">Caixa Econômica</span></div>
<div class="p-2.5 rounded-xl bg-[#131b2e] border border-slate-700/70 space-y-2">
<div class="grid grid-cols-2 gap-2"><div><label for="oTrechoValor" class="block text-[10px] font-semibold uppercase text-slate-300 mb-1">Valor Trecho (R$)</label><input id="oTrechoValor" type="number" step="0.01" min="0" inputmode="decimal" placeholder="0.00" class="w-full px-2.5 py-1.5 rounded-lg bg-[#222d44] border border-slate-700 text-xs text-white focus:outline-none focus:border-blue-500" /></div><div><label for="oTrechoData" class="block text-[10px] font-semibold uppercase text-slate-300 mb-1">Data</label><input id="oTrechoData" type="date" class="w-full px-2.5 py-1.5 rounded-lg bg-[#222d44] border border-slate-700 text-xs text-white focus:outline-none focus:border-blue-500" /></div></div>
<div class="grid grid-cols-2 gap-2"><div><label for="oTrechoForma" class="block text-[10px] font-semibold uppercase text-slate-300 mb-1">Forma</label><select id="oTrechoForma" class="w-full px-2.5 py-1.5 rounded-lg bg-[#222d44] border border-slate-700 text-xs text-white focus:outline-none focus:border-blue-500"><option value="Pix" selected>Pix</option><option value="Dinheiro">Dinheiro</option><option value="Débito">Débito</option><option value="Crédito">Crédito</option></select></div><div><label for="oTrechoPagador" class="block text-[10px] font-semibold uppercase text-slate-300 mb-1">Quem Pagou</label><select id="oTrechoPagador" class="w-full px-2.5 py-1.5 rounded-lg bg-[#222d44] border border-slate-700 text-xs text-white focus:outline-none focus:border-blue-500"><option value="Empresa" selected>Empresa (sai da Caixa)</option><option value="Cliente">Cliente (abate · não sai)</option></select></div></div>
<button type="button" onclick="addFormTrecho()" class="w-full py-2 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/40 text-blue-200 text-xs font-semibold transition cursor-pointer">+ Adicionar Trecho de Frete</button>
<div id="oTrechosList" class="space-y-1.5 pt-1"></div>
</div>
<div class="grid grid-cols-2 gap-2"><div><label for="oFormaPag" class="block text-[10px] font-semibold uppercase text-slate-300 mb-1">Pagamento Pedido</label><select id="oFormaPag" onchange="previewOrder()" class="w-full px-3 py-2 rounded-xl bg-[#222d44] border border-slate-700/80 text-sm text-white focus:outline-none focus:border-blue-500"><option value="Pix" selected>Pix</option><option value="Dinheiro">Dinheiro</option><option value="Débito">Débito</option><option value="Crédito">Crédito</option></select></div><div><label for="oStatusFrete" class="block text-[10px] font-semibold uppercase text-slate-300 mb-1">Status do Frete</label><select id="oStatusFrete" onchange="onFreightStatusChange()" class="w-full px-3 py-2 rounded-xl bg-[#222d44] border border-slate-700/80 text-sm text-white focus:outline-none focus:border-blue-500"><option value="Pendente" selected>Pendente</option><option value="Pago (Empresa)">Pago (Empresa)</option><option value="Pago pelo Cliente">Pago pelo Cliente</option><option value="Isento">Isento</option></select></div></div>
<div class="space-y-2 pt-1 border-t border-slate-700/60">
<label class="flex items-center justify-between gap-3 cursor-pointer select-none"><span class="text-sm text-slate-200">Adiantei a Mercadoria? <span class="text-xs text-slate-400">(sai da Caixa)</span></span><input id="oAdiantouMerc" type="checkbox" onchange="previewOrder()" class="w-4 h-4 rounded border-slate-600 bg-slate-800 text-blue-500 focus:ring-blue-500" /></label>
<label class="flex items-center justify-between gap-3 cursor-pointer select-none"><span class="text-sm text-slate-200">Frete Pago pelo Cliente? <span class="text-xs text-slate-400">(lucro integral)</span></span><input id="oFretePagoCliente" type="checkbox" onchange="onFreteClienteCheckChange()" class="w-4 h-4 rounded border-slate-600 bg-slate-800 text-emerald-500 focus:ring-emerald-500" /></label>
<label class="flex items-center justify-between gap-3 cursor-pointer select-none"><span class="text-sm text-slate-200">Lançar Pedido no Financeiro?</span><input id="oSyncFin" type="checkbox" checked onchange="previewOrder()" class="w-4 h-4 rounded border-slate-600 bg-slate-800 text-blue-500 focus:ring-blue-500" /></label>
</div>
<div class="rounded-xl bg-[#111827] border border-slate-700/70 p-3 space-y-2 text-xs">
<div class="flex items-center justify-between gap-2 text-slate-300"><span>Custo (<span id="oDescUsd">US$ 0,00</span> × <span id="oDescRate">0,00</span>)</span><span id="oPrevCusto" class="font-medium text-white shrink-0">R$ 0,00</span></div>
<div class="flex items-center justify-between gap-2 text-slate-300"><span>Margem (<span id="oDescMargemPct">0</span>%)</span><span id="oPrevMargem" class="font-medium text-blue-300 shrink-0">+ R$ 0,00</span></div>
<div class="flex items-center justify-between gap-2 text-slate-400"><span>Frete Previsto <span class="text-[10px]">(apenas orçamento)</span></span><span id="oDescFreteOrc" class="shrink-0">R$ 0,00</span></div>
<div class="flex items-center justify-between gap-2 text-amber-300"><span>Frete Adiantado (Caixa) <span class="text-[10px] text-slate-400">(<span id="oDescEmpCli">R$ 0,00 − R$ 0,00</span>)</span></span><span id="oPrevFreteLiq" class="font-medium shrink-0">R$ 0,00</span></div>
<div class="pt-2 border-t border-slate-800 space-y-1.5"><div class="flex items-center justify-between gap-2"><span id="oLabelAReceber" class="font-semibold text-blue-200">Cobrança / Caixa (Só Margem)</span><span id="oPrevFat" class="font-bold text-sm text-blue-300 shrink-0">R$ 0,00</span></div><div class="flex items-center justify-between gap-2"><span class="font-semibold text-slate-200">Lucro Real (Margem − Frete · Histórico)</span><span id="oPrevLucro" class="font-bold text-sm text-emerald-400 shrink-0">R$ 0,00</span></div></div>
<p class="text-[10px] text-slate-400 leading-snug">Ao finalizar em <strong>Receber</strong>, entra na Caixa o bruto da cobrança e o histórico registra o <strong>Lucro Real</strong> (já abatendo o frete adiantado).</p>
<div id="oDescBadges" class="pt-1 flex flex-wrap gap-1.5"></div>
</div>
</section>
<section class="bg-[#182135] border border-slate-800 rounded-xl p-3.5 space-y-2.5">
<div class="flex items-center justify-between"><span class="text-xs font-bold tracking-wider uppercase text-blue-400">4. Cidades & Saída</span><span class="text-[11px] text-slate-400">Mês = Saída</span></div>
<div><label for="oSaida" class="block text-[11px] font-semibold uppercase text-slate-300 mb-1">Data de Saída (Mês do Pedido)</label><input id="oSaida" type="date" class="w-full px-3.5 py-2 rounded-xl bg-[#222d44] border border-slate-700/80 text-sm text-white focus:outline-none focus:border-blue-500" /></div>
<div><label for="oOrigem" class="block text-[11px] font-semibold uppercase text-slate-300 mb-1">Cidade de Origem (Postado)</label><input id="oOrigem" type="text" placeholder="Ex: Ciudad del Este" class="w-full px-3.5 py-2 rounded-xl bg-[#222d44] border border-slate-700/80 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-500" /></div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5"><div><label for="oCidade1" class="block text-[11px] font-semibold uppercase text-slate-300 mb-1">Em Trânsito</label><input id="oCidade1" type="text" placeholder="Ex: Foz do Iguaçu" class="w-full px-3.5 py-2 rounded-xl bg-[#222d44] border border-slate-700/80 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-500" /></div><div><label for="oCidadeEntrega" class="block text-[11px] font-semibold uppercase text-slate-300 mb-1">Cidade de Destino</label><input id="oCidadeEntrega" type="text" placeholder="Ex: São Paulo SP" class="w-full px-3.5 py-2 rounded-xl bg-[#222d44] border border-slate-700/80 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-500" /></div></div>
</section>
</form>
<div class="px-4 py-3 border-t border-slate-800 bg-[#131b2e] shrink-0">
<div class="flex items-center gap-3"><button type="button" onclick="closeModal('orderModal')" class="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold transition whitespace-nowrap cursor-pointer">Cancelar</button><button id="oSaveBtn" type="submit" form="orderForm" class="flex-1 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-[0.99] text-white text-sm font-semibold shadow-lg shadow-blue-600/20 transition whitespace-nowrap cursor-pointer">Salvar Pedido (Em Aberto)</button></div>
<p class="mt-2 text-[11px] text-center text-slate-400">Nasce em A Receber · Finaliza só no botão <strong>Receber</strong> quando entregue e pago.</p>
</div>
</div>
</div>
<div id="profileModal" class="hidden fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in"><div class="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700"><div class="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50"><h3 class="font-bold text-slate-900 dark:text-white text-sm">Configurar Perfil</h3><button type="button" onclick="closeModal('profileModal')" class="text-slate-400 hover:text-white text-xl font-bold px-2 cursor-pointer">×</button></div><form onsubmit="saveProfile(event)" class="p-5 space-y-4"><div><label class="lbl">Nome / Apelido</label><input type="text" id="pName" required placeholder="Seu Nome" class="field"></div><button type="submit" class="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-bold cursor-pointer">Salvar Perfil</button></form></div></div>
<div id="fechamentoModal" class="hidden fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in">
<div class="bg-white dark:bg-slate-800 w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 max-h-[90vh] overflow-y-auto modal-scroll" style="overscroll-behavior:contain">
<div class="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50 sticky top-0 z-10"><h3 class="font-extrabold text-slate-900 dark:text-white text-sm">Fechamento</h3><button type="button" onclick="closeModal('fechamentoModal')" class="text-slate-400 hover:text-slate-800 dark:hover:text-white text-xl font-bold px-2 cursor-pointer">×</button></div>
<div class="p-4 space-y-3"><input type="month" id="fechMesSel" onchange="desenhaFechamento()" class="field font-bold"><div id="fechBody"></div></div>
</div>
</div>
<div id="settingsModal" class="hidden fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in">
<div class="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
<div class="p-4 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50"><h3 class="font-bold text-slate-900 dark:text-white text-sm">⚙ Configurações</h3><button type="button" onclick="closeModal('settingsModal')" class="text-slate-400 hover:text-white text-xl font-bold px-2 cursor-pointer">×</button></div>
<div class="p-4 space-y-2 num-align">
<label class="block w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700/60 text-slate-800 dark:text-slate-200 text-xs font-bold cursor-pointer">📥 Importar<input type="file" accept=".json" onchange="importJSON(event);closeModal('settingsModal')" class="hidden"></label>
<button type="button" onclick="exportJSON();closeModal('settingsModal')" class="w-full text-left px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700/60 text-slate-800 dark:text-slate-200 text-xs font-bold cursor-pointer">📤 Exportar</button>
<button type="button" onclick="baixarRelatorioIA();closeModal('settingsModal')" class="w-full text-left px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700/60 text-slate-800 dark:text-slate-200 text-xs font-bold cursor-pointer">📄 Baixar relatório</button>
<button type="button" onclick="saveHTML()" class="w-full text-left px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700/60 text-slate-800 dark:text-slate-200 text-xs font-bold cursor-pointer">💾 Salvar HTML</button>
<div class="pt-2 border-t border-slate-200 dark:border-slate-700">
<p class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">Escala de Fonte</p>
<div class="grid grid-cols-4 gap-1"><button type="button" onclick="setFontScale('small')" data-font-btn="small" class="py-1.5 rounded-lg text-[11px] font-bold border border-slate-300 dark:border-slate-600 cursor-pointer">A-</button><button type="button" onclick="setFontScale('medium')" data-font-btn="medium" class="py-1.5 rounded-lg text-[11px] font-bold border border-slate-300 dark:border-slate-600 cursor-pointer">A</button><button type="button" onclick="setFontScale('large')" data-font-btn="large" class="py-1.5 rounded-lg text-[11px] font-bold border border-slate-300 dark:border-slate-600 cursor-pointer">A+</button><button type="button" onclick="setFontScale('xl')" data-font-btn="xl" class="py-1.5 rounded-lg text-[11px] font-bold border border-slate-300 dark:border-slate-600 cursor-pointer">A++</button></div>
</div>
<div class="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-1.5">
<p class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Notificação e Escuta (Tasker)</p>
<div class="p-3 rounded-xl bg-slate-100 dark:bg-slate-700/60 space-y-2.5"><div class="flex items-center justify-between gap-2"><p id="settings-escuta-status" class="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">Escuta ligada</p><p id="settings-rules-count" class="text-[10px] text-slate-500 dark:text-slate-400">0 regra(s)</p></div><div class="grid grid-cols-2 gap-2"><button type="button" onclick="syncNowFromSettings()" class="w-full py-2 rounded-xl text-xs font-extrabold bg-blue-600 hover:bg-blue-700 text-white cursor-pointer flex items-center justify-center gap-1">🔄 Sincronizar</button><button type="button" id="settings-escuta-btn" onclick="toggleEscuta(true)" class="w-full py-2 rounded-xl text-xs font-extrabold bg-rose-500/15 text-rose-600 dark:text-rose-400 cursor-pointer flex items-center justify-center">Silenciar</button></div></div>
</div>
<div class="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-2">
<button type="button" onclick="resetAllData()" class="w-full text-left px-3.5 py-2.5 rounded-xl text-rose-600 dark:text-rose-400 text-xs font-extrabold hover:bg-rose-500/10 cursor-pointer">🧨 Zerar Tudo (senha)</button>
</div>
</div>
</div>
</div>
<div id="clientHistModal" onclick="if(event.target.id==='clientHistModal')this.classList.add('hidden')" class="hidden fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-50 flex items-center justify-center p-4 no-print animate-in"><div class="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-sm shadow-2xl border border-slate-200 dark:border-slate-700 p-5 space-y-3 num-align max-h-[90vh] overflow-y-auto"><div class="flex justify-between items-center"><h3 id="clientHistTitle" class="font-extrabold text-slate-900 dark:text-white text-sm truncate">Cliente</h3><button type="button" onclick="document.getElementById('clientHistModal').classList.add('hidden')" class="text-slate-400 text-xl font-bold px-1 cursor-pointer">×</button></div><div id="clientHistBody" class="space-y-1.5 text-xs"></div></div></div>
<div id="detalheModal" onclick="if(event.target.id==='detalheModal')this.classList.add('hidden')" class="hidden fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-[70] flex items-center justify-center p-4 no-print animate-in"><div class="bg-white dark:bg-slate-800 w-full max-w-sm rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-5 space-y-3 max-h-[88vh] overflow-y-auto"><div class="flex justify-between items-center no-print-recibo"><div class="min-w-0"><h3 id="detTitle" class="font-extrabold text-slate-900 dark:text-white text-sm truncate">Detalhe</h3><p id="detSub" class="text-[10px] text-slate-500"></p></div><button type="button" onclick="document.getElementById('detalheModal').classList.add('hidden')" class="w-8 h-8 rounded-xl qr-pill text-sm font-bold cursor-pointer shrink-0">✕</button></div><div id="detBody" class="space-y-2 num-align"></div></div></div>
<div id="bensModal" onclick="if(event.target.id==='bensModal')this.classList.add('hidden')" class="hidden fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-[60] flex items-center justify-center p-4 no-print animate-in"><div id="bensModalContent" class="bg-white dark:bg-slate-800 w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-4 max-h-[88vh] overflow-y-auto space-y-3"></div></div>
<div id="catModal" onclick="if(event.target.id==='catModal')this.classList.add('hidden')" class="hidden fixed inset-0 bg-slate-900/75 backdrop-blur-xs z-[70] flex items-center justify-center p-4 no-print animate-in"><div id="catModalContent" class="bg-white dark:bg-slate-800 w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-4 max-h-[85vh] overflow-y-auto space-y-2.5"></div></div>
<nav id="bottom-nav" class="glass fixed bottom-0 w-full z-40 shadow-[0_-10px_30px_-10px_rgba(0,0,0,0.08)] no-print">
<div class="w-full flex justify-around px-1">
<button type="button" onclick="switchTab('quick')" class="nav-item active" id="nav-btn-quick"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg><span class="text-[10px] mt-1 font-bold uppercase tracking-wide whitespace-nowrap">Busca</span></button>
<button type="button" onclick="switchTab('finance')" class="nav-item" id="nav-btn-finance"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg><span class="text-[10px] mt-1 font-bold uppercase tracking-wide whitespace-nowrap">Finanças</span></button>
<button type="button" onclick="switchTab('orders')" class="nav-item" id="nav-btn-orders"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg><span class="text-[10px] mt-1 font-bold uppercase tracking-wide whitespace-nowrap">Pedidos</span></button>
<button type="button" onclick="switchTab('admin')" class="nav-item" id="nav-btn-admin"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg><span class="text-[10px] mt-1 font-bold uppercase tracking-wide whitespace-nowrap">Admin</span></button>
</div>
</nav>
<div id="fabs-container">
<button type="button" id="qrPctFab" onclick="openTetoModal()" class="qr-pct-fab no-print num-align">0%</button>
<button type="button" id="btn-open-finance" onclick="switchTab('finance')" class="qr-nav-fab no-print"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect></svg></button>
</div>
<script>
(function() {
'use strict';

// ===== DEBUG (error + unhandledrejection com cap para evitar lixo) =====
let __errCount = 0;
function __showErr(txt) {
  try {
    if (__errCount >= 3) return;
    __errCount++;
    let box = document.getElementById('__errBox');
    if (!box) {
      box = document.createElement('div');
      box.id = '__errBox';
      box.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:999999;background:#7f1d1d;color:#fff;font:12px monospace;padding:8px;white-space:pre-wrap;max-height:30vh;overflow:auto';
      document.body.appendChild(box);
      setTimeout(() => { box.remove(); __errCount = 0; }, 8000);
    }
    const line = document.createElement('div');
    line.textContent = '[' + __errCount + '] ' + txt;
    box.appendChild(line);
  } catch (x) {}
}
window.addEventListener('error', e => __showErr('ERRO: ' + (e.message || '?') + ' | linha ' + (e.lineno || '?')));
window.addEventListener('unhandledrejection', e => __showErr('PROMISE: ' + ((e.reason && e.reason.message) || String(e.reason || '?'))));

// ===== TRAVA DE PINÇA / ZOOM (conforme escolha do usuário — PWA) =====
document.addEventListener('gesturestart', function(e) { e.preventDefault(); }, { passive: false });
document.addEventListener('gesturechange', function(e) { e.preventDefault(); }, { passive: false });
document.addEventListener('gestureend', function(e) { e.preventDefault(); }, { passive: false });
document.addEventListener('touchstart', function(e) {
  if (e.touches && e.touches.length > 1) e.preventDefault();
}, { passive: false });
document.addEventListener('touchmove', function(e) {
  if (e.touches && e.touches.length > 1) e.preventDefault();
}, { passive: false });
let lastTouchEnd = 0;
document.addEventListener('touchend', function(e) {
  const now = Date.now();
  if (now - lastTouchEnd <= 300) {
    const tag = (e.target && e.target.tagName) || '';
    const inCard = e.target && e.target.closest && e.target.closest('.fin-card-uniform');
    if (!inCard && !['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A', 'LABEL'].includes(tag)) {
      e.preventDefault();
    }
  }
  lastTouchEnd = now;
}, { passive: false });

// ===== KERNEL =====
const STORAGE_KEY = 'motor_v4_final_v3';
const QUEUE_JSON_URL = 'https://ntfy.sh/gestao-beta-2026/json';

const DEFAULT_DB = {
  accounts: [
    { id: 'cash',   name: 'Dinheiro em Caixa', opening: 0, hidden: false, dot: 'bg-emerald-500', color: null },
    { id: 'caixa',  name: 'Caixa Econômica',   opening: 0, hidden: false, dot: 'bg-blue-600',    color: null },
    { id: 'nubank', name: 'Nubank',            opening: 0, hidden: false, dot: 'bg-purple-600',  color: null },
    { id: 'c6',     name: 'C6 Bank',           opening: 0, hidden: false, dot: 'bg-slate-800',   color: null },
    { id: 'inter',  name: 'Inter',             opening: 0, hidden: false, dot: 'bg-orange-500',  color: null }
  ],
  cards: [
    { id: 'card_riachuelo',    name: 'Riachuelo',    limit: 2500, bill: 0, dueDay: 23, history: [], color: null },
    { id: 'card_neon',         name: 'Neon',         limit: 3500, bill: 0, dueDay: 21, history: [], color: null },
    { id: 'card_htn',          name: 'HTN',          limit: 4000, bill: 0, dueDay: 25, history: [], color: null },
    { id: 'card_pernambucana', name: 'Pernambucana', limit: 3000, bill: 0, dueDay: 26, history: [], color: null }
  ],
  txs: [], orders: [], clients: [], obs: [], inv: [], bens: [], triagem: [], spamSenders: [],
  escutaRules: { blocked: [], learned: [] },
  fechamentos: {},
  metasCapital: { meta1: 35000, meta2: 60000 },
  profile: { name: 'Meu Perfil' },
  teto: { limit: 3000, alertLimit: 1800, notified: {} },
  prefs: { theme: 'dark', font: 'medium' },
  queueSync: { lastTime: 0, seenIds: [] }
};

const CATEGORIES = {
  income: {
    'Receitas': ['Vendas', 'Serviços', 'Receitas Operacionais', 'Receitas Avulsas', 'Outras Receitas'],
    'Investimento': ['Investimento']
  },
  expense: {
    'Negócio': ['Fornecedores', 'Logística', 'Operação', 'Despesas Operacionais', 'Impostos', 'Marketing', 'Software/Ferramentas', 'Folha de Pagamento', 'Equipamentos'],
    'Pessoal': ['Gasto', 'Despesas Fixas', 'Aluguel', 'Mercado', 'Casa', 'Saúde', 'Educação', 'Transporte', 'Lazer', 'Assinaturas', 'Cartão de Crédito', 'Vestuário', 'Outros'],
    'Investimento': ['Investimento']
  }
};

const COLOR_PRESETS = [
  { name: 'Riachuelo',    bg: 'linear-gradient(135deg, #0d9488, #22d3ee)', dot: '#14b8a6' },
  { name: 'Neon',         bg: 'linear-gradient(135deg, #06b6d4, #3b82f6)', dot: '#06b6d4' },
  { name: 'HTN',          bg: 'linear-gradient(135deg, #059669, #14b8a6)', dot: '#10b981' },
  { name: 'Pernambucana', bg: 'linear-gradient(135deg, #ca8a04, #f97316)', dot: '#eab308' },
  { name: 'Caixa',        bg: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', dot: '#2563eb' },
  { name: 'Nubank',       bg: 'linear-gradient(135deg, #6d28d9, #a855f7)', dot: '#8b5cf6' },
  { name: 'C6',           bg: 'linear-gradient(135deg, #1e293b, #475569)', dot: '#334155' },
  { name: 'Inter',        bg: 'linear-gradient(135deg, #ea580c, #fb923c)', dot: '#f97316' },
  { name: 'Dinheiro',     bg: 'linear-gradient(135deg, #059669, #34d399)', dot: '#10b981' },
  { name: 'Visa',         bg: 'linear-gradient(135deg, #1e3a8a, #2563eb)', dot: '#1d4ed8' },
  { name: 'Mastercard',   bg: 'linear-gradient(135deg, #dc2626, #f59e0b)', dot: '#ef4444' },
  { name: 'Elo',          bg: 'linear-gradient(135deg, #18181b, #eab308)', dot: '#eab308' }
];

let db = JSON.parse(JSON.stringify(DEFAULT_DB));
let currentTab = 'quick';
let quickMode = null;
let quickCardId = null;
let confirmResolver = null;
let promptResolver = null;
let formTrechos = [];
let colorTarget = null;
let cardTapTimer = null;
let lastAccTap = { id: null, time: 0 };
let lastCardTap = { id: null, time: 0 };

// ===== UTILITÁRIOS =====
const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const todayISO = () => {
  const d = new Date();
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

const fmtDate = iso => {
  if (!iso) return '—';
  const d = String(iso).split('T')[0];
  return d.split('-').reverse().join('/');
};

const fmtDateTime = (dateIso, createdAt) => {
  const d = fmtDate(dateIso || createdAt);
  const src = createdAt || (String(dateIso || '').includes('T') ? dateIso : '');
  if (!src) return d;
  const dt = new Date(src);
  if (Number.isNaN(dt.getTime())) return d;
  const pad = n => String(n).padStart(2, '0');
  return `${d} ${pad(dt.getHours())}:${pad(dt.getMinutes())}`;
};

const toAmount = v => {
  if (typeof v === 'number') return Number.isFinite(v) ? Math.round(v * 100) / 100 : 0;
  if (v === null || v === undefined || v === '') return 0;
  let s = String(v).trim().replace(/[^\d.,-]/g, '');
  if (!s) return 0;
  if (s.includes(',') && s.includes('.')) s = s.replace(/\./g, '').replace(',', '.');
  else if (s.includes(',')) s = s.replace(',', '.');
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  const n = parseFloat(s) || 0;
  return Math.round(n * 100) / 100;
};

const money = n => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(n) || 0);

function shortenDesc(desc) {
  const s = String(desc || '').trim();
  if (!s) return 'Lançamento';
  if (/caixa enviado com sucesso/i.test(s) || /voc[êe] enviou.*pix/i.test(s)) return 'Pix enviado';
  if (/te enviou.*pix|pix recebido/i.test(s)) return 'Pix recebido';
  if (s.length > 36) return s.slice(0, 33) + '…';
  return s;
}

// ===== TOAST / MODAIS =====
function showToast(msg, ok = true) {
  try {
    const box = document.getElementById('appToast');
    const inner = document.getElementById('appToastInner');
    const txt = document.getElementById('appToastText');
    if (!box || !inner || !txt) return;
    txt.textContent = msg;
    inner.className = `rounded-2xl px-4 py-3 text-xs font-bold shadow-2xl border flex items-center justify-between gap-3 ${ok ? 'bg-emerald-900 text-white border-emerald-700' : 'bg-rose-900 text-white border-rose-700'}`;
    box.classList.remove('hidden');
    clearTimeout(window.__tTimer);
    window.__tTimer = setTimeout(() => box.classList.add('hidden'), 2800);
  } catch (e) {}
}

window.hideToast = () => document.getElementById('appToast')?.classList.add('hidden');
window.closeModal = id => document.getElementById(id)?.classList.add('hidden');

window.askAppConfirm = (title, msg, isDanger = true) => new Promise(res => {
  confirmResolver = res;
  document.getElementById('appConfirmTitle').textContent = title;
  document.getElementById('appConfirmMessage').textContent = msg;
  document.getElementById('appConfirmOkBtn').className = isDanger
    ? 'flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold cursor-pointer'
    : 'flex-1 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-extrabold cursor-pointer';
  document.getElementById('appConfirmModal').classList.remove('hidden');
});

window.resolveAppConfirm = r => {
  document.getElementById('appConfirmModal')?.classList.add('hidden');
  if (confirmResolver) confirmResolver(r);
  confirmResolver = null;
};

window.askAppPrompt = (title, msg, defVal = '') => new Promise(res => {
  promptResolver = res;
  document.getElementById('appPromptTitle').textContent = title;
  document.getElementById('appPromptMessage').textContent = msg;
  const inp = document.getElementById('appPromptInput');
  inp.value = defVal;
  document.getElementById('appPromptModal').classList.remove('hidden');
  setTimeout(() => inp.focus(), 50);
});

window.resolveAppPrompt = ok => {
  const val = document.getElementById('appPromptInput')?.value ?? '';
  document.getElementById('appPromptModal')?.classList.add('hidden');
  if (promptResolver) promptResolver(ok ? val : null);
  promptResolver = null;
};

let _uidSeq = 0;
function uid(prefix = '') {
  _uidSeq = (_uidSeq + 1) % 10000;
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return (prefix ? prefix + '_' : '') + crypto.randomUUID().slice(0, 12);
    }
  } catch (e) {}
  return `${prefix ? prefix + '_' : ''}${Date.now()}_${_uidSeq}_${Math.floor(Math.random() * 1000)}`;
}

// ===== STORAGE (IndexedDB + localStorage) =====
let lastIdbError = '';
let preloadedRawDB = null;

function setIdbError(ctx, err) {
  const msg = err && err.message ? err.message : String(err || 'erro desconhecido');
  lastIdbError = `${ctx}: ${msg}`;
}

function idbOpen() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      const e = new Error('no-idb');
      setIdbError('open', e);
      return reject(e);
    }
    const req = indexedDB.open('gestao_raiz_idb', 1);
    req.onupgradeneeded = () => {
      const idb = req.result;
      if (!idb.objectStoreNames.contains('state')) idb.createObjectStore('state');
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => { setIdbError('open', req.error); reject(req.error); };
  });
}

function idbSave(data) {
  try {
    return idbOpen().then(idb => new Promise((resolve) => {
      try {
        const tx = idb.transaction('state', 'readwrite');
        tx.objectStore('state').put(data, STORAGE_KEY);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => { setIdbError('save', tx.error); resolve(false); };
      } catch (err) { setIdbError('save', err); resolve(false); }
    })).catch(err => { setIdbError('save', err); return false; });
  } catch (err) { setIdbError('save', err); return Promise.resolve(false); }
}

function idbLoad() {
  return idbOpen().then(idb => new Promise((resolve) => {
    try {
      const tx = idb.transaction('state', 'readonly');
      const req = tx.objectStore('state').get(STORAGE_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => { setIdbError('load', req.error); resolve(null); };
    } catch (err) { setIdbError('load', err); resolve(null); }
  })).catch(err => { setIdbError('load', err); return null; });
}

function idbClear() {
  try {
    return idbOpen().then(idb => new Promise((resolve) => {
      try {
        const tx = idb.transaction('state', 'readwrite');
        tx.objectStore('state').delete(STORAGE_KEY);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => { setIdbError('clear', tx.error); resolve(false); };
      } catch (err) { setIdbError('clear', err); resolve(false); }
    })).catch(err => { setIdbError('clear', err); return false; });
  } catch (err) { setIdbError('clear', err); return Promise.resolve(false); }
}

function persistDB() {
  db._savedAt = Date.now();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch (e) {
    if (typeof showToast === 'function') {
      showToast('Falha ao gravar no navegador. Exporte um backup em Configurações!', false);
    }
  }
  idbSave(db);
}

async function bootStorage() {
  let lsObj = null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) lsObj = JSON.parse(raw);
  } catch (e) {}
  const idbObj = await idbLoad();
  const lsTs = (lsObj && Number(lsObj._savedAt)) || (lsObj ? 1 : 0);
  const idbTs = (idbObj && Number(idbObj._savedAt)) || (idbObj ? 1 : 0);
  if (idbObj && typeof idbObj === 'object' && idbTs > lsTs) {
    preloadedRawDB = idbObj;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(idbObj)); } catch (e) {}
  } else if (lsObj && typeof lsObj === 'object') {
    preloadedRawDB = lsObj;
  }
}

function loadDB() {
  try {
    const parsed = preloadedRawDB || (() => {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    })();
    if (parsed) db = { ...JSON.parse(JSON.stringify(DEFAULT_DB)), ...parsed };
  } catch (e) {}
  if (!Array.isArray(db.accounts) || !db.accounts.length) db.accounts = JSON.parse(JSON.stringify(DEFAULT_DB.accounts));
  if (!Array.isArray(db.cards)) db.cards = JSON.parse(JSON.stringify(DEFAULT_DB.cards));
  if (!Array.isArray(db.txs)) db.txs = [];
  if (!Array.isArray(db.orders)) db.orders = [];
  if (!Array.isArray(db.clients)) db.clients = [];
  if (!Array.isArray(db.obs)) db.obs = [];
  if (!Array.isArray(db.inv)) db.inv = [];
  if (!Array.isArray(db.bens)) db.bens = [];
  if (!Array.isArray(db.triagem)) db.triagem = [];
  if (!Array.isArray(db.spamSenders)) db.spamSenders = [];
  if (!db.escutaRules || typeof db.escutaRules !== 'object') db.escutaRules = { blocked: [], learned: [] };
  if (!Array.isArray(db.escutaRules.blocked)) db.escutaRules.blocked = [];
  if (!Array.isArray(db.escutaRules.learned)) db.escutaRules.learned = [];
  const OFFICIAL_KEYS = ['riachuelo', 'neon', 'htn', 'pernambucana', 'gabba', 'caixa', 'c6', 'inter', 'nubank', 'com.nu.'];
  db.spamSenders = db.spamSenders.filter(k => !OFFICIAL_KEYS.some(ok => String(k || '').toLowerCase().includes(ok)));
  if (!db.fechamentos || typeof db.fechamentos !== 'object') db.fechamentos = {};
  if (!db.metasCapital || typeof db.metasCapital !== 'object') db.metasCapital = { meta1: 35000, meta2: 60000 };
  if (!(Number(db.metasCapital.meta1) > 0)) db.metasCapital.meta1 = 35000;
  if (!(Number(db.metasCapital.meta2) > Number(db.metasCapital.meta1))) db.metasCapital.meta2 = Number(db.metasCapital.meta1) + 25000;
  if (!db.teto) db.teto = { limit: 3000, alertLimit: 1800, notified: {} };
  if (db.teto.alertLimit === undefined) db.teto.alertLimit = 1800;
  if (!db.teto.notified || typeof db.teto.notified !== 'object') db.teto.notified = {};
  if (!db.profile) db.profile = { name: 'Meu Perfil' };
  if (!db.prefs) db.prefs = { theme: 'dark', font: 'medium' };
  if (!db.queueSync) db.queueSync = { lastTime: 0, seenIds: [] };
  if (!Array.isArray(db.queueSync.seenIds)) db.queueSync.seenIds = [];
  db.isPatrimonioHidden = Boolean(db.isPatrimonioHidden ?? db.prefs.hidePatrimonio);
  applyThemeAndFont();
}

// ===== TEMA / MENU / PERFIL =====
function applyThemeAndFont() {
  const h = document.documentElement;
  if (db.prefs.theme === 'light') h.classList.remove('dark'); else h.classList.add('dark');
  const lbl = document.getElementById('menu-theme-label');
  if (lbl) lbl.textContent = h.classList.contains('dark') ? 'Modo Claro' : 'Modo Escuro';
  const f = db.prefs.font || 'medium';
  h.classList.remove('font-small', 'font-medium', 'font-large', 'font-xl');
  h.classList.add('font-' + f);
  document.querySelectorAll('[data-font-btn]').forEach(b => {
    const active = b.dataset.fontBtn === f;
    b.classList.toggle('bg-brand-600', active);
    b.classList.toggle('text-white', active);
    b.classList.toggle('border-brand-500', active);
  });
}

window.toggleMenu = e => { if (e) e.stopPropagation(); document.getElementById('menu')?.classList.toggle('hidden'); };
window.closeMenu = () => document.getElementById('menu')?.classList.add('hidden');
document.addEventListener('click', e => {
  if (!e.target.closest('#menu') && !e.target.closest('button[onclick*="toggleMenu"]')) window.closeMenu();
});

window.toggleDarkMode = () => {
  db.prefs.theme = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
  persistDB(); applyThemeAndFont(); window.closeMenu();
};

window.setFontScale = s => {
  db.prefs.font = s;
  persistDB(); applyThemeAndFont();
  showToast('Escala de fonte atualizada.');
};

window.openProfileModal = () => {
  window.closeMenu();
  document.getElementById('pName').value = db.profile?.name || '';
  document.getElementById('profileModal').classList.remove('hidden');
};

window.saveProfile = e => {
  e.preventDefault();
  db.profile.name = document.getElementById('pName').value.trim() || 'Meu Perfil';
  persistDB();
  const el = document.getElementById('menu-user-name');
  if (el) el.textContent = db.profile.name;
  window.closeModal('profileModal');
  showToast('Perfil atualizado!');
};

// ===== ESCUTA / DATA ZERO / SETTINGS =====
function renderEscutaSettings() {
  const on = !(db.prefs && db.prefs.escutaOn === false);
  const st = document.getElementById('settings-escuta-status');
  const btn = document.getElementById('settings-escuta-btn');
  const rc = document.getElementById('settings-rules-count');
  if (st) {
    st.textContent = on ? 'Escuta ligada' : 'Escuta silenciada';
    st.className = 'text-xs font-extrabold ' + (on ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400');
  }
  if (btn) {
    btn.textContent = on ? 'Silenciar' : 'Religar';
    btn.className = 'w-full py-2 rounded-xl text-xs font-extrabold cursor-pointer flex items-center justify-center ' + (on ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400' : 'bg-emerald-600 hover:bg-emerald-700 text-white');
  }
  if (rc) {
    const nBlk = (db.escutaRules?.blocked || []).length;
    const nLrn = (db.escutaRules?.learned || []).length;
    rc.textContent = `${nLrn} aprend. · ${nBlk} bloq.`;
  }
}

window.clearEscutaRules = async function() {
  const ok = await askAppConfirm('Limpar Regras', 'Apagar todas as regras aprendidas e bloqueios ("Isso não") da escuta?', true);
  if (!ok) return;
  db.escutaRules = { blocked: [], learned: [] };
  persistDB();
  renderEscutaSettings();
  showToast('Regras da escuta zeradas.');
};

function getDataZero() { return (db.profile && db.profile.dataZero) ? String(db.profile.dataZero).slice(0, 10) : ''; }
function getDataZeroAt() { return (db.profile && Number(db.profile.dataZeroAt)) || 0; }
function isAfterD0Date(dateStr) {
  const d0 = getDataZero();
  if (!d0) return true;
  const s = String(dateStr || '').slice(0, 10);
  return !s || s >= d0;
}
function isTxVisibleD0(t) {
  if (!t) return false;
  const d0 = getDataZero();
  if (!d0) return true;
  const s = String(t.date || t.dueDate || '').slice(0, 10);
  return s ? s >= d0 : true;
}
function isOrderVisibleD0(o) {
  if (!o) return false;
  const d0 = getDataZero();
  if (!d0) return true;
  const s = String(o.saida || o.date || '').slice(0, 10);
  return s ? s >= d0 : true;
}
function isInvVisibleD0(i) {
  if (!i) return false;
  const d0 = getDataZero();
  if (!d0) return true;
  if (i.txId) {
    const tx = (db.txs || []).find(t => String(t.id) === String(i.txId));
    if (tx) return isTxVisibleD0(tx);
  }
  const s = String(i.createdAt || '').slice(0, 10);
  return s ? s >= d0 : true;
}

function renderD0Settings() {
  const box = document.getElementById('d0-advanced-box');
  if (!box) return;
  const d0 = getDataZero();
  if (d0) {
    box.innerHTML = `<div class="flex items-center justify-between gap-2 text-xs font-extrabold text-emerald-600 dark:text-emerald-400"><span>✅ Data Zero ativa desde ${fmtDate(d0)}</span><span class="text-[10px] opacity-75">Travada</span></div><p class="text-[10px] text-slate-500 dark:text-slate-400">Lançamentos anteriores ficam ocultos no app e preservados apenas no backup JSON.</p>`;
  } else {
    box.innerHTML = `<p class="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">Define o primeiro dia oficial de produção. Tudo anterior fica oculto no app (preservado só no JSON).</p><div class="grid grid-cols-2 gap-2"><input id="d0DateInput" type="date" value="${todayISO()}" class="field text-xs font-bold"><input id="d0PassInput" type="password" placeholder="Senha (123)" class="field text-xs font-bold"></div><button type="button" onclick="activateDataZero()" class="w-full py-2 rounded-xl text-xs font-extrabold bg-amber-500 hover:bg-amber-600 text-slate-950 cursor-pointer">🚀 Ativar Data Zero</button>`;
  }
}

window.toggleD0AdvancedBox = function() {
  const box = document.getElementById('d0-advanced-box');
  const chev = document.getElementById('d0-adv-chevron');
  if (!box) return;
  const willOpen = box.classList.contains('hidden');
  if (willOpen) renderD0Settings();
  box.classList.toggle('hidden', !willOpen);
  if (chev) chev.textContent = willOpen ? '▴' : '▾';
};

window.activateDataZero = function() {
  if (getDataZero()) return showToast('Data Zero já está ativa.', false);
  const chosenDate = (document.getElementById('d0DateInput')?.value || todayISO()).slice(0, 10);
  const pass = String(document.getElementById('d0PassInput')?.value || '').trim();
  if (pass !== '123') return showToast('Senha incorreta para ativar Data Zero.', false);
  if (!chosenDate || chosenDate.length !== 10) return showToast('Informe uma data válida.', false);

  askAppConfirm(
    'Ativar Data Zero',
    `Iniciar produção em ${fmtDate(chosenDate)}? Todos os dados anteriores ficarão ocultos no app (mantidos no JSON) e as faturas de cartão serão zeradas para ajuste real.`,
    true
  ).then(ok => {
    if (!ok) return;
    if (!db.profile) db.profile = { name: 'Meu Perfil' };
    db.profile.dataZero = chosenDate;
    db.profile.dataZeroAt = Date.now();
    if (!db.queueSync) db.queueSync = { lastTime: 0, seenIds: [] };
    db.queueSync.lastTime = Math.floor(Date.now() / 1000);
    (db.cards || []).forEach(c => { c.bill = 0; });
    db.triagem = [];
    persistDB();
    renderD0Settings();
    renderAll();
    showToast(`Data Zero ativada em ${fmtDate(chosenDate)}!`);
  });
};

window.openSettingsModal = function() {
  renderEscutaSettings();
  const box = document.getElementById('d0-advanced-box');
  const chev = document.getElementById('d0-adv-chevron');
  if (box) box.classList.add('hidden');
  if (chev) chev.textContent = '▾';
  renderD0Settings();
  document.getElementById('settingsModal').classList.remove('hidden');
};

// ===== BACKUP =====
window.exportJSON = async () => {
  window.closeMenu();
  const fileName = `backup_gestao_${todayISO()}.json`;
  const jsonStr = JSON.stringify(db, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  try {
    const file = new File([blob], fileName, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: 'Backup Sistema de Gestão', text: 'Salvar backup no Google Drive' });
      showToast('Backup enviado!');
      return;
    }
  } catch (err) {
    if (err && err.name === 'AbortError') return;
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 200);
  showToast('Backup exportado!');
};

window.saveHTML = async function() {
  window.closeModal('settingsModal');
  window.closeMenu();
  showToast('Salvando HTML...');
  try {
    let html;
    try {
      const resp = await fetch(window.location.href);
      html = await resp.text();
    } catch (_) {
      html = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
    }
    const dbJson = JSON.stringify(db).replace(/<\/script/gi, '<\\/script');
    const inject = `<script>try{localStorage.setItem('${STORAGE_KEY}',${JSON.stringify(dbJson)})}catch(e){}<\/script>`;
    html = html.replace(/<script>try\{localStorage\.setItem\(['"]motor_v4_final_v3['"][\s\S]*?<\/script>/gi, '');
    html = html.replace(/<\/body>/i, () => inject + '</body>');
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sistema_${todayISO()}.html`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 200);
    showToast('HTML salvo com dados!');
  } catch (e) {
    showToast('Erro ao salvar HTML.', false);
  }
};

window.importJSON = e => {
  window.closeMenu();
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const content = ev.target.result;
      const parsed = JSON.parse(content);
      let importou = false;

      if (Array.isArray(parsed.accounts) && Array.isArray(parsed.cards) && Array.isArray(parsed.txs)) {
        db = { ...JSON.parse(JSON.stringify(DEFAULT_DB)), ...parsed };
        db.cards = parsed.cards.map(c => ({
          ...c,
          limit: Number(c.limit) || 0,
          bill: Number(c.bill) || 0,
          dueDay: Number(c.dueDay) || 10,
          history: Array.isArray(c.history) ? c.history : []
        }));
        importou = true;
      } else if (parsed.version === '2.0' || parsed.cardsConfig || parsed.teto) {
        db = JSON.parse(JSON.stringify(DEFAULT_DB));
        if (Array.isArray(parsed.cardsConfig)) {
          db.cards = parsed.cardsConfig.map(c => ({
            id: c.id, name: c.name, limit: Number(c.limit) || 0, bill: Number(c.currentBill) || 0,
            dueDay: Number(c.dueDay) || 10, history: Array.isArray(c.history) ? c.history : [], color: c.color || null
          }));
          importou = true;
        }
        if (Array.isArray(parsed.txs)) {
          db.txs = parsed.txs.map(t => ({
            id: t.id || String(Date.now() + Math.random()),
            type: t.type === 'income' || t.type === 'transfer_in' ? 'income' : 'expense',
            desc: t.desc || 'Lançamento', amount: Number(t.amount) || 0,
            date: t.date || todayISO(), accountId: t.accountId || 'nubank',
            cat: t.cat || 'Gasto', status: t.status === 'pending' ? 'pending' : 'paid',
            refId: t.refId || '', paidFrom: t.paidFrom || null,
            paymentMethod: t.paymentMethod || '', sourceApp: t.sourceApp || '',
            createdAt: t.createdAt || (t.date ? t.date + 'T12:00:00' : new Date().toISOString())
          }));
          importou = true;
        }
        if (Array.isArray(parsed.orders)) {
          db.orders = parsed.orders.map(o => ({
            id: o.id || String(Date.now()), pedido: o.pedido || 'S/N', cliente: o.cliente || 'Cliente',
            valorUSD: Number(o.valorUSD) || 0, cotacao: Number(o.cotacao) || 0,
            margem: Number(o.margem) || 0, frete: Number(o.frete) || 0,
            freteCliente: Number(o.freteCliente) || 0,
            date: (o.saida || todayISO()).split('T')[0], saida: o.saida || todayISO(),
            pagoMerc: o.pagoMerc !== false, pagoFrete: o.pagoFrete !== false, syncFin: o.syncFin !== false,
            freightPayments: Array.isArray(o.freightPayments) ? o.freightPayments : [],
            receivableAmount: Number(o.receivableAmount) || 0, isFinalized: Boolean(o.isFinalized),
            finalizedAt: o.finalizedAt || '', clienteRecebeu: o.clienteRecebeu || '',
            driveLink: o.driveLink || '', cidadeOrigem: o.cidadeOrigem || '',
            transportadora: o.transportadora || '', subiuTransp: o.subiuTransp || '',
            cidade1: o.cidade1 || '', cidade1Hora: o.cidade1Hora || '',
            cidade2: o.cidade2 || '', cidade2Hora: o.cidade2Hora || ''
          }));
          importou = true;
        }
        if (Array.isArray(parsed.clients)) db.clients = parsed.clients;
        if (Array.isArray(parsed.obs)) db.obs = parsed.obs;
        if (parsed.profile?.name) db.profile = parsed.profile;
        if (parsed.teto) db.teto = { limit: Number(parsed.teto.limit) || 3000, alertLimit: Number(parsed.teto.alertLimit) || 1800, notified: parsed.teto.notified || {} };
      } else if (parsed.accounts && parsed.txs) {
        db = { ...JSON.parse(JSON.stringify(DEFAULT_DB)), ...parsed };
        importou = true;
      }

      if (importou) {
        if (!db.prefs) db.prefs = { theme: 'dark', font: 'medium' };
        db.prefs.migratedNov2026_v1 = true;
        reconcileOwnTransfers();
        persistDB();
        loadDB();
        currentTab = 'quick';
        window.switchTab('quick');
        showToast('Backup importado com sucesso!');
      } else {
        showToast('Formato de arquivo não reconhecido.', false);
      }
    } catch (err) {
      console.error(err);
      showToast('Erro ao importar: ' + err.message, false);
    }
    e.target.value = '';
  };
  reader.readAsText(file);
};

window.resetAllData = async () => {
  window.closeMenu();
  window.closeModal('settingsModal');
  const ok = await askAppConfirm('Zerar Tudo', 'Isso vai apagar TODOS os dados. Continuar?');
  if (!ok) return;
  const senha = await askAppPrompt('Confirmação', 'Digite a senha de confirmação:', '');
  if (String(senha || '').trim() !== '123') return showToast('Senha incorreta.', false);
  const ok2 = await askAppConfirm('Confirmação Final', 'Última chance. Apagar tudo?');
  if (!ok2) return;
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  await idbClear();
  db = JSON.parse(JSON.stringify(DEFAULT_DB));
  db.prefs.migratedNov2026_v1 = true;
  db.queueSync = { lastTime: Math.floor(Date.now() / 1000), seenIds: [] };
  persistDB();
  renderAll();
  showToast('Sistema zerado.');
};

// ===== TABS =====
const TAB_ICONS = {
  quick:   '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7.5"></circle><path d="M11 7.5a3.5 3.5 0 0 0-3.5 3.5"></path><line x1="20.5" y1="20.5" x2="16.4" y2="16.4"></line></svg>',
  finance: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>',
  orders:  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>',
  admin:   '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>'
};

window.switchTab = function(tab) {
  currentTab = tab;
  document.querySelectorAll('main > div').forEach(el => el.classList.add('hidden'));
  document.getElementById('view-' + tab)?.classList.remove('hidden');

  const titles = { quick: 'Busca Rápida', orders: 'Pedidos', finance: 'Painel Financeiro', admin: 'Administração' };
  const subs = { quick: 'Busca · Operação · Cliente · Cartão · Despesa', orders: 'Gestão de vendas e lucro', finance: 'Contas · Cartões · Extrato', admin: 'Relatórios e Desempenho' };
  document.getElementById('header-title').textContent = titles[tab] || titles.quick;
  document.getElementById('header-subtitle').textContent = subs[tab] || subs.quick;
  document.getElementById('header-tab-icon-slot').innerHTML = TAB_ICONS[tab] || TAB_ICONS.quick;

  const fabs = document.getElementById('fabs-container');
  const nav = document.getElementById('bottom-nav');
  if (tab === 'quick') {
    fabs?.classList.remove('hidden');
    nav?.classList.remove('show');
  } else {
    fabs?.classList.add('hidden');
    nav?.classList.add('show');
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    document.getElementById('nav-btn-' + tab)?.classList.add('active');
  }
  renderAll();
};

// ===== BUSCA =====
function acharPorValor(texto) {
  const num = toAmount(texto);
  if (!num) return [];
  return db.txs.filter(t => Math.abs((Number(t.amount) || 0) - num) < 0.005).slice(0, 4);
}

window.handleQuickInput = function() {
  const raw = document.getElementById('qrBuscaInput').value;
  const trimmed = raw.trim();
  const low = trimmed.toLowerCase();
  document.getElementById('qrClearBtn').classList.toggle('hidden', !raw);
  const chip = document.getElementById('qrModeChip');
  const matches = document.getElementById('qrSearchMatches');

  if (!trimmed) {
    chip.classList.add('hidden'); matches.classList.add('hidden'); closeQuickPanel(); return;
  }

  const firstWord = low.split(/\s+/)[0];
  const cardMatch = db.cards.find(c => c.name.toLowerCase() === firstWord);
  const isNumericOnly = /^[\d.,]+$/.test(trimmed);
  let isKeywordMode = true;

  if (/^op(\s|$)/.test(low)) {
    chip.textContent = 'Operação'; chip.classList.remove('hidden');
    openQuickPanel('op', trimmed.replace(/^op\s*/i, '').trim() || 'Operação');
  } else if (/^(cli|cliente)(\s|$)/.test(low)) {
    chip.textContent = 'Cliente'; chip.classList.remove('hidden');
    openQuickPanel('cli', trimmed.replace(/^(cli|cliente)\s*/i, '').trim() || 'Recebimento Cliente');
  } else if (/^(gasto|despesa)(\s|$)/.test(low)) {
    chip.textContent = 'Despesa'; chip.classList.remove('hidden');
    openQuickPanel('gasto', trimmed.replace(/^(gasto|despesa)\s*/i, '').trim() || 'Despesa Rápida');
  } else if (/^(fixa|fixas)(\s|$)/.test(low)) {
    chip.textContent = 'Conta Fixa'; chip.classList.remove('hidden');
    openQuickPanel('fixa', trimmed.replace(/^(fixa|fixas)\s*/i, '').trim());
  } else if (/^(obs|anotacao)(\s|$)/.test(low)) {
    chip.textContent = 'Lembretes'; chip.classList.remove('hidden'); openQuickPanel('obs');
  } else if (cardMatch) {
    chip.textContent = `Cartão ${cardMatch.name}`; chip.classList.remove('hidden');
    quickCardId = cardMatch.id;
    const cardNotePrefill = trimmed.slice(cardMatch.name.length).trim();
    openQuickPanel('card', cardMatch.name, cardNotePrefill);
  } else if (isNumericOnly) {
    isKeywordMode = false;
    chip.textContent = 'Busca por Valor'; chip.classList.remove('hidden'); quickMode = null;
    document.getElementById('qrDynamicPanel').classList.add('hidden');
    document.getElementById('qrLatestObsRow').classList.remove('hidden');
  } else {
    isKeywordMode = false;
    chip.textContent = 'Gasto Rápido'; chip.classList.remove('hidden');
    openQuickPanel('gasto', trimmed);
  }

  if (!isKeywordMode) {
    const mCli = getAllClientNames().filter(n => n.toLowerCase().includes(low)).slice(0, 3);
    const mOrd = db.orders.filter(o => (o.pedido || '').toLowerCase().includes(low) || (o.cliente || '').toLowerCase().includes(low)).slice(0, 4);
    const mTx = db.txs.filter(t => (t.desc || '').toLowerCase().includes(low)).slice(0, 4);
    const mVal = isNumericOnly ? acharPorValor(trimmed) : [];
    const vistos = new Set();
    let html = '';
    mCli.forEach(nome => {
      html += `<div class="w-full px-2.5 py-1.5 rounded-xl bg-brand-600/15 border border-brand-500/30 flex justify-between items-center gap-2 text-[11px]"><button type="button" data-cliente="${esc(nome)}" onclick="openClientHist(this.dataset.cliente)" class="text-left font-extrabold text-brand-700 dark:text-blue-300 truncate flex-1 cursor-pointer">👤 ${esc(nome)}</button><button type="button" data-cliente="${esc(nome)}" onclick="openOrderModal(null, this.dataset.cliente)" class="px-2.5 py-1 rounded-lg bg-brand-600 text-white text-[10px] font-extrabold shrink-0 cursor-pointer">Lançar</button></div>`;
    });
    mOrd.forEach(o => {
      const v = calcOrder(o);
      html += `<button type="button" onclick="switchTab('orders')" class="w-full text-left px-2.5 py-1.5 rounded-xl qr-subbox flex justify-between items-center text-[11px] cursor-pointer"><span class="truncate"><strong>${esc(o.pedido)}</strong> · ${esc(o.cliente)}</span><span class="font-extrabold text-emerald-500 shrink-0">${money(v.lucro)}</span></button>`;
    });
    const linhaTx = t => {
      if (vistos.has(String(t.id))) return '';
      vistos.add(String(t.id));
      const inc = t.type === 'income';
      return `<button type="button" onclick="switchTab('finance')" class="w-full text-left px-2.5 py-1.5 rounded-xl qr-subbox flex justify-between items-center text-[11px] cursor-pointer"><span class="truncate">${esc(shortenDesc(t.desc))}</span><span class="font-extrabold ${inc ? 'text-emerald-500' : 'text-rose-500'} shrink-0">${inc ? '+' : '-'} ${money(t.amount)}</span></button>`;
    };
    mTx.forEach(t => { html += linhaTx(t); });
    mVal.forEach(t => { html += linhaTx(t); });
    if (html) { matches.innerHTML = html; matches.classList.remove('hidden'); }
    else { matches.classList.add('hidden'); }
  } else { matches.classList.add('hidden'); }
};

window.openQuickPanel = function(mode, prefill = '', extraNote = '') {
  quickMode = mode;
  document.getElementById('qrDynamicPanel').classList.remove('hidden');
  document.getElementById('qrLatestObsRow').classList.add('hidden');
  ['qrTxPanel', 'qrCardPanel', 'qrFixaPanel', 'qrObsPanel'].forEach(id => document.getElementById(id)?.classList.add('hidden'));

  if (mode === 'op' || mode === 'cli' || mode === 'gasto') {
    document.getElementById('qrTxPanel').classList.remove('hidden');
    document.getElementById('qrPanelTag').textContent = mode === 'cli' ? 'RECEBIMENTO' : (mode === 'op' ? 'OPERAÇÃO' : 'DESPESA / GASTO');
    document.getElementById('qrTxDesc').value = prefill;
    const qrAccEl = document.getElementById('qrTxAcc');
    if (qrAccEl) {
      const allowedAccs = db.accounts.filter(a => !a.hidden && (mode !== 'gasto' || a.id !== 'caixa'));
      qrAccEl.innerHTML = allowedAccs.map(a => `<option value="${a.id}">${esc(a.name)}</option>`).join('');
      if (mode === 'op' && allowedAccs.some(a => a.id === 'caixa')) qrAccEl.value = 'caixa';
    }
    const btn = document.getElementById('qrTxSubmitBtn');
    btn.className = mode === 'cli' ? 'w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer' : (mode === 'op' ? 'w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-extrabold cursor-pointer' : 'w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold cursor-pointer');
    btn.textContent = mode === 'cli' ? 'Registrar Recebimento' : 'Registrar Saída';
  } else if (mode === 'card') {
    document.getElementById('qrCardPanel').classList.remove('hidden');
    document.getElementById('qrPanelTag').textContent = `CARTÃO · ${prefill.toUpperCase()}`;
    if (extraNote) document.getElementById('qrCardNote').value = extraNote;
  } else if (mode === 'fixa') {
    document.getElementById('qrFixaPanel').classList.remove('hidden');
    document.getElementById('qrPanelTag').textContent = 'CONTA FIXA · A PAGAR';
    document.getElementById('qrFixaDesc').value = prefill || '';
    const dEl = document.getElementById('qrFixaDate');
    if (dEl && !dEl.value) dEl.value = todayISO();
  } else if (mode === 'obs') {
    document.getElementById('qrObsPanel').classList.remove('hidden');
    document.getElementById('qrPanelTag').textContent = 'LEMBRETES'; renderObsList();
  }
};

window.closeQuickPanel = function() {
  quickMode = null;
  document.getElementById('qrDynamicPanel').classList.add('hidden');
  document.getElementById('qrLatestObsRow').classList.remove('hidden');
  document.getElementById('qrBuscaInput').value = '';
  document.getElementById('qrClearBtn').classList.add('hidden');
  document.getElementById('qrModeChip').classList.add('hidden');
};

window.clearQuickSearch = function() { closeQuickPanel(); };

window.confirmQuickTx = function() {
  const desc = document.getElementById('qrTxDesc').value.trim();
  const amount = toAmount(document.getElementById('qrTxVal').value);
  const acc = document.getElementById('qrTxAcc').value || 'nubank';
  const paymentMethod = document.getElementById('qrTxMethod')?.value || 'Pix';
  if (!desc || amount <= 0) return showToast('Informe descrição e valor.', false);
  if (!isAfterD0Date(todayISO())) return showToast(`Lançamento bloqueado: anterior à Data Zero (${fmtDate(getDataZero())}).`, false);
  if (quickMode === 'gasto' && acc === 'caixa') return showToast('Caixa é conta PJ da empresa. Use "op" para custo operacional.', false);
  if (quickMode !== 'cli' && !checkAccFunds(acc, amount)) return;

  let cat = acc === 'caixa' ? 'Operação' : 'Gasto';
  if (quickMode === 'cli') cat = 'Vendas'; else if (quickMode === 'op') cat = 'Operação';

  db.txs.unshift({ id: uid('tx'), type: quickMode === 'cli' ? 'income' : 'expense', desc, amount, date: todayISO(), createdAt: new Date().toISOString(), accountId: acc, cat, paymentMethod, status: 'paid' });
  document.getElementById('qrTxVal').value = '';
  persistDB(); renderAll(); clearQuickSearch(); showToast('Lançamento registrado!');
};

window.confirmQuickFixa = function() {
  const desc = document.getElementById('qrFixaDesc').value.trim();
  const amount = toAmount(document.getElementById('qrFixaVal').value);
  const dueDate = document.getElementById('qrFixaDate').value || todayISO();
  const cat = document.getElementById('qrFixaCat').value || 'Despesas Fixas';
  if (!desc || amount <= 0) return showToast('Informe descrição e valor da conta fixa.', false);
  if (!isAfterD0Date(dueDate)) return showToast(`Data bloqueada: anterior à Data Zero (${fmtDate(getDataZero())}).`, false);
  const firstPersonal = db.accounts.find(a => !a.hidden && a.id !== 'caixa')?.id || 'nubank';
  db.txs.unshift({ id: uid('fixa'), type: 'expense', desc, amount, date: dueDate, dueDate, createdAt: new Date().toISOString(), accountId: firstPersonal, cat, status: 'pending' });
  document.getElementById('qrFixaVal').value = '';
  persistDB(); renderAll(); clearQuickSearch();
  showToast('Conta fixa salva em Contas a Pagar!');
};

window.toggleAgendaBar = function() {
  const card = document.getElementById('qrAgendaCard');
  const body = document.getElementById('qrAgendaBody');
  const chev = document.getElementById('qrAgendaChevron');
  if (!body) return;
  const willOpen = body.classList.contains('hidden');
  body.classList.toggle('hidden', !willOpen);
  if (card) {
    card.className = willOpen
      ? 'qr-card w-full !py-2.5 !px-3.5 transition-all'
      : 'bg-slate-900/20 dark:bg-white/[0.03] border border-slate-400/20 dark:border-white/10 rounded-full px-6 py-1 transition-all max-w-full';
  }
  if (chev) chev.style.transform = willOpen ? 'rotate(180deg)' : 'rotate(0deg)';
  if (willOpen) renderAgendaBar();
};

function renderAgendaBar() {
  const sumEl = document.getElementById('qrAgendaSummary');
  const bodyEl = document.getElementById('qrAgendaBody');
  if (!sumEl || !bodyEl) return;
  const hoje = todayISO();
  const limDateObj = new Date();
  limDateObj.setDate(limDateObj.getDate() + 7);
  const limStr = `${limDateObj.getFullYear()}-${String(limDateObj.getMonth()+1).padStart(2,'0')}-${String(limDateObj.getDate()).padStart(2,'0')}`;
  const list = [];

  (db.txs || []).forEach(t => {
    if (t.status !== 'pending' || t.type !== 'expense') return;
    if (!isTxVisibleD0(t)) return;
    const d = t.dueDate || t.date || '';
    if (!d) return;
    if (d <= limStr) {
      list.push({ date: d, title: shortenDesc(t.desc), sub: `${t.cat || 'A Pagar'} · ${d < hoje ? 'Vencida' : (d === hoje ? 'Vence hoje' : 'Vence ' + fmtDate(d))}`, amount: Number(t.amount) || 0, cls: d <= hoje ? 'text-rose-400' : 'text-amber-400', action: "openPendingModal()" });
    }
  });

  const curDay = new Date().getDate();
  (db.cards || []).forEach(c => {
    const bill = Number(c.bill) || 0;
    if (bill <= 0) return;
    const dueDay = Number(c.dueDay) || 10;
    const diff = dueDay - curDay;
    if (diff >= 0 && diff <= 5) {
      const dIso = `${hoje.slice(0, 7)}-${String(dueDay).padStart(2, '0')}`;
      list.push({ date: dIso, title: `Fatura ${c.name}`, sub: diff === 0 ? 'Vence hoje' : `Vence dia ${dueDay}`, amount: bill, cls: diff <= 1 ? 'text-rose-400' : 'text-purple-400', action: "switchTab('finance')" });
    }
  });

  (db.orders || []).forEach(o => {
    if (o.isFinalized || !o.entrega || o.entrega > limStr) return;
    list.push({ date: o.entrega, title: `Entrega #${o.pedido} · ${o.cliente}`, sub: o.entrega === hoje ? 'Entrega hoje' : `Entrega ${fmtDate(o.entrega)}`, amount: calcOrder(o).fat, cls: 'text-blue-400', action: "switchTab('orders')" });
  });

  list.sort((a, b) => String(a.date).localeCompare(String(b.date)));

  if (!list.length) {
    sumEl.textContent = '';
    bodyEl.innerHTML = '<p class="text-[11px] text-center text-slate-400 py-2">Nada próximo do vencimento.</p>';
  } else {
    sumEl.textContent = `· ${list.length}`;
    bodyEl.innerHTML = list.map(it => `<button type="button" onclick="${it.action}" class="w-full text-left qr-subbox rounded-xl p-2.5 flex items-center justify-between gap-2 cursor-pointer hover:opacity-90"><div class="min-w-0"><p class="text-[11px] font-bold text-slate-900 dark:text-white truncate">${esc(it.title)}</p><p class="text-[10px] text-slate-400 truncate">${esc(it.sub)}</p></div><span class="text-[11px] font-black ${it.cls} shrink-0">${money(it.amount)}</span></button>`).join('');
  }
}

window.confirmQuickCard = function() {
  const card = db.cards.find(c => c.id === quickCardId);
  const note = document.getElementById('qrCardNote').value.trim();
  const val = toAmount(document.getElementById('qrCardVal').value);
  if (!card || !note || val <= 0) return showToast('Preencha compra e valor.', false);
  if (val > (card.limit - card.bill)) return showToast('Limite insuficiente!', false);
  card.bill = Math.round((card.bill + val) * 100) / 100;
  if (!Array.isArray(card.history)) card.history = [];
  card.history.unshift({ id: String(Date.now()), note, amount: val, createdAt: new Date().toISOString(), status: 'open' });
  db.txs.unshift({ id: String(Date.now()), type: 'expense', desc: `${card.name}: ${note}`, amount: val, date: todayISO(), createdAt: new Date().toISOString(), accountId: card.id, cat: 'Cartão de Crédito', status: 'paid' });
  document.getElementById('qrCardNote').value = '';
  document.getElementById('qrCardVal').value = '';
  persistDB(); renderAll(); clearQuickSearch(); showToast(`${money(val)} lançado no ${card.name}!`);
};

// ===== OBS =====
window.saveObs = function() {
  const txt = document.getElementById('qrObsInput').value.trim();
  if (!txt) return showToast('Escreva um lembrete.', false);
  db.obs.unshift({ id: String(Date.now()), text: txt, createdAt: new Date().toISOString() });
  document.getElementById('qrObsInput').value = '';
  persistDB(); renderObsList(); renderAll(); showToast('Lembrete salvo!');
};

window.deleteObs = function(id) { db.obs = db.obs.filter(o => o.id !== id); persistDB(); renderObsList(); renderAll(); };
window.removeLatestObs = function() { if (!db.obs.length) return; db.obs.shift(); persistDB(); renderObsList(); renderAll(); showToast('Lembrete removido.'); };

function renderObsList() {
  const list = document.getElementById('qrObsList');
  if (!list) return;
  if (!db.obs.length) { list.innerHTML = '<p class="text-[11px] text-center text-slate-400 py-2">Nenhum lembrete.</p>'; return; }
  list.innerHTML = db.obs.map(o => `<div class="qr-subbox rounded-lg p-2 flex justify-between items-start gap-2 text-[11px]"><span class="break-words">${esc(o.text)}</span><button type="button" onclick="deleteObs('${esc(o.id)}')" class="text-rose-500 font-bold px-1 cursor-pointer">✕</button></div>`).join('');
}

// ===== CLIENTES =====
function ensureClient(nome) {
  const clean = String(nome || '').trim();
  if (!clean) return null;
  const key = clean.toLowerCase();
  let found = (db.clients || []).find(c => String(c.name || '').trim().toLowerCase() === key);
  if (!found) {
    found = { id: 'cli_' + Date.now() + '_' + Math.floor(Math.random() * 1000), name: clean, createdAt: new Date().toISOString() };
    db.clients.push(found);
  }
  return found;
}

function getAllClientNames() {
  const map = new Map();
  (db.clients || []).forEach(c => {
    const n = String(c.name || '').trim();
    if (n && !map.has(n.toLowerCase())) map.set(n.toLowerCase(), n);
  });
  (db.orders || []).forEach(o => {
    const n = String(o.cliente || '').trim();
    if (n && !map.has(n.toLowerCase())) map.set(n.toLowerCase(), n);
  });
  return [...map.values()].sort((a, b) => a.localeCompare(b));
}

window.openClientHist = function(nome) {
  const pedidos = db.orders.filter(o => (o.cliente || '').trim().toLowerCase() === String(nome).trim().toLowerCase());
  let fat = 0, lucro = 0, frete = 0;
  pedidos.forEach(o => { const v = calcOrder(o); fat += v.fat; lucro += v.lucro; frete += v.freteLiquido; });
  const m = document.getElementById('clientHistModal');
  if (!m) return;
  m.querySelector('#clientHistTitle').textContent = nome;
  m.querySelector('#clientHistBody').innerHTML =
    `<div class="qr-subbox rounded-xl p-3 space-y-1"><div class="flex justify-between"><span class="text-slate-500">Pedidos:</span><strong>${pedidos.length}</strong></div><div class="flex justify-between"><span class="text-slate-500">Faturamento:</span><strong>${money(fat)}</strong></div><div class="flex justify-between"><span class="text-slate-500">Frete líquido:</span><strong>${money(frete)}</strong></div><div class="flex justify-between"><span class="text-slate-500">Lucro:</span><strong class="${lucro >= 0 ? 'text-emerald-600' : 'text-rose-600'}">${money(lucro)}</strong></div></div>` +
    `<button type="button" data-cliente="${esc(nome)}" onclick="document.getElementById('clientHistModal').classList.add('hidden');openOrderModal(null, this.dataset.cliente)" class="w-full py-2 rounded-xl bg-brand-600 text-white text-xs font-extrabold cursor-pointer">+ Lançar Pedido para ${esc(nome)}</button>` +
    (pedidos.length ? pedidos.map(o => {
      const v = calcOrder(o);
      return `<div class="qr-subbox rounded-xl p-2.5 flex justify-between gap-2"><div class="min-w-0"><p class="font-bold truncate">${esc(o.pedido)}</p><p class="text-[10px] text-slate-500">${fmtDate(o.saida || o.date)}${o.isFinalized ? ' · recebido' : ''}</p></div><span class="font-black shrink-0 ${v.lucro >= 0 ? 'text-emerald-600' : 'text-rose-600'}">${money(v.lucro)}</span></div>`;
    }).join('') : '<p class="text-slate-400 text-center py-2">Cliente cadastrado sem pedidos (zerado).</p>') +
    `<button type="button" data-cliente="${esc(nome)}" onclick="deleteClient(this.dataset.cliente)" class="w-full py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-500 text-xs font-extrabold cursor-pointer mt-2">🗑️ Excluir Cliente e Histórico</button>`;
  m.classList.remove('hidden');
};

window.deleteClient = async function(nome) {
  const clean = String(nome || '').trim();
  if (!clean) return;
  const key = clean.toLowerCase();
  const clientOrders = (db.orders || []).filter(o => (o.cliente || '').trim().toLowerCase() === key);
  const ok = await askAppConfirm(
    'Excluir Cliente',
    `Tem certeza que deseja excluir "${clean}" e todo o histórico dele?\n${clientOrders.length} pedido(s) e todos os lançamentos vinculados serão apagados permanentemente.`,
    true
  );
  if (!ok) return;
  const orderIds = new Set(clientOrders.map(o => String(o.id)));
  const pedidoNums = clientOrders.map(o => String(o.pedido || '').trim()).filter(Boolean);
  db.clients = (db.clients || []).filter(c => String(c.name || '').trim().toLowerCase() !== key);
  db.orders = (db.orders || []).filter(o => (o.cliente || '').trim().toLowerCase() !== key);
  db.txs = (db.txs || []).filter(t => {
    if (t.refOrderId && orderIds.has(String(t.refOrderId))) return false;
    const d = String(t.desc || '');
    for (const ped of pedidoNums) {
      const escaped = ped.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      if (new RegExp(`(^|[^A-Za-z0-9])${escaped}([^A-Za-z0-9]|$)`).test(d)) return false;
    }
    return true;
  });
  persistDB();
  document.getElementById('detalheModal')?.classList.add('hidden');
  document.getElementById('clientHistModal')?.classList.add('hidden');
  if (!document.getElementById('fechamentoModal')?.classList.contains('hidden')) desenhaFechamento();
  renderAll();
  showToast(`Cliente "${clean}" e todo o histórico excluídos.`);
};

// ===== CÁLCULOS CENTRAIS =====
function calcBal(accountId) {
  const acc = db.accounts.find(a => a.id === accountId);
  let bal = acc ? (Number(acc.opening) || 0) : 0;
  db.txs.forEach(t => {
    if (t.status === 'pending') return;
    if (!isTxVisibleD0(t)) return;
    if (t.accountId === accountId) {
      if (t.type === 'income') bal += Number(t.amount) || 0;
      if (t.type === 'expense') bal -= Number(t.amount) || 0;
    }
  });
  return Math.round(bal * 100) / 100;
}

function checkAccFunds(accountId, amount) {
  const bal = calcBal(accountId);
  const acc = db.accounts.find(a => a.id === accountId);
  const name = acc ? acc.name : accountId;
  if (bal + 0.005 < amount) {
    showToast(`Saldo insuficiente em ${name} (disponível: ${money(bal)}).`, false);
    return false;
  }
  return true;
}

const NEUTROS = ['Ajuste', 'Transferência', 'Aporte', 'Resgate', 'Fatura de cartão', 'A Classificar'];
function isNeutroTx(t) {
  if (!t) return false;
  return NEUTROS.includes(t.cat) || (t.cat === 'Investimento' && t.type === 'expense');
}
const NEGOCIO_CATS = CATEGORIES.expense['Negócio'].concat(['Pró-labore']);

// ===== TETO =====
function getTetoTxs(ym) {
  const mes = ym || todayISO().slice(0, 7);
  const hoje = todayISO();
  const isCurrentMonth = mes === hoje.slice(0, 7);
  return db.txs.filter(t => {
    if (t.status !== 'paid' || t.type !== 'expense') return false;
    if (!isTxVisibleD0(t)) return false;
    if (!(t.date || '').startsWith(mes)) return false;
    if (isCurrentMonth && t.date > hoje) return false;
    if (t.accountId === 'caixa') return false;
    if (NEGOCIO_CATS.includes(t.cat)) return false;
    if (isNeutroTx(t) || t.cat === 'Fatura herdada') return false;
    return true;
  });
}

window.isEvitavelTx = function(t) {
  if (!t) return false;
  if (t.evitavel === true) return true;
  if (t.evitavel === false) return false;
  return t.cat === 'Gasto';
};

window.calcTeto = function(ym) {
  const mes = ym || todayISO().slice(0, 7);
  const limit = Number(db.teto?.limit) || 3000;
  const alerta = Number(db.teto?.alertLimit) || 1800;
  const itens = getTetoTxs(mes);
  const consumo = itens.reduce((s, t) => s + (Number(t.amount) || 0), 0);
  const consumoR = Math.round(consumo * 100) / 100;
  const restante = Math.round((limit - consumoR) * 100) / 100;
  const pct = limit > 0 ? (consumoR / limit) * 100 : 0;
  const noTeto = Math.abs(consumoR - limit) < 0.005;
  let cor = '#10b981', faixa = 'verde';
  if (noTeto) { cor = '#ef4444'; faixa = 'vermelho'; }
  else if (pct > 100) { cor = '#8b5cf6'; faixa = 'roxo'; }
  else if (pct >= 85) { cor = '#ec4899'; faixa = 'rosa'; }
  else if (pct >= 75) { cor = '#f59e0b'; faixa = 'amarelo'; }
  const marcados = itens.filter(x=>isEvitavelTx(x));
  const evitavel = Math.round(marcados.reduce((s,x)=>s+(Number(x.amount)||0),0)*100)/100;
  const essencial = Math.round((consumoR - evitavel) * 100) / 100;
  const essencialPct = limit > 0 ? Math.round((essencial / limit) * 100) : 0;
  const evitavelPct = limit > 0 ? Math.round((evitavel / limit) * 100) : 0;
  return { mes, limit, alerta, consumo: consumoR, restante, pct: Math.round(pct), cor, faixa, noTeto, alertou: consumoR >= alerta, itens, essencial, essencialPct, evitavel, evitavelPct, evitavelCount: marcados.length };
};

window.renderTetoModal = function(ym) {
  const t = calcTeto(ym);
  document.getElementById('tetoLimitDisplay').textContent = money(t.limit);
  document.getElementById('tetoAlertDisplay').textContent = money(t.alerta);
  document.getElementById('tetoEssencialDisplay').textContent = money(t.essencial || 0) + ' · ' + (t.essencialPct || 0) + '%';
  document.getElementById('tetoEvitavelDisplay').textContent = money(t.evitavel || 0) + ' · ' + (t.evitavelPct || 0) + '%';
  document.getElementById('tetoConsumedDisplay').textContent = money(t.consumo) + ' · ' + t.pct + '%';
  document.getElementById('tetoRemDisplay').textContent = money(t.restante);
  document.getElementById('tetoRemDisplay').className = t.restante < 0 ? 'text-rose-500' : 'text-emerald-500';
  const pctEl = document.getElementById('tetoPctDisplay');
  if (pctEl) { pctEl.textContent = t.pct + '%'; pctEl.style.color = t.cor; }
  const bar = document.getElementById('tetoBar');
  bar.className = 'h-full rounded-full transition-all';
  bar.style.background = t.cor;
  bar.style.width = Math.min(100, Math.max(0, t.pct)) + '%';

  const countEl = document.getElementById('tetoChartCount');
  if (countEl) countEl.textContent = `${t.itens.length} gasto(s) · Evitáveis marcados: ${t.evitavelCount||0}x · ${money(t.evitavel||0)}`;

  const byCat = {};
  t.itens.forEach(x => { const k = x.cat || 'Gasto'; byCat[k] = (byCat[k] || 0) + (Number(x.amount) || 0); });
  const cats = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
  const chartBox = document.getElementById('tetoChartBars');
  if (chartBox) {
    if (!cats.length) {
      chartBox.innerHTML = '<p class="text-[11px] text-slate-400 text-center py-2">Sem gastos pessoais registrados neste mês.</p>';
    } else {
      const maxVal = Math.max(t.consumo, 1);
      const palette = ['#3b82f6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#8b5cf6'];
      chartBox.innerHTML = cats.map(([cat, val], idx) => {
        const w = Math.min(100, Math.round((val / maxVal) * 100));
        const pctTeto = t.limit > 0 ? Math.round((val / t.limit) * 100) : 0;
        const color = palette[idx % palette.length];
        return `<div class="space-y-1"><div class="flex justify-between items-center text-[11px]"><span class="font-bold text-slate-700 dark:text-slate-200 truncate">${esc(cat)}</span><span class="font-black text-slate-900 dark:text-white shrink-0">${money(val)} <span class="text-[10px] font-semibold text-slate-400">(${pctTeto}%)</span></span></div><div class="w-full bg-slate-200 dark:bg-slate-700/70 h-2 rounded-full overflow-hidden"><div class="h-full rounded-full transition-all" style="width:${w}%;background:${color}"></div></div></div>`;
      }).join('');
    }
  }

  const listBox = document.getElementById('tetoTxList');
  if (listBox) {
    listBox.innerHTML = t.itens.length
      ? t.itens.map(x => {
          const accName = db.accounts.find(a => a.id === x.accountId)?.name || db.cards.find(c => c.id === x.accountId)?.name || x.accountId;
          const ev = isEvitavelTx(x);
          return `<div class="flex justify-between items-center gap-2 py-1.5 border-b border-slate-200/50 dark:border-slate-700/40 last:border-b-0 text-[11px]"><div class="min-w-0"><p class="font-bold text-slate-800 dark:text-slate-200 truncate">${esc(shortenDesc(x.desc))}</p><p class="text-[10px] text-slate-400 truncate">${fmtDate(x.date)} · ${esc(x.cat || 'Gasto')} · ${esc(accName)}${ev ? ' · EVITÁVEL' : ''}</p></div><span class="font-black text-rose-500 shrink-0">${money(x.amount)}</span><button type="button" onclick="toggleEvitavel('${x.id}','${t.mes}')" class="shrink-0 px-2 py-1 rounded-lg text-[10px] font-extrabold ${ev ? 'bg-rose-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'}">${ev ? 'Evitável ✓' : 'Marcar evitável'}</button></div>`;
        }).join('')
      : '<p class="text-[11px] text-slate-400 text-center py-2">Nenhum lançamento pessoal neste mês.</p>';
  }
};

window.toggleEvitavel = function(id, ym) {
  const tx = db.txs.find(x => String(x.id) === String(id));
  if (!tx) return;
  tx.evitavel = !isEvitavelTx(tx);
  persistDB();
  renderTetoModal(ym);
  renderAll();
  showToast(tx.evitavel ? 'Marcado como evitável' : 'Marcação de evitável removida');
};

window.openTetoModal = function() {
  const sel = document.getElementById('tetoMesSel');
  const curYm = todayISO().slice(0, 7);
  if (sel) {
    const meses = new Set([curYm]);
    db.txs.forEach(t => { const y = String(t.date || '').slice(0, 7); if (y.length === 7) meses.add(y); });
    const sorted = [...meses].sort().reverse();
    sel.innerHTML = sorted.map(y => `<option value="${y}">${y.slice(5, 7)}/${y.slice(0, 4)}</option>`).join('');
    sel.value = curYm;
  }
  renderTetoModal(sel ? sel.value : curYm);
  document.getElementById('tetoModal').classList.remove('hidden');
};

window.editTetoLimit = async function() {
  const novo = await askAppPrompt('Teto de Gasto', 'Teto mensal de consumo pessoal (R$):', String(db.teto?.limit || 3000));
  if (!novo) return;
  const v = toAmount(novo);
  if (v > 0) { db.teto.limit = v; persistDB(); openTetoModal(); renderAll(); showToast('Teto atualizado!'); }
};

window.editTetoAlerta = async function() {
  const novo = await askAppPrompt('Aviso de Gasto', 'Avisar quando o consumo passar de (R$):', String(db.teto?.alertLimit || 1800));
  if (!novo) return;
  const v = toAmount(novo);
  if (v > 0) { db.teto.alertLimit = v; persistDB(); openTetoModal(); renderAll(); showToast('Aviso atualizado!'); }
};

// ===== NOTIFICAÇÕES LOCAIS =====
function sendNotification(title, body) {
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
      navigator.serviceWorker.getRegistration().then(reg => {
        if (reg && reg.showNotification) reg.showNotification(title, { body, tag: 'teto-' + todayISO().slice(0, 7) });
        else new Notification(title, { body });
      }).catch(() => { try { new Notification(title, { body }); } catch (_) {} });
    } else {
      new Notification(title, { body });
    }
  } catch (e) { console.warn('notif', e); }
}

window.checkTetoNotifications = function() {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const t = calcTeto();
  const mes = todayISO().slice(0, 7);
  if (!db.teto.notified) db.teto.notified = {};
  if (!db.teto.notified[mes]) db.teto.notified[mes] = { alerta: false, teto: false };
  const n = db.teto.notified[mes];
  let changed = false;
  if (t.consumo >= t.alerta && !n.alerta) {
    n.alerta = true; changed = true;
    sendNotification('⚠️ Alerta de gasto', `Passou de ${money(t.alerta)}. Total: ${money(t.consumo)}.`);
  }
  if (t.pct >= 100 && !n.teto) {
    n.teto = true; changed = true;
    sendNotification('🔴 Teto atingido!', `Consumo de ${money(t.consumo)} atingiu ${money(t.limit)}.`);
  }
  if (changed) persistDB();
};

// ===== FINANÇAS — modal & lista =====
window.showFinanceInfo = function(kind) {
  if (kind === 'total') {
    const contasAtivas = (db.accounts || []).filter(a => !a.hidden);
    const totalBancos = contasAtivas.reduce((sum, a) => sum + calcBal(a.id), 0);
    const abertos = calcAReceber();
    const totalReceber = abertos.reduce((sum, x) => sum + (Number(x.v.fat) || 0), 0);
    const totalGeral = Math.round((totalBancos + totalReceber) * 100) / 100;
    const linhas = contasAtivas.map(a => ({ rot: a.name, val: money(calcBal(a.id)) }));
    linhas.push({ rot: 'A) Subtotal Bancos + Caixa', val: money(totalBancos), cls: 'text-blue-600 dark:text-blue-400' });
    linhas.push({ rot: `B) A Receber (${abertos.length} pedido(s))`, val: money(totalReceber), cls: 'text-amber-600' });
    linhas.push({ rot: 'Valor Total Geral (A + B)', val: money(totalGeral), cls: 'text-emerald-600' });
    openDetalhe({ titulo: 'Composição do Valor Total', subtitulo: 'Soma de Bancos + Caixa (A) e A Receber (B). Bens não entram.', linhas });
  } else {
    showToast('A Receber: valores em aberto de clientes/pedidos. Toque no card para receber.');
  }
};

window.openAReceberModal = function() {
  const abertos = calcAReceber();
  const total = abertos.reduce((sum, x) => sum + (Number(x.v.fat) || 0), 0);
  const extras = abertos.length
    ? '<div class="space-y-2 max-h-80 overflow-y-auto modal-scroll">' + abertos.map(({ o, v }) => `<div class="qr-subbox rounded-xl p-3 flex items-center justify-between gap-2"><div class="min-w-0"><p class="text-xs font-extrabold text-slate-900 dark:text-white truncate">${esc(o.pedido)} · ${esc(o.cliente)}</p><p class="text-[10px] text-slate-500 truncate">${fmtDate(o.saida || o.date)}${o.entrega ? ' · Prev: ' + fmtDate(o.entrega) : ''} · Frete líq: ${money(v.freteLiquido)}</p></div><div class="flex items-center gap-2 shrink-0"><span class="text-xs font-black text-amber-600">${money(v.fat)}</span><button type="button" onclick="closeModal('detalheModal');receberPedido('${esc(o.id)}')" class="text-[10px] bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-2.5 py-1.5 rounded-lg cursor-pointer">Receber</button></div></div>`).join('') + '</div>'
    : '<p class="text-xs text-slate-400 text-center py-6">Nenhum recebimento em aberto no momento.</p>';
  openDetalhe({ titulo: 'A Receber · Clientes', subtitulo: `${abertos.length} pedido(s) em aberto · Total ${money(total)}`, extras });
};

function populateFinCategories(tp) {
  const sel = document.getElementById('fCategory');
  if (!sel) return;
  const groups = CATEGORIES[tp] || CATEGORIES.expense;
  sel.innerHTML = Object.keys(groups).map(grp =>
    `<optgroup label="${esc(grp)}">${groups[grp].map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}</optgroup>`
  ).join('');
}

window.openFinModal = function() {
  document.getElementById('fDesc').value = '';
  document.getElementById('fAmount').value = '';
  document.getElementById('fDate').value = todayISO();
  document.getElementById('fStatus').value = 'paid';
  setFinType('expense');
  document.getElementById('finModal').classList.remove('hidden');
};

window.setFinType = function(tp) {
  document.getElementById('fType').value = tp;
  populateFinCategories(tp);
  const bI = document.getElementById('btn-type-income'), bE = document.getElementById('btn-type-expense');
  if (tp === 'income') {
    bI.className = 'py-2.5 rounded-xl text-xs font-bold border-2 border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 cursor-pointer';
    bE.className = 'py-2.5 rounded-xl text-xs font-bold border-2 border-slate-200 dark:border-slate-700 text-slate-500 cursor-pointer';
  } else {
    bE.className = 'py-2.5 rounded-xl text-xs font-bold border-2 border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300 cursor-pointer';
    bI.className = 'py-2.5 rounded-xl text-xs font-bold border-2 border-slate-200 dark:border-slate-700 text-slate-500 cursor-pointer';
  }
};

window.saveFinTx = function(e) {
  e.preventDefault();
  const type = document.getElementById('fType').value;
  const desc = document.getElementById('fDesc').value.trim();
  let cat = document.getElementById('fCategory').value;
  const amount = toAmount(document.getElementById('fAmount').value);
  const date = document.getElementById('fDate').value || todayISO();
  const accountId = document.getElementById('fAccount').value;
  const status = document.getElementById('fStatus').value;
  const paymentMethod = document.getElementById('fPaymentMethod')?.value || 'Pix';
  if (!desc || amount <= 0) return showToast('Preencha descrição e valor.', false);
  if (!isAfterD0Date(date)) return showToast(`Data bloqueada: anterior à Data Zero (${fmtDate(getDataZero())}).`, false);
  if (type === 'expense' && status === 'paid' && !checkAccFunds(accountId, amount)) return;

  if (!cat) cat = type === 'income' ? 'Outras Receitas' : (accountId === 'caixa' ? 'Operação' : 'Gasto');

  const newTxId = uid('tx');
  db.txs.unshift({ id: newTxId, type, desc, amount, date, dueDate: status === 'pending' ? date : undefined, createdAt: new Date().toISOString(), accountId, cat, paymentMethod, status });
  if (cat === 'Investimento' && type === 'expense' && status === 'paid') {
    if (!Array.isArray(db.inv)) db.inv = [];
    db.inv.unshift({ id: 'inv_' + newTxId, txId: newTxId, nome: desc, capital: amount, margemPrevista: 0, aReceber: amount, status: 'a receber' });
  }
  persistDB(); window.closeModal('finModal'); renderAll(); showToast('Lançamento salvo!');
};

// ===== ESTORNO / EXCLUSÃO =====
window.estornarTx = function(id) {
  const tx = db.txs.find(t => String(t.id) === String(id));
  if (!tx) return;
  if (tx.estornado) return showToast('Este lançamento já foi estornado.', false);

  if (tx.refOrderId) {
    const ord = db.orders.find(o => String(o.id) === String(tx.refOrderId));
    if (ord && ord.isFinalized) {
      askAppConfirm('Estornar Pedido Pago', `Estornar "${ord.pedido} · ${ord.cliente}" (${money(tx.amount)})? O valor sai da Caixa/Extrato e o pedido volta para Em Aberto na aba Pedidos.`, false).then(ok => { if (ok) reverterPedidoParaAberto(ord, tx); });
      return;
    }
  }

  askAppConfirm('Estornar Lançamento', `Lançar estorno de "${shortenDesc(tx.desc)}" (${money(tx.amount)}) na data de hoje?`, false).then(ok => {
    if (!ok) return;
    tx.estornado = true;
    const cardPay = tx.refCardPayId ? db.cards.find(c => c.id === tx.refCardPayId) : null;
    if (cardPay && tx.type === 'expense') {
      cardPay.bill = Math.round(((Number(cardPay.bill) || 0) + (Number(tx.amount) || 0)) * 100) / 100;
      if (Array.isArray(cardPay.history)) cardPay.history.forEach(h => { if (h.status === 'paid') h.status = 'open'; });
    }
    const card = db.cards.find(c => c.id === tx.accountId);
    if (card && tx.type === 'expense') {
      card.bill = Math.max(0, Math.round((Number(card.bill || 0) - (Number(tx.amount) || 0)) * 100) / 100);
      if (Array.isArray(card.history)) card.history = card.history.filter(h => String(h.id) !== String(tx.id));
    }
    db.txs.unshift({ id: String(Date.now()), refEstornoId: tx.id, type: tx.type === 'income' ? 'expense' : 'income', desc: `Estorno: ${shortenDesc(tx.desc)}`, amount: Number(tx.amount) || 0, date: todayISO(), createdAt: new Date().toISOString(), accountId: tx.accountId, cat: 'Ajuste', status: 'paid' });
    persistDB(); renderAll();
    document.getElementById('detalheModal')?.classList.add('hidden');
    if (!document.getElementById('groupTxModal').classList.contains('hidden')) window.closeModal('groupTxModal');
    showToast('Lançamento estornado!');
  });
};

window.deleteTx = function(id) {
  const tx = db.txs.find(t => String(t.id) === String(id));
  if (!tx) return;
  const conta = db.accounts.find(a => a.id === tx.accountId)?.name || db.cards.find(c => c.id === tx.accountId)?.name || tx.accountId;
  const mes = (tx.date || '').slice(0, 7);
  const fechado = !!(db.fechamentos && db.fechamentos[mes]);

  if (fechado) {
    askAppConfirm(`Mês ${mes} Fechado`, `O mês está fechado. Deseja estornar "${shortenDesc(tx.desc)}" (${money(tx.amount)}) hoje sem alterar o mês fechado?`, false).then(ok => {
      if (!ok) return;
      db.txs.unshift({ id: String(Date.now()), type: tx.type === 'income' ? 'expense' : 'income', desc: `Estorno: ${shortenDesc(tx.desc)}`, amount: Number(tx.amount) || 0, date: todayISO(), createdAt: new Date().toISOString(), accountId: tx.accountId, cat: 'Ajuste', status: 'paid' });
      persistDB(); renderAll(); showToast('Estornado.');
    });
    return;
  }

  const impacto = `${tx.type === 'income' ? 'Sai' : 'Volta'} ${money(tx.amount)} no saldo de ${conta}` + (NEUTROS.includes(tx.cat) ? ' · não altera o resultado (neutro).' : ' · altera o resultado.');
  document.getElementById('dtxId').value = tx.id;
  document.getElementById('dtxTitle').textContent = `Excluir "${shortenDesc(tx.desc)}" (${money(tx.amount)})?`;
  document.getElementById('dtxImpact').textContent = impacto;
  document.getElementById('dtxConfirmInput').value = '';
  document.getElementById('deleteTxModal').classList.remove('hidden');
};

window.confirmDeleteTx = function() {
  const id = document.getElementById('dtxId').value;
  const typed = document.getElementById('dtxConfirmInput').value.trim().toUpperCase();
  if (typed !== 'EXCLUIR') return showToast('Digite EXCLUIR para confirmar.', false);
  const tx = db.txs.find(t => String(t.id) === String(id));
  if (tx) {
    const cardPay = tx.refCardPayId ? db.cards.find(c => c.id === tx.refCardPayId) : null;
    if (cardPay && tx.type === 'expense') {
      cardPay.bill = Math.round(((Number(cardPay.bill) || 0) + (Number(tx.amount) || 0)) * 100) / 100;
      if (Array.isArray(cardPay.history)) cardPay.history.forEach(h => { if (h.status === 'paid') h.status = 'open'; });
    }
    const card = db.cards.find(c => c.id === tx.accountId);
    if (card && tx.type === 'expense') {
      card.bill = Math.max(0, Math.round((Number(card.bill || 0) - (Number(tx.amount) || 0)) * 100) / 100);
      if (Array.isArray(card.history)) card.history = card.history.filter(h => String(h.id) !== String(tx.id));
    }
  }
  if (tx && tx.refEstornoId) {
    const orig = db.txs.find(t => String(t.id) === String(tx.refEstornoId));
    if (orig) orig.estornado = false;
  }
  db.txs = db.txs.filter(t => String(t.id) !== String(id) && String(t.refEstornoId || '') !== String(id) && !(tx && tx.refTransferId && String(t.refTransferId || '') === String(tx.refTransferId)));
  if (Array.isArray(db.inv)) db.inv = db.inv.filter(i => String(i.txId || '') !== String(id));
  persistDB(); window.closeModal('deleteTxModal');
  if (!document.getElementById('groupTxModal').classList.contains('hidden')) window.closeModal('groupTxModal');
  renderAll();
  showToast('Lançamento excluído.');
};

// ===== TRANSFERÊNCIA =====
window.updateTransferHint = function() {
  const from = document.getElementById('tFrom')?.value;
  document.getElementById('tTransferHint')?.classList.toggle('hidden', from !== 'caixa');
};

window.openTransferModal = function() {
  const opts = db.accounts.filter(a => !a.hidden).map(a => `<option value="${a.id}">${esc(a.name)}</option>`).join('');
  document.getElementById('tFrom').innerHTML = opts;
  document.getElementById('tTo').innerHTML = opts;
  if (db.accounts.length > 1) document.getElementById('tTo').value = db.accounts[1].id;
  document.getElementById('tAmount').value = '';
  updateTransferHint();
  document.getElementById('transferModal').classList.remove('hidden');
};

window.saveTransfer = function(e) {
  e.preventDefault();
  const from = document.getElementById('tFrom').value, to = document.getElementById('tTo').value;
  const amount = toAmount(document.getElementById('tAmount').value);
  if (from === to) return showToast('Escolha contas diferentes.', false);
  if (amount <= 0) return showToast('Valor inválido.', false);
  if (!checkAccFunds(from, amount)) return;
  const fn = db.accounts.find(a => a.id === from)?.name || from;
  const tn = db.accounts.find(a => a.id === to)?.name || to;
  const now = Date.now(), d = todayISO(), ts = new Date().toISOString(); const refTransferId = 'tr_' + now;

  if (from === 'caixa') {
    db.txs.unshift({ id: now + '_out', type: 'expense', desc: `Retirada p/ ${tn}`, amount, date: d, createdAt: ts, accountId: from, cat: 'Pró-labore', status: 'paid', refTransferId });
    db.txs.unshift({ id: now + '_in', type: 'income', desc: `Entrada de ${fn}`, amount, date: d, createdAt: ts, accountId: to, cat: 'Transferência', status: 'paid', refTransferId });
  } else if (to === 'caixa') {
    db.txs.unshift({ id: now + '_out', type: 'expense', desc: `Envio p/ ${tn}`, amount, date: d, createdAt: ts, accountId: from, cat: 'Transferência', status: 'paid', refTransferId });
    db.txs.unshift({ id: now + '_in', type: 'income', desc: `Aporte de ${fn}`, amount, date: d, createdAt: ts, accountId: to, cat: 'Aporte', status: 'paid', refTransferId });
  } else {
    db.txs.unshift({ id: now + '_out', type: 'expense', desc: `Transf. p/ ${tn}`, amount, date: d, createdAt: ts, accountId: from, cat: 'Transferência', status: 'paid', refTransferId });
    db.txs.unshift({ id: now + '_in', type: 'income', desc: `Transf. de ${fn}`, amount, date: d, createdAt: ts, accountId: to, cat: 'Transferência', status: 'paid', refTransferId });
  }
  persistDB(); window.closeModal('transferModal'); renderAll(); showToast('Transferência registrada.');
};

// ===== CONTAS A PAGAR & APRENDIZADO DA ESCUTA =====
function normalizeNotifPattern(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/r\$\s*\d{1,3}(?:\.\d{3})*,\d{2}|r\$\s*\d+[.,]\d{2}|r\$\s*\d+/gi, 'R$#')
    .replace(/\d+/g, '#')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 90);
}

window.openPendingModal = function() {
  const list = document.getElementById('pending-list');
  const tri = Array.isArray(db.triagem) ? db.triagem : [];
  const pend = db.txs.filter(t => t.status === 'pending');
  let html = '';

  if (tri.length) {
    html += '<p class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">Triagem · avisos sem valor</p>';
    html += tri.map(x => `<div class="p-3 qr-subbox rounded-xl flex items-center justify-between gap-2"><div class="min-w-0"><p class="text-[11px] font-bold truncate">${esc(x.desc)}</p><p class="text-[10px] text-slate-500 truncate">${esc(x.sourceApp || 'remetente não identificado')}</p></div><div class="flex items-center gap-1.5 shrink-0"><button type="button" onclick="lancarTriagem('${esc(x.id)}')" class="bg-emerald-600 text-white text-[10px] font-bold px-2 py-1 rounded-lg cursor-pointer">Lançar</button><button type="button" onclick="ignorarTriagem('${esc(x.id)}')" class="bg-slate-200/80 dark:bg-slate-700 text-[10px] font-bold px-2 py-1 rounded-lg cursor-pointer">Isso não</button></div></div>`).join('');
    html += '<div class="h-px bg-slate-200 dark:bg-slate-700 my-2"></div>';
  }

  if (!pend.length) {
    html += '<p class="text-center text-sm text-slate-400 py-6">Nenhuma conta pendente.</p>';
  } else {
    html += pend.map(t => {
      const triagem = (t.accountId || '') === 'pending';
      const accName = db.accounts.find(a => a.id === t.accountId)?.name || 'A Classificar';
      const venc = t.dueDate || t.date;
      const botao = triagem
        ? `<div class="flex gap-1 shrink-0"><button type="button" onclick="classificarTx('${esc(t.id)}')" class="bg-amber-500 text-slate-950 text-[10px] font-extrabold px-2 py-1.5 rounded-lg cursor-pointer">Classificar</button><button type="button" onclick="marcarSpamTx('${esc(t.id)}')" class="bg-slate-200/80 dark:bg-slate-700 text-[10px] font-bold px-2 py-1.5 rounded-lg cursor-pointer">Isso não</button></div>`
        : `<button type="button" onclick="settleTx('${esc(t.id)}')" class="bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-1.5 rounded-lg cursor-pointer shrink-0">Baixar</button>`;
      return `<div class="p-3 qr-subbox rounded-xl flex items-center justify-between gap-2"><div class="min-w-0"><p class="text-xs font-bold truncate">${esc(t.desc)}</p><p class="text-[10px] text-slate-500">Venc: ${fmtDate(venc)} · ${esc(accName)}</p></div><div class="flex items-center gap-2 shrink-0"><span class="text-xs font-black ${t.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}">${money(t.amount)}</span>${botao}</div></div>`;
    }).join('');
  }
  list.innerHTML = html;
  document.getElementById('pendingModal').classList.remove('hidden');
};

window.toggleEscuta = function(fromSettings = false) {
  const on = !(db.prefs && db.prefs.escutaOn === false);
  db.prefs.escutaOn = !on;
  if (!on) db.queueSync.lastTime = Math.floor(Date.now() / 1000);
  persistDB();
  renderEscutaSettings();
  if (!fromSettings || !document.getElementById('pendingModal')?.classList.contains('hidden')) {
    window.openPendingModal();
  }
  renderAll();
  showToast(db.prefs.escutaOn ? 'Escuta religada — contando de agora.' : 'Escuta silenciada.');
};

function isOfficialAppSource(src) {
  const k = String(src || '').trim().toLowerCase();
  return ['riachuelo', 'neon', 'htn', 'pernambucana', 'gabba', 'caixa', 'c6', 'inter', 'nubank', 'com.nu.'].some(ok => k.includes(ok));
}

window.ignorarTriagem = function(id) {
  const item = (db.triagem || []).find(x => String(x.id) === String(id));
  if (item) {
    const pat = normalizeNotifPattern(item.desc || '');
    if (pat && !db.escutaRules.blocked.some(b => b.pattern === pat)) {
      db.escutaRules.blocked.push({ pattern: pat, sourceApp: String(item.sourceApp || '').toLowerCase() });
    }
    if (item.sourceApp && !isOfficialAppSource(item.sourceApp)) {
      const srcKey = String(item.sourceApp).trim().toLowerCase();
      if (srcKey && !db.spamSenders.includes(srcKey)) db.spamSenders.push(srcKey);
    }
  }
  db.triagem = (db.triagem || []).filter(x => String(x.id) !== String(id));
  persistDB(); renderEscutaSettings(); window.openPendingModal();
  showToast('Aprendido: esse tipo de aviso será ignorado.');
};

window.marcarSpamTx = function(id) {
  const t = db.txs.find(x => String(x.id) === String(id));
  if (t) {
    const pat = normalizeNotifPattern(t.rawNotif || t.desc || '');
    if (pat && !db.escutaRules.blocked.some(b => b.pattern === pat)) {
      db.escutaRules.blocked.push({ pattern: pat, sourceApp: String(t.sourceApp || '').toLowerCase() });
    }
    if (t.sourceApp && !isOfficialAppSource(t.sourceApp)) {
      const srcKey = String(t.sourceApp).trim().toLowerCase();
      if (srcKey && !db.spamSenders.includes(srcKey)) db.spamSenders.push(srcKey);
    }
  }
  db.txs = db.txs.filter(x => String(x.id) !== String(id));
  persistDB(); renderEscutaSettings(); window.openPendingModal(); renderAll();
  showToast('Aprendido: "Isso não" será bloqueado nas próximas.');
};

window.lancarTriagem = async function(id) {
  const x = (db.triagem || []).find(i => String(i.id) === String(id)); if (!x) return;
  const contas = db.accounts.filter(a => !a.hidden);
  const lista = contas.map((a, i) => `${i + 1} = ${a.name}`).join('\n');
  const valorTxt = await askAppPrompt('Lançar Triagem', `Lançar "${x.desc}"\nValor (R$):`, '0,00');
  if (valorTxt === null) return;
  const valor = toAmount(valorTxt);
  if (valor <= 0) return showToast('Valor inválido.', false);
  const escolha = await askAppPrompt('Escolher Conta', lista, '1');
  const acc = contas[parseInt(String(escolha || '').trim(), 10) - 1];
  if (!acc) return showToast('Conta inválida.', false);
  db.txs.unshift({ id: String(Date.now()), type: 'expense', desc: x.desc.slice(0, 60), amount: valor, date: todayISO(), createdAt: new Date().toISOString(), accountId: acc.id, cat: acc.id === 'caixa' ? 'Operação' : 'Gasto', status: 'paid' });
  db.triagem = (db.triagem || []).filter(i => String(i.id) !== String(id));
  persistDB(); window.openPendingModal(); renderAll(); showToast('Lançado.');
};

window.classificarTx = async function(id) {
  const t = db.txs.find(x => String(x.id) === String(id)); if (!t) return;
  const contas = db.accounts.filter(a => !a.hidden);
  const destinos = [
    ...contas.map(a => ({ id: a.id, name: a.name, kind: 'account' })),
    ...(db.cards || []).map(c => ({ id: c.id, name: 'Cartão ' + c.name, kind: 'card' }))
  ];
  const lista = destinos.map((d, i) => `${i + 1} = ${d.name}`).join('\n');
  const textoTx = String(t.rawNotif || t.desc || '').toLowerCase();
  const sugerido = destinos.findIndex(d => d.kind === 'card' && textoTx.includes(d.name.replace('Cartão ', '').toLowerCase()));
  const escolha = await askAppPrompt('Classificar Lançamento', `"${t.desc}" (${money(t.amount)})\n\n${lista}`, String((sugerido >= 0 ? sugerido : 0) + 1));
  if (escolha === null) return;
  const idx = parseInt(String(escolha).trim(), 10) - 1;
  const acc = destinos[idx];
  if (!acc) return showToast('Conta/cartão inválido.', false);
  const isCard = acc.kind === 'card';
  const tipoTxt = await askAppPrompt('Direção', isCard ? '1 = Estorno no cartão (− fatura)\n2 = Compra no cartão (+ fatura)' : '1 = Entrada (+)\n2 = Saída (−)', t.type === 'income' ? '1' : '2');
  const finalType = String(tipoTxt || '').trim() === '1' ? 'income' : (String(tipoTxt || '').trim() === '2' ? 'expense' : t.type);
  let cat;
  if (isCard) {
    const catTxt = await askAppPrompt('Categoria', '1 = Cartão de Crédito\n2 = Gasto\n3 = Lazer\n4 = Mercado\n5 = Transporte\n6 = Operação', '1');
    const catsCard = { '1': 'Cartão de Crédito', '2': 'Gasto', '3': 'Lazer', '4': 'Mercado', '5': 'Transporte', '6': 'Operação' };
    cat = catsCard[String(catTxt || '').trim()] || 'Cartão de Crédito';
  } else {
    const defCat = finalType === 'income' ? '4' : (acc.id === 'caixa' ? '2' : '1');
    const catTxt = await askAppPrompt('Categoria', '1 = Gasto\n2 = Operação\n3 = Vendas\n4 = Outras Receitas\n5 = Transferência', defCat);
    const cats = { '1': 'Gasto', '2': 'Operação', '3': 'Vendas', '4': 'Outras Receitas', '5': 'Transferência' };
    cat = cats[String(catTxt || '').trim()] || (finalType === 'income' ? 'Outras Receitas' : (acc.id === 'caixa' ? 'Operação' : 'Gasto'));
  }
  t.type = finalType;
  t.accountId = acc.id;
  t.cat = cat;
  t.status = 'paid';
  if (!t.date) t.date = todayISO();
  if (isCard && !t.cardBillApplied) {
    const card = (db.cards || []).find(c => c.id === acc.id);
    if (card) {
      const delta = finalType === 'income' ? -(Number(t.amount) || 0) : (Number(t.amount) || 0);
      card.bill = Math.max(0, Math.round(((Number(card.bill) || 0) + delta) * 100) / 100);
      if (!Array.isArray(card.history)) card.history = [];
      if (!card.history.some(h => String(h.id) === String(t.id))) {
        card.history.unshift({ id: String(t.id), note: t.desc, amount: delta, createdAt: new Date().toISOString(), status: 'open' });
      }
      t.cardBillApplied = true;
    }
  }

  const pat = normalizeNotifPattern(t.rawNotif || t.desc || '');
  if (pat) {
    const src = String(t.sourceApp || '').toLowerCase();
    const existingIdx = db.escutaRules.learned.findIndex(r => r.pattern === pat && r.sourceApp === src);
    const rule = { pattern: pat, sourceApp: src, accountId: acc.id, cat, type: finalType };
    if (existingIdx >= 0) db.escutaRules.learned[existingIdx] = rule;
    else db.escutaRules.learned.unshift(rule);
    if (db.escutaRules.learned.length > 200) db.escutaRules.learned = db.escutaRules.learned.slice(0, 200);
  }

  reconcileOwnTransfers();
  persistDB(); renderEscutaSettings(); renderAll();
  if (!document.getElementById('pendingModal').classList.contains('hidden')) window.openPendingModal();
  showToast(`Classificado em ${acc.name} (${cat}) e memorizado!`);
};

window.settleTx = function(id) {
  const tx = db.txs.find(t => String(t.id) === String(id)); if (!tx) return;
  if ((tx.accountId || '') === 'pending') return classificarTx(id);
  const accName = db.accounts.find(a => a.id === tx.accountId)?.name || tx.accountId;
  document.getElementById('bxTxId').value = tx.id;
  document.getElementById('bxDesc').textContent = tx.desc;
  document.getElementById('bxAcc').textContent = accName;
  document.getElementById('bxVal').textContent = money(tx.amount);
  document.getElementById('baixarModal').classList.remove('hidden');
};

window.confirmBaixarTx = function() {
  const id = document.getElementById('bxTxId').value;
  const forma = document.getElementById('bxForma').value || 'Pix';
  const tx = db.txs.find(t => String(t.id) === String(id));
  if (!tx) return;
  tx.status = 'paid';
  tx.date = todayISO();
  tx.paymentMethod = forma;
  persistDB();
  window.closeModal('baixarModal');
  renderAll();
  if (!document.getElementById('pendingModal').classList.contains('hidden')) window.openPendingModal();
  showToast(`Conta baixada (${forma})!`);
};

// ===== CARTÕES =====
window.handleCardTap = function(id) {
  const now = Date.now();
  if (lastCardTap.id === id && (now - lastCardTap.time) < 320) {
    clearTimeout(cardTapTimer);
    lastCardTap = { id: null, time: 0 };
    openCardHistoryModal(id);
  } else {
    lastCardTap = { id, time: now };
    clearTimeout(cardTapTimer);
    cardTapTimer = setTimeout(() => { openCardModal(id); lastCardTap = { id: null, time: 0 }; }, 280);
  }
};

window.openCardModal = function(id) {
  const c = db.cards.find(x => x.id === id); if (!c) return;
  document.getElementById('cardEditId').value = c.id;
  document.getElementById('cardModalTitle').textContent = `Cartão · ${c.name}`;
  document.getElementById('cardDetLimit').textContent = money(c.limit);
  document.getElementById('cardDetDue').textContent = `Dia ${c.dueDay || 10}`;
  document.getElementById('cardDetBill').textContent = money(c.bill);
  document.getElementById('cardDetAvail').textContent = money(Math.max(0, c.limit - c.bill));
  document.getElementById('cardPayVal').value = (Number(c.bill) || 0).toFixed(2).replace('.', ',');
  document.getElementById('cardPayAcc').innerHTML = db.accounts.filter(a => !a.hidden).map(a => `<option value="${a.id}">${esc(a.name)}</option>`).join('');
  document.getElementById('cardPayInherited').checked = false;
  document.getElementById('cardModal').classList.remove('hidden');
};

window.openCardHistoryModal = function(id) {
  const c = db.cards.find(x => x.id === id); if (!c) return;
  document.getElementById('chTitle').textContent = c.name;
  const lista = (Array.isArray(c.history) ? c.history : []).filter(h => isAfterD0Date(h.createdAt));
  document.getElementById('chBody').innerHTML = lista.length
    ? lista.map(h => `<div class="qr-subbox rounded-xl p-2.5 flex justify-between items-center gap-2 text-xs"><div class="min-w-0"><p class="font-bold truncate">${esc(h.note || 'Compra')}</p><p class="text-[10px] text-slate-500">${fmtDate(h.createdAt)} · ${h.status === 'paid' ? 'Paga' : 'Em aberto'}</p></div><span class="font-black text-purple-500 shrink-0">${money(h.amount)}</span></div>`).join('')
    : '<p class="text-center text-xs text-slate-400 py-4">Nenhuma compra registrada neste cartão.</p>';
  document.getElementById('cardHistoryModal').classList.remove('hidden');
};

window.openEditCardModal = function(id) {
  const c = db.cards.find(x => x.id === id); if (!c) return;
  document.getElementById('ecId').value = c.id;
  document.getElementById('ecName').value = c.name;
  document.getElementById('ecLimit').value = (Number(c.limit) || 0).toFixed(2).replace('.', ',');
  document.getElementById('ecDue').value = Number(c.dueDay) || 10;
  document.getElementById('ecBill').value = (Number(c.bill) || 0).toFixed(2).replace('.', ',');
  document.getElementById('editCardModal').classList.remove('hidden');
};

window.saveEditCard = function(e) {
  e.preventDefault();
  const id = document.getElementById('ecId').value;
  const c = db.cards.find(x => x.id === id); if (!c) return;
  const lim = toAmount(document.getElementById('ecLimit').value);
  const due = Math.min(31, Math.max(1, parseInt(document.getElementById('ecDue').value, 10) || 10));
  const bill = Math.max(0, toAmount(document.getElementById('ecBill').value));
  if (lim <= 0) return showToast('Limite inválido.', false);
  c.limit = lim;
  c.dueDay = due;
  c.bill = bill;
  persistDB(); window.closeModal('editCardModal'); renderAll();
  showToast('Cartão atualizado!');
};

window.payCardBill = function() {
  const id = document.getElementById('cardEditId').value;
  const c = db.cards.find(x => x.id === id);
  const acc = document.getElementById('cardPayAcc').value;
  if (!c || c.bill <= 0) return showToast('Fatura já está zerada.', false);
  const rawVal = toAmount(document.getElementById('cardPayVal').value);
  const val = rawVal > 0 ? Math.min(rawVal, c.bill) : c.bill;
  if (val <= 0) return showToast('Valor inválido.', false);
  const herdada = document.getElementById('cardPayInherited').checked;

  if (!checkAccFunds(acc, val)) return;

  const newBill = Math.max(0, Math.round((c.bill - val) * 100) / 100);
  c.bill = newBill;
  if (c.bill <= 0.005) {
    c.bill = 0;
    if (Array.isArray(c.history)) c.history.forEach(h => h.status = 'paid');
  }

  const cat = herdada ? 'Fatura herdada' : (acc === 'caixa' ? 'Pró-labore' : 'Fatura de cartão');
  db.txs.unshift({ id: String(Date.now()), type: 'expense', desc: `${herdada ? 'Fatura herdada' : 'Fatura'} ${c.name}`, amount: val, date: todayISO(), createdAt: new Date().toISOString(), accountId: acc, cat, status: 'paid', refCardPayId: c.id });

  persistDB(); window.closeModal('cardModal'); renderAll();
  showToast(c.bill === 0 ? 'Fatura quitada!' : `Pago ${money(val)} · resta ${money(c.bill)}`);
};

// ===== CONTAS — extrato / cor / ajuste =====
window.handleAccountTap = function(id) {
  const now = Date.now();
  if (lastAccTap.id === id && (now - lastAccTap.time) < 420) {
    lastAccTap = { id: null, time: 0 };
    openAccountStatement(id);
  } else {
    lastAccTap = { id, time: now };
  }
};

window.openAccountStatement = function(id) {
  lastAccTap = { id: null, time: 0 };
  const acc = db.accounts.find(a => a.id === id); if (!acc) return;
  document.getElementById('asTitle').textContent = acc.name;
  document.getElementById('asBalance').textContent = money(calcBal(id));
  const list = db.txs.filter(t => t.accountId === id && t.status !== 'pending' && isTxVisibleD0(t));
  const ins = list.filter(t => t.type === 'income');
  const outs = list.filter(t => t.type === 'expense');
  const inTot = ins.reduce((s, t) => s + (Number(t.amount) || 0), 0);
  const outTot = outs.reduce((s, t) => s + (Number(t.amount) || 0), 0);
  document.getElementById('asInTotal').textContent = money(inTot);
  document.getElementById('asOutTotal').textContent = money(outTot);
  const rowHtml = (t, isIn) => `<div class="qr-subbox rounded-lg px-2.5 py-2 flex justify-between items-center gap-2 text-[11px]"><div class="min-w-0"><p class="font-bold truncate">${esc(shortenDesc(t.desc))}</p><p class="text-[10px] text-slate-500">${fmtDateTime(t.date, t.createdAt)} · ${esc(t.cat || 'Geral')}</p></div><span class="font-black ${isIn ? 'text-emerald-600' : 'text-rose-600'} shrink-0">${isIn ? '+' : '−'} ${money(t.amount)}</span></div>`;
  document.getElementById('asInList').innerHTML = ins.length ? ins.map(t => rowHtml(t, true)).join('') : '<p class="text-[11px] text-slate-400 py-1">Sem entradas.</p>';
  document.getElementById('asOutList').innerHTML = outs.length ? outs.map(t => rowHtml(t, false)).join('') : '<p class="text-[11px] text-slate-400 py-1">Sem saídas.</p>';
  document.getElementById('accountStatementModal').classList.remove('hidden');
};

window.openColorModal = function(kind, id) {
  colorTarget = { kind, id };
  const item = kind === 'account' ? db.accounts.find(a => a.id === id) : db.cards.find(c => c.id === id);
  if (!item) return;
  document.getElementById('cmTitle').textContent = item.name;
  document.getElementById('cmFreeColor').value = item.color?.free || '#4f46e5';
  document.getElementById('cmPresets').innerHTML = COLOR_PRESETS.map((p, idx) =>
    `<button type="button" onclick="applyPresetColor(${idx})" class="p-2 rounded-xl text-[11px] font-extrabold text-white shadow-xs cursor-pointer truncate" style="background:${p.bg}">${esc(p.name)}</button>`
  ).join('');
  document.getElementById('colorModal').classList.remove('hidden');
};

window.applyFreeColor = function() {
  if (!colorTarget) return;
  const hex = document.getElementById('cmFreeColor').value;
  const item = colorTarget.kind === 'account' ? db.accounts.find(a => a.id === colorTarget.id) : db.cards.find(c => c.id === colorTarget.id);
  if (!item) return;
  item.color = { bg: hex, dot: hex, free: hex };
  persistDB(); renderFinance(); showToast('Cor aplicada!');
};

window.applyPresetColor = function(idx) {
  if (!colorTarget) return;
  const p = COLOR_PRESETS[idx]; if (!p) return;
  const item = colorTarget.kind === 'account' ? db.accounts.find(a => a.id === colorTarget.id) : db.cards.find(c => c.id === colorTarget.id);
  if (!item) return;
  item.color = { bg: p.bg, dot: p.dot };
  persistDB(); renderFinance(); showToast(`Cor ${p.name} aplicada!`);
};

window.resetCardColor = function() {
  if (!colorTarget) return;
  const item = colorTarget.kind === 'account' ? db.accounts.find(a => a.id === colorTarget.id) : db.cards.find(c => c.id === colorTarget.id);
  if (!item) return;
  item.color = null;
  persistDB(); renderFinance(); showToast('Cor restaurada para o padrão.');
};

window.editAccountOpening = function(id) {
  const acc = db.accounts.find(a => a.id === id); if (!acc) return;
  const cur = calcBal(id);
  document.getElementById('editBalAccId').value = id;
  document.getElementById('editBalTitle').textContent = `Ajustar Saldo · ${acc.name}`;
  document.getElementById('editBalCurrent').textContent = money(cur);
  document.getElementById('editBalNew').value = cur.toFixed(2).replace('.', ',');
  document.getElementById('editBalanceModal').classList.remove('hidden');
};

window.saveEditBalance = function(e) {
  e.preventDefault();
  const id = document.getElementById('editBalAccId').value, acc = db.accounts.find(a => a.id === id); if (!acc) return;
  const cur = calcBal(id), target = toAmount(document.getElementById('editBalNew').value), diff = Math.round((target - cur) * 100) / 100;
  if (Math.abs(diff) > 0.005) {
    db.txs.unshift({ id: String(Date.now()), type: diff > 0 ? 'income' : 'expense', desc: `Ajuste de Saldo (${acc.name})`, amount: Math.abs(diff), date: todayISO(), createdAt: new Date().toISOString(), accountId: id, cat: 'Ajuste', status: 'paid' });
    persistDB(); renderAll(); showToast('Saldo atualizado!');
  }
  window.closeModal('editBalanceModal');
};

window.togglePatrimonioEye = function() {
  db.isPatrimonioHidden = !db.isPatrimonioHidden;
  db.prefs.hidePatrimonio = db.isPatrimonioHidden;
  persistDB(); renderFinance();
};

// ===== PEDIDOS =====
function calcOrder(o) {
  const inv = Math.round(((Number(o.valorUSD) || 0) * (Number(o.cotacao) || 0)) * 100) / 100;
  const margem = Math.round((inv * ((Number(o.margem) || 0) / 100)) * 100) / 100;
  const adiantouMerc = o.adiantouMerc === undefined ? true : Boolean(o.adiantouMerc);
  const fat = adiantouMerc ? Math.round((inv + margem) * 100) / 100 : margem;
  const fretePrevisto = Number(o.frete) || 0;
  const pagos = Array.isArray(o.freightPayments) ? o.freightPayments : [];
  const freteEmpresa = pagos
    .filter(p => (p.quemPagou ? p.quemPagou === 'Empresa' : (p.forma || '') !== 'Cliente'))
    .reduce((s, p) => s + (Number(p.valor) || 0), 0);
  const freteClienteTrecho = pagos
    .filter(p => (p.quemPagou ? p.quemPagou === 'Cliente' : (p.forma || '') === 'Cliente'))
    .reduce((s, p) => s + (Number(p.valor) || 0), 0);
  const freteCliente = Math.round(((Number(o.freteCliente) || 0) + freteClienteTrecho) * 100) / 100;
  const clientePagouTudo = Boolean(o.fretePagoCliente) || o.statusFrete === 'Pago pelo Cliente';
  const freteLiquido = clientePagouTudo ? 0 : Math.max(0, Math.round((freteEmpresa - freteCliente) * 100) / 100);
  const lucro = Math.round((margem - freteLiquido) * 100) / 100;
  return { inv, margem, fat, adiantouMerc, fretePrevisto, fretePago: freteEmpresa, freteEmpresa, freteCliente, clientePagouTudo, freteLiquido, lucro };
}

function renderFormTrechos() {
  const box = document.getElementById('oTrechosList');
  if (!box) return;
  if (!formTrechos.length) {
    box.innerHTML = '<p class="text-[11px] text-slate-400 text-center py-1">Nenhum trecho lançado ainda.</p>';
    return;
  }
  box.innerHTML = formTrechos.map((t, idx) => {
    const pagador = t.quemPagou || ((t.forma === 'Cliente') ? 'Cliente' : 'Empresa');
    const isEmp = pagador === 'Empresa';
    const tagCls = isEmp ? 'bg-amber-500/15 text-amber-300 border-amber-500/30' : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
    return `<div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#1c263b] border border-slate-700/60 text-xs"><div class="min-w-0"><div class="flex items-center gap-1.5 flex-wrap"><span class="font-semibold text-white">${money(t.valor)}</span><span class="px-1.5 py-0.5 rounded text-[10px] border ${tagCls}">${esc(pagador)}</span><span class="text-[10px] text-slate-400">${esc(t.forma || 'Pix')} · ${esc(t.data || '')}</span></div></div><button type="button" onclick="removeFormTrecho(${idx})" class="text-slate-400 hover:text-rose-400 px-1.5 py-0.5 text-xs font-bold shrink-0 cursor-pointer">✕</button></div>`;
  }).join('');
}

window.addFormTrecho = function() {
  const valEl = document.getElementById('oTrechoValor');
  const dataEl = document.getElementById('oTrechoData');
  const formaEl = document.getElementById('oTrechoForma');
  const pagadorEl = document.getElementById('oTrechoPagador');
  const valor = toAmount(valEl ? valEl.value : 0);
  if (valor <= 0) return showToast('Informe um valor maior que zero para o trecho.', false);
  const data = (dataEl && dataEl.value) ? dataEl.value : todayISO();
  const forma = (formaEl && formaEl.value) ? formaEl.value : 'Pix';
  const quemPagou = (pagadorEl && pagadorEl.value) ? pagadorEl.value : 'Empresa';
  formTrechos.push({ id: String(Date.now()) + '_' + formTrechos.length, valor, data, forma, quemPagou, synced: false });
  if (valEl) valEl.value = '';
  renderFormTrechos();
  previewOrder();
};

window.removeFormTrecho = function(idx) {
  formTrechos.splice(idx, 1);
  renderFormTrechos();
  previewOrder();
};

window.onFreteClienteCheckChange = function() {
  const chk = document.getElementById('oFretePagoCliente');
  const st = document.getElementById('oStatusFrete');
  if (chk && st) {
    if (chk.checked) st.value = 'Pago pelo Cliente';
    else if (st.value === 'Pago pelo Cliente') st.value = 'Pago (Empresa)';
  }
  previewOrder();
};

window.onFreightStatusChange = function() {
  const chk = document.getElementById('oFretePagoCliente');
  const st = document.getElementById('oStatusFrete');
  if (chk && st) chk.checked = (st.value === 'Pago pelo Cliente');
  previewOrder();
};

window.openOrderModal = function(editId = null, prefillCliente = '') {
  const dlCli = document.getElementById('clientesDatalist');
  if (dlCli) dlCli.innerHTML = getAllClientNames().map(n => `<option value="${esc(n)}">`).join('');

  document.getElementById('oEditId').value = editId || '';
  ['oCliente', 'oUSD', 'oCot', 'oMargem', 'oFrete', 'oTrechoValor', 'oOrigem', 'oCidade1', 'oCidadeEntrega'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  document.getElementById('oTrechoData').value = todayISO();
  document.getElementById('oTrechoForma').value = 'Pix';
  document.getElementById('oTrechoPagador').value = 'Empresa';
  document.getElementById('oSaida').value = todayISO();
  document.getElementById('oFormaPag').value = 'Pix';
  document.getElementById('oStatusFrete').value = 'Pendente';
  document.getElementById('oAdiantouMerc').checked = false;
  document.getElementById('oFretePagoCliente').checked = false;
  document.getElementById('oSyncFin').checked = true;
  formTrechos = [];

  const badgeEl = document.getElementById('oStatusBadge');
  const saveBtn = document.getElementById('oSaveBtn');

  if (editId) {
    const o = db.orders.find(x => String(x.id) === String(editId));
    if (o) {
      document.getElementById('orderModalTitle').textContent = `Editar · ${o.pedido || o.cliente}`;
      if (badgeEl) badgeEl.textContent = o.isFinalized ? 'Recebido' : 'EM ABERTO';
      if (saveBtn) saveBtn.textContent = o.isFinalized ? 'Salvar Alterações' : 'Salvar Pedido (Em Aberto)';
      document.getElementById('oCliente').value = o.cliente || '';
      document.getElementById('oUSD').value = o.valorUSD || '';
      document.getElementById('oCot').value = o.cotacao || '';
      document.getElementById('oMargem').value = o.margem || '';
      document.getElementById('oFrete').value = o.frete || '';
      document.getElementById('oSaida').value = (o.saida || o.date || todayISO()).split('T')[0];
      document.getElementById('oOrigem').value = o.cidadeOrigem || '';
      document.getElementById('oCidade1').value = o.cidade1 || '';
      document.getElementById('oCidadeEntrega').value = o.cidade2 || '';
      document.getElementById('oFormaPag').value = o.formaPag || 'Pix';
      document.getElementById('oStatusFrete').value = o.statusFrete || 'Pendente';
      document.getElementById('oAdiantouMerc').checked = o.adiantouMerc === undefined ? true : Boolean(o.adiantouMerc);
      document.getElementById('oFretePagoCliente').checked = Boolean(o.fretePagoCliente) || o.statusFrete === 'Pago pelo Cliente';
      document.getElementById('oSyncFin').checked = o.syncFin !== false;
      formTrechos = Array.isArray(o.freightPayments) ? JSON.parse(JSON.stringify(o.freightPayments)) : [];
    }
  } else {
    document.getElementById('orderModalTitle').textContent = 'Cadastro do Pedido';
    if (badgeEl) badgeEl.textContent = 'Nasce EM ABERTO';
    if (saveBtn) saveBtn.textContent = 'Salvar Pedido (Em Aberto)';
    if (prefillCliente) document.getElementById('oCliente').value = prefillCliente;
  }
  renderFormTrechos();
  previewOrder();
  document.getElementById('orderModal').classList.remove('hidden');
};

window.previewOrder = function() {
  const usd = toAmount(document.getElementById('oUSD').value);
  const rate = toAmount(document.getElementById('oCot').value);
  const margin = toAmount(document.getElementById('oMargem').value);
  const freteOrc = toAmount(document.getElementById('oFrete').value);
  const adiantouMerc = document.getElementById('oAdiantouMerc').checked;
  const fretePagoCliente = document.getElementById('oFretePagoCliente').checked;
  const syncFin = document.getElementById('oSyncFin').checked;
  const formaPag = document.getElementById('oFormaPag').value;
  const statusFrete = document.getElementById('oStatusFrete').value;

  const v = calcOrder({ valorUSD: usd, cotacao: rate, margem: margin, frete: freteOrc, adiantouMerc, fretePagoCliente, statusFrete, freightPayments: formTrechos });

  document.getElementById('oValorBrl').value = money(v.inv);
  document.getElementById('oTotalFinal').value = money(v.fat);
  document.getElementById('oTotalPreview').textContent = 'A Receber: ' + money(v.fat);
  document.getElementById('oDescUsd').textContent = 'US$ ' + usd.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  document.getElementById('oDescRate').textContent = rate.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  document.getElementById('oPrevCusto').textContent = money(v.inv);
  document.getElementById('oDescMargemPct').textContent = margin;
  document.getElementById('oPrevMargem').textContent = '+ ' + money(v.margem);
  document.getElementById('oDescFreteOrc').textContent = money(v.fretePrevisto);

  if (v.clientePagouTudo) {
    document.getElementById('oDescEmpCli').textContent = 'Pago pelo cliente · lucro integral';
    document.getElementById('oPrevFreteLiq').textContent = 'R$ 0,00';
  } else {
    document.getElementById('oDescEmpCli').textContent = `${money(v.freteEmpresa)} − ${money(v.freteCliente)}`;
    document.getElementById('oPrevFreteLiq').textContent = money(v.freteLiquido);
  }

  document.getElementById('oLabelAReceber').textContent = adiantouMerc ? 'Cobrança / Caixa (Custo + Margem)' : 'Cobrança / Caixa (Só Margem)';
  document.getElementById('oPrevFat').textContent = money(v.fat);
  document.getElementById('oPrevLucro').textContent = money(v.lucro);

  const b = (txt, cls) => `<span class="px-2 py-0.5 rounded-full text-[10px] font-medium border ${cls}">${esc(txt)}</span>`;
  const badges = [
    b('Conta: Caixa Econômica', 'bg-slate-800 text-blue-300 border-slate-700'),
    b(`${formaPag} · Frete ${statusFrete}`, 'bg-slate-800 text-slate-300 border-slate-700')
  ];
  if (adiantouMerc) badges.push(b('Mercadoria adiantada (Caixa)', 'bg-amber-500/10 text-amber-300 border-amber-500/30'));
  badges.push(b('Nasce EM ABERTO', 'bg-amber-500/10 text-amber-300 border-amber-500/30'));
  if (syncFin) badges.push(b('Lançar no Financeiro', 'bg-blue-500/10 text-blue-300 border-blue-500/30'));
  document.getElementById('oDescBadges').innerHTML = badges.join('');
};

window.saveOrder = function(e) {
  e.preventDefault();
  const cliente = document.getElementById('oCliente').value.trim() || 'Cliente';
  ensureClient(cliente);

  const editId = document.getElementById('oEditId').value;
  const existing = editId ? db.orders.find(x => String(x.id) === String(editId)) : null;
  const saidaDate = document.getElementById('oSaida').value.trim() || todayISO();
  if (!isAfterD0Date(saidaDate)) return showToast(`Data bloqueada: anterior à Data Zero (${fmtDate(getDataZero())}).`, false);

  const syncFin = document.getElementById('oSyncFin').checked;
  const adiantouMerc = document.getElementById('oAdiantouMerc').checked;
  const fretePagoCliente = document.getElementById('oFretePagoCliente').checked;
  const pagoMerc = true;
  const formaPag = document.getElementById('oFormaPag').value || 'Pix';
  const statusFrete = document.getElementById('oStatusFrete').value || 'Pendente';
  const pedidoNum = existing?.pedido || ('PED-' + String(db.orders.length + 1).padStart(3, '0'));

  const valorUSD = toAmount(document.getElementById('oUSD').value);
  const cotacao = toAmount(document.getElementById('oCot').value);
  const margem = toAmount(document.getElementById('oMargem').value);
  const frete = toAmount(document.getElementById('oFrete').value);
  const custo = Math.round((valorUSD * cotacao) * 100) / 100;

  const registrarSaidaEmpresa = (valor, data, forma, descBase, cat) => {
    if (valor <= 0) return;
    const ts = new Date().toISOString();
    const txUid = String(Date.now()) + '_' + Math.floor(Math.random() * 10000);
    if (forma === 'Dinheiro') {
      db.txs.unshift({ id: txUid + '_cx', type: 'expense', desc: `Retirada espécie: ${descBase}`, amount: valor, date: data, createdAt: ts, accountId: 'caixa', cat, status: 'paid', refOrderId: existing ? String(existing.id) : '' });
      db.txs.unshift({ id: txUid + '_in', type: 'income', desc: `Espécie p/ ${descBase}`, amount: valor, date: data, createdAt: ts, accountId: 'cash', cat: 'Transferência', status: 'paid', refOrderId: existing ? String(existing.id) : '' });
      db.txs.unshift({ id: txUid + '_out', type: 'expense', desc: `${descBase} (Dinheiro)`, amount: valor, date: data, createdAt: ts, accountId: 'cash', cat, status: 'paid', refOrderId: existing ? String(existing.id) : '' });
    } else {
      db.txs.unshift({ id: txUid, type: 'expense', desc: `${descBase} (${forma})`, amount: valor, date: data, createdAt: ts, accountId: 'caixa', cat, status: 'paid', refOrderId: existing ? String(existing.id) : '' });
    }
  };

  if (existing) {
    // Editar reconcilia: apaga os lançamentos antigos de mercadoria/frete deste
    // pedido e relança só o que o formulário atual manda. Recebimento/venda fica.
    const pedEsc = String(pedidoNum).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pedRx = new RegExp(`(^|[^A-Za-z0-9])${pedEsc}([^A-Za-z0-9]|$)`);
    db.txs = (db.txs || []).filter(t => {
      if (String(t.cat || '') === 'Vendas') return true;
      if (String(t.refOrderId || '') === String(existing.id)) return false;
      if (pedRx.test(String(t.desc || '')) && /Frete|Mercadoria|espécie/i.test(String(t.desc || ''))) return false;
      return true;
    });
    formTrechos.forEach(tr => { tr.synced = false; });
    if (existing) existing.adiantouSynced = false;
  }

  formTrechos.forEach(tr => {
    if (!tr.synced) {
      tr.synced = true;
      if (syncFin && (tr.quemPagou || 'Empresa') === 'Empresa') {
        registrarSaidaEmpresa(Number(tr.valor) || 0, tr.data || saidaDate, tr.forma || 'Pix', `Frete ${pedidoNum}`, 'Logística');
      }
    }
  });

  let adiantouSynced = Boolean(existing?.adiantouSynced);
  if (adiantouMerc && !adiantouSynced && syncFin && custo > 0) {
    registrarSaidaEmpresa(custo, saidaDate, formaPag, `Adiant. Mercadoria ${pedidoNum}`, 'Operação');
    adiantouSynced = true;
  }

  const payload = {
    ...(existing || {}),
    id: editId || String(Date.now()),
    pedido: pedidoNum, cliente, valorUSD, cotacao, margem, frete,
    freteCliente: Number(existing?.freteCliente) || 0,
    date: saidaDate, saida: saidaDate,
    cidadeOrigem: document.getElementById('oOrigem').value.trim(),
    cidade1: document.getElementById('oCidade1').value.trim(),
    cidade2: document.getElementById('oCidadeEntrega').value.trim(),
    formaPag, statusFrete, adiantouMerc, adiantouSynced, fretePagoCliente,
    pagoFrete: statusFrete !== 'Pendente', pagoMerc, syncFin,
    freightPayments: formTrechos,
    isFinalized: existing ? Boolean(existing.isFinalized) : false,
    finalizedAt: existing ? (existing.finalizedAt || '') : '',
    receivableAmount: 0
  };
  payload.receivableAmount = payload.isFinalized ? calcOrder(payload).fat : 0;

  if (editId) {
    const idx = db.orders.findIndex(x => String(x.id) === String(editId));
    if (idx >= 0) db.orders[idx] = payload;
    else db.orders.unshift(payload);
  } else {
    db.orders.unshift(payload);
  }

  persistDB();
  window.closeModal('orderModal');
  renderAll();
  showToast(editId ? `Pedido "${pedidoNum}" atualizado!` : `Pedido de "${cliente}" salvo EM ABERTO!`);
};

window.addFrete = async function(id) {
  const o = db.orders.find(x => String(x.id) === String(id)); if (!o) return;
  if (o.isFinalized) return showToast('Pedido já recebido.', false);
  const valorTxt = await askAppPrompt('Frete Pago', `Frete pago do pedido ${o.pedido} (R$):`, '0,00');
  if (valorTxt === null) return;
  const valor = toAmount(valorTxt);
  if (valor <= 0) return showToast('Valor inválido.', false);
  const formaTxt = await askAppPrompt('Forma de Pagamento', 'Sai da Caixa:\n1 = Dinheiro\n2 = Pix\n3 = Débito\n4 = Crédito\n5 = O cliente pagou', '2');
  const mapa = { '1': 'Dinheiro', '2': 'Pix', '3': 'Débito', '4': 'Crédito', '5': 'Cliente' };
  const forma = mapa[String(formaTxt || '').trim()] || 'Pix';
  if (!Array.isArray(o.freightPayments)) o.freightPayments = [];
  o.freightPayments.push({ id: String(Date.now()), valor, data: todayISO(), forma, quemPagou: forma === 'Cliente' ? 'Cliente' : 'Empresa', synced: true });
  if (forma === 'Dinheiro') {
    const ts = new Date().toISOString();
    const tuid = String(Date.now()) + '_frete';
    db.txs.unshift({ id: tuid + '_cx', type: 'expense', desc: `Retirada espécie: Frete ${o.pedido}`, amount: valor, date: todayISO(), createdAt: ts, accountId: 'caixa', cat: 'Logística', status: 'paid' });
    db.txs.unshift({ id: tuid + '_in', type: 'income', desc: `Espécie p/ Frete ${o.pedido}`, amount: valor, date: todayISO(), createdAt: ts, accountId: 'cash', cat: 'Transferência', status: 'paid', refOrderId: String(o.id) });
    db.txs.unshift({ id: tuid + '_out', type: 'expense', desc: `Frete ${o.pedido} (Dinheiro)`, amount: valor, date: todayISO(), createdAt: ts, accountId: 'cash', cat: 'Logística', status: 'paid' });
  } else if (forma !== 'Cliente') {
    db.txs.unshift({ id: String(Date.now()) + '_frete', type: 'expense', desc: `Frete ${o.pedido} (${forma})`, amount: valor, date: todayISO(), createdAt: new Date().toISOString(), accountId: 'caixa', cat: 'Logística', status: 'paid' });
  }
  persistDB(); renderAll(); showToast(`Frete registrado (${forma}).`);
};

window.receberPedido = function(id) {
  const o = db.orders.find(x => String(x.id) === String(id)); if (!o) return;
  if (o.isFinalized) return showToast('Este pedido já foi recebido.', false);
  if (o.pagoMerc === false) return showToast('Não pode finalizar pedido não pago. Edite e marque como pago.', false);
  const v = calcOrder(o);
  askAppConfirm('Receber Pedido', `Receber ${money(v.fat)} do pedido ${o.pedido} · ${o.cliente}? Entra na Caixa Econômica como Vendas.`, false).then(ok => {
    if (!ok) return;
    o.isFinalized = true; o.finalizedAt = new Date().toISOString(); o.receivableAmount = v.fat;
    db.txs.unshift({ id: String(Date.now()), type: 'income', desc: `Recebimento ${o.pedido} · ${o.cliente}`, amount: v.fat, date: todayISO(), createdAt: new Date().toISOString(), accountId: 'caixa', cat: 'Vendas', status: 'paid', refOrderId: o.id });
    persistDB(); renderAll(); showToast('Pedido recebido!');
  });
};

function reverterPedidoParaAberto(o, fromTx = null) {
  const v = calcOrder(o);
  const recTxs = db.txs.filter(t => String(t.refOrderId || '') === String(o.id) && t.type === 'income' && !t.estornado);
  if (fromTx && !recTxs.some(t => String(t.id) === String(fromTx.id))) recTxs.push(fromTx);
  const val = recTxs.length ? recTxs.reduce((s, t) => s + (Number(t.amount) || 0), 0) : (Number(o.receivableAmount) || v.fat);
  const anyClosed = recTxs.some(t => { const mes = String(t.date || '').slice(0, 7); return Boolean(db.fechamentos && db.fechamentos[mes]); });

  if (anyClosed) {
    recTxs.forEach(t => { t.estornado = true; });
    db.txs.unshift({ id: String(Date.now()), type: 'expense', desc: `Estorno ${o.pedido} · ${o.cliente}`, amount: val, date: todayISO(), createdAt: new Date().toISOString(), accountId: 'caixa', cat: 'Ajuste', status: 'paid' });
  } else if (recTxs.length) {
    const removeIds = new Set(recTxs.map(t => String(t.id)));
    db.txs = db.txs.filter(t => !removeIds.has(String(t.id)));
  } else if (val > 0) {
    db.txs.unshift({ id: String(Date.now()), type: 'expense', desc: `Estorno ${o.pedido} · ${o.cliente}`, amount: val, date: todayISO(), createdAt: new Date().toISOString(), accountId: 'caixa', cat: 'Ajuste', status: 'paid' });
  }

  o.isFinalized = false; o.finalizedAt = ''; o.receivableAmount = 0; o.pagoMerc = true;
  persistDB(); renderAll();
  document.getElementById('detalheModal')?.classList.add('hidden');
  if (!document.getElementById('groupTxModal').classList.contains('hidden')) window.closeModal('groupTxModal');
  showToast(`Pedido ${o.pedido} estornado: valor devolvido e pedido voltou para Em Aberto.`);
}

window.estornarPedido = function(id) {
  const o = db.orders.find(x => String(x.id) === String(id)); if (!o || !o.isFinalized) return;
  const v = calcOrder(o);
  const val = Number(o.receivableAmount) || v.fat;
  askAppConfirm('Estornar Pedido', `Estornar ${money(val)} de ${o.pedido} · ${o.cliente}? O dinheiro sai da Caixa/Extrato e o pedido volta para Em Aberto na aba Pedidos.`, false).then(ok => {
    if (ok) reverterPedidoParaAberto(o);
  });
};

window.setReciboTab = function(tab) {
  const cli = document.getElementById('recibo-pane-cli');
  const adm = document.getElementById('recibo-pane-adm');
  const bCli = document.getElementById('recibo-tab-cli');
  const bAdm = document.getElementById('recibo-tab-adm');
  if (!cli || !adm || !bCli || !bAdm) return;
  const isCli = tab === 'cli';
  cli.classList.toggle('hidden', !isCli);
  adm.classList.toggle('hidden', isCli);
  bCli.className = 'flex-1 py-2 rounded-xl text-xs font-extrabold cursor-pointer ' + (isCli ? 'bg-blue-600 text-white' : 'bg-slate-200/80 dark:bg-slate-700 text-slate-600 dark:text-slate-300');
  bAdm.className = 'flex-1 py-2 rounded-xl text-xs font-extrabold cursor-pointer ' + (!isCli ? 'bg-blue-600 text-white' : 'bg-slate-200/80 dark:bg-slate-700 text-slate-600 dark:text-slate-300');
};

window.openRecibo = function(id) {
  const o = db.orders.find(x => String(x.id) === String(id)); if (!o) return;
  const v = calcOrder(o);
  const totalCobrar = v.fat;
  const dataSaida = fmtDate(o.saida || o.date);
  const dataEntrega = o.entrega ? fmtDate(o.entrega) : 'A confirmar';
  const statusLabel = o.isFinalized ? 'Pago / Recebido' : 'Em aberto';
  const extras = `<div class="flex gap-2 mb-3 no-print-recibo"><button type="button" id="recibo-tab-cli" onclick="setReciboTab('cli')" class="flex-1 py-2 rounded-xl text-xs font-extrabold cursor-pointer bg-blue-600 text-white">Cliente</button><button type="button" id="recibo-tab-adm" onclick="setReciboTab('adm')" class="flex-1 py-2 rounded-xl text-xs font-extrabold cursor-pointer bg-slate-200/80 dark:bg-slate-700 text-slate-600 dark:text-slate-300">Administração</button></div><div id="recibo-pane-cli" class="space-y-3"><div class="qr-subbox rounded-xl p-3 space-y-1.5 text-xs"><div class="flex justify-between gap-2"><span class="text-slate-500">Cliente</span><span class="font-bold">${esc(o.cliente)}</span></div><div class="flex justify-between gap-2"><span class="text-slate-500">Pedido</span><span class="font-bold">#${esc(o.pedido)}</span></div>${o.prodDesc ? `<div class="flex justify-between gap-2"><span class="text-slate-500">Descrição</span><span class="font-bold text-right">${esc(o.prodDesc)}</span></div>` : ''}<div class="flex justify-between gap-2"><span class="text-slate-500">Data de Saída</span><span class="font-bold">${esc(dataSaida)}</span></div><div class="flex justify-between gap-2"><span class="text-slate-500">Previsão de Entrega</span><span class="font-bold">${esc(dataEntrega)}</span></div><div class="flex justify-between gap-2"><span class="text-slate-500">Situação</span><span class="font-bold">${statusLabel}</span></div><div class="pt-1.5 mt-1.5 border-t border-slate-200 dark:border-slate-700 flex justify-between gap-2"><span class="font-extrabold">Valor da Cobrança</span><span class="font-black text-emerald-600">${money(totalCobrar)}</span></div></div><button type="button" onclick="window.print()" class="no-print-recibo w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold cursor-pointer">🖨️ Imprimir Recibo</button></div><div id="recibo-pane-adm" class="hidden space-y-3 no-print-recibo"><div class="qr-subbox rounded-xl p-3 space-y-1.5 text-xs"><div class="flex justify-between gap-2"><span class="text-slate-500">Custo Mercadoria</span><span class="font-bold">${money(v.inv)}</span></div><div class="flex justify-between gap-2"><span class="text-slate-500">Margem</span><span class="font-bold">${money(v.margem)}</span></div><div class="flex justify-between gap-2"><span class="text-slate-500">Frete Líquido</span><span class="font-bold">${money(v.freteLiquido)}</span></div><div class="flex justify-between gap-2"><span class="text-slate-500">Lucro Líquido</span><span class="font-bold ${v.lucro >= 0 ? 'text-emerald-600' : 'text-rose-600'}">${money(v.lucro)}</span></div><div class="pt-1.5 mt-1.5 border-t border-slate-200 dark:border-slate-700 flex justify-between gap-2"><span class="font-extrabold">${o.isFinalized ? 'Total Recebido' : 'Total a Receber'}</span><span class="font-black text-emerald-600">${money(totalCobrar)}</span></div></div><div class="flex gap-2 no-print-recibo"><button type="button" onclick="window.print()" class="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold cursor-pointer">🖨️ Imprimir</button>${o.isFinalized ? `<button type="button" onclick="estornarPedido('${esc(o.id)}')" class="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold cursor-pointer">↩ Estornar p/ A Receber</button>` : ''}</div></div>`;
  openDetalhe({ titulo: `Recibo · #${o.pedido}`, subtitulo: `${o.cliente} · ${dataSaida}`, extras });
};

window.deleteOrder = async function(id) {
  const o = db.orders.find(x => String(x.id) === String(id)); if (!o) return;
  if (o.isFinalized) return showToast('Pedido recebido não se exclui — estorne primeiro ou exclua o cliente na Admin.', false);
  const mes = String(o.saida || o.date || '').slice(0, 7);
  if (db.fechamentos && db.fechamentos[mes]) return showToast(`Mês ${mes} fechado — não se exclui.`, false);
  const r = await askAppPrompt('Excluir Pedido', `Cancelar/Excluir ${o.pedido} · ${o.cliente}?\nTodo o histórico e lançamentos desse pedido serão apagados.\n\nDigite EXCLUIR para confirmar.`, '');
  if (String(r || '').trim().toUpperCase() !== 'EXCLUIR') return showToast('Nada foi excluído.', false);
  const ped = String(o.pedido || '').trim();
  const escapedPed = ped ? ped.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : '';
  const pedRegex = escapedPed ? new RegExp(`(^|[^A-Za-z0-9])${escapedPed}([^A-Za-z0-9]|$)`) : null;
  db.orders = db.orders.filter(x => String(x.id) !== String(id));
  db.txs = (db.txs || []).filter(t => {
    if (String(t.refOrderId || '') === String(id)) return false;
    if (pedRegex && pedRegex.test(String(t.desc || ''))) return false;
    return true;
  });
  persistDB(); renderAll(); showToast('Pedido e lançamentos vinculados excluídos.');
};

// ===== INVESTIMENTOS =====
window.addInvestimento = async function() {
  const nome = await askAppPrompt('Novo Investimento', 'Nome da pessoa ou ativo:', '');
  if (!nome || !nome.trim()) return;
  const capTxt = await askAppPrompt('Valor Aplicado', `Quanto foi aplicado em ${nome.trim()} (R$)?`, '0,00');
  if (capTxt === null) return;
  const capital = Math.max(0, toAmount(capTxt));
  const margTxt = await askAppPrompt('Margem de Retorno', `Qual o ganho/margem prevista acima de ${money(capital)} (R$)?`, '0,00');
  if (margTxt === null) return;
  const margemPrevista = Math.max(0, toAmount(margTxt));
  if (!Array.isArray(db.inv)) db.inv = [];
  const newId = 'inv_' + Date.now();
  if (capital > 0) {
    const contas = db.accounts.filter(a => !a.hidden);
    const escolha = await askAppPrompt('Conta de Origem', `Saiu de qual conta?\n${contas.map((a, k) => `${k + 1} = ${a.name}`).join('\n')}`, '1');
    const acc = contas[parseInt(String(escolha || '').trim(), 10) - 1];
    if (!acc) return showToast('Conta inválida.', false);
    if (!checkAccFunds(acc.id, capital)) return;
    const txId = String(Date.now());
    db.txs.unshift({ id: txId, type: 'expense', desc: nome.trim(), amount: capital, date: todayISO(), createdAt: new Date().toISOString(), accountId: acc.id, cat: 'Investimento', status: 'paid' });
    db.inv.unshift({ id: newId, txId, nome: nome.trim(), capital, margemPrevista, aReceber: Math.round((capital + margemPrevista) * 100) / 100, status: 'a receber' });
  } else {
    db.inv.unshift({ id: newId, nome: nome.trim(), capital: 0, margemPrevista, aReceber: margemPrevista, status: 'ativo' });
  }
  persistDB(); renderAll(); showToast('Investimento registrado.');
};

window.editarMargemInv = async function(id) {
  const i = (db.inv || []).find(x => x.id === id); if (!i) return;
  const atual = Number(i.margemPrevista) || Math.max(0, (Number(i.aReceber) || 0) - (Number(i.capital) || 0));
  const mTxt = await askAppPrompt('Margem Prevista', `Ganho previsto para ${i.nome} (R$):`, String(atual || '0,00'));
  if (mTxt === null) return;
  const margem = Math.max(0, toAmount(mTxt));
  i.margemPrevista = margem;
  i.aReceber = Math.round(((Number(i.capital) || 0) + margem) * 100) / 100;
  if (i.aReceber > 0 && i.status === 'ativo') i.status = 'a receber';
  persistDB(); renderAll(); showToast('Margem atualizada.');
};

window.aportarInv = async function(id) {
  const i = (db.inv || []).find(x => x.id === id); if (!i) return;
  const vTxt = await askAppPrompt('Aporte', `Aporte em ${i.nome} (R$):`, '0,00');
  if (vTxt === null) return;
  const valor = toAmount(vTxt);
  if (valor <= 0) return showToast('Valor inválido.', false);
  const contas = db.accounts.filter(a => !a.hidden);
  const escolha = await askAppPrompt('Conta de Origem', `Saiu de qual conta?\n${contas.map((a, k) => `${k + 1} = ${a.name}`).join('\n')}`, '1');
  const acc = contas[parseInt(String(escolha || '').trim(), 10) - 1];
  if (!acc) return showToast('Conta inválida.', false);
  if (!checkAccFunds(acc.id, valor)) return;
  i.capital = Math.round(((Number(i.capital) || 0) + valor) * 100) / 100;
  i.aReceber = Math.round(((Number(i.aReceber) || 0) + valor) * 100) / 100;
  i.status = 'a receber';
  db.txs.unshift({ id: String(Date.now()), type: 'expense', desc: `Aporte ${i.nome}`, amount: valor, date: todayISO(), createdAt: new Date().toISOString(), accountId: acc.id, cat: 'Aporte', status: 'paid', refInvId: i.id });
  persistDB(); renderAll(); showToast('Aporte registrado (neutro).');
};

window.retornoInv = async function(id) {
  const i = (db.inv || []).find(x => x.id === id); if (!i) return;
  const vTxt = await askAppPrompt('Retorno', `Quanto voltou de ${i.nome} (R$)?`, String(i.aReceber || '0,00'));
  if (vTxt === null) return;
  const valor = toAmount(vTxt);
  if (valor <= 0) return showToast('Valor inválido.', false);
  const contas = db.accounts.filter(a => !a.hidden);
  const escolha = await askAppPrompt('Conta de Destino', `Entrou em qual conta?\n${contas.map((a, k) => `${k + 1} = ${a.name}`).join('\n')}`, '1');
  const acc = contas[parseInt(String(escolha || '').trim(), 10) - 1];
  if (!acc) return showToast('Conta inválida.', false);
  const capital = Math.min(valor, Number(i.capital) || 0);
  const lucro = Math.round((valor - capital) * 100) / 100;
  if (capital > 0) db.txs.unshift({ id: String(Date.now()) + '_cap', type: 'income', desc: `Retorno capital ${i.nome}`, amount: capital, date: todayISO(), createdAt: new Date().toISOString(), accountId: acc.id, cat: 'Resgate', status: 'paid', refInvId: i.id });
  if (lucro > 0) db.txs.unshift({ id: String(Date.now()) + '_luc', type: 'income', desc: `Lucro ${i.nome}`, amount: lucro, date: todayISO(), createdAt: new Date().toISOString(), accountId: acc.id, cat: 'Investimento', status: 'paid', refInvId: i.id });
  i.capital = Math.round(((Number(i.capital) || 0) - capital) * 100) / 100;
  i.aReceber = Math.max(0, Math.round(((Number(i.aReceber) || 0) - valor) * 100) / 100);
  i.status = i.aReceber > 0 ? 'a receber' : 'recebido';
  persistDB(); renderAll(); showToast('Retorno registrado.');
};

window.deleteInv = async function(id) {
  const i = (db.inv || []).find(x => String(x.id) === String(id));
  if (!i) return;
  const r = await askAppPrompt('Excluir Investimento', `Excluir "${i.nome}" (${money(i.capital)})?\nOs lançamentos vinculados serão removidos e o saldo da conta volta ao normal.\n\nDigite EXCLUIR para confirmar.`, '');
  if (String(r || '').trim().toUpperCase() !== 'EXCLUIR') return showToast('Nada foi excluído.', false);
  db.inv = (db.inv || []).filter(x => String(x.id) !== String(id));
  db.txs = (db.txs || []).filter(t => String(t.refInvId || '') !== String(i.id) && (!i.txId || (String(t.id) !== String(i.txId) && String(t.refEstornoId || '') !== String(i.txId))));
  persistDB(); renderAll(); showToast('Investimento excluído.');
};

// ===== RENDER PEDIDOS =====
window.renderOrders = function() {
  const visOrders = (db.orders || []).filter(isOrderVisibleD0);
  let inv = 0, fat = 0, lucro = 0;
  visOrders.forEach(o => { const v = calcOrder(o); inv += v.inv; fat += v.fat; lucro += v.lucro; });
  document.getElementById('ord-count').textContent = visOrders.length;
  document.getElementById('ord-inv').textContent = money(inv);
  document.getElementById('ord-fat').textContent = money(fat);
  document.getElementById('ord-profit').textContent = money(lucro);

  const q = (document.getElementById('ord-search').value || '').toLowerCase().trim();
  const list = visOrders
    .filter(o => !q || (o.pedido || '').toLowerCase().includes(q) || (o.cliente || '').toLowerCase().includes(q) || (o.prodDesc || '').toLowerCase().includes(q))
    .slice()
    .sort((a, b) => Number(Boolean(a.isFinalized)) - Number(Boolean(b.isFinalized)));

  document.getElementById('ord-list').innerHTML = list.length ? list.map(o => {
    const v = calcOrder(o);
    const selo = o.isFinalized
      ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600">Recebido</span>'
      : '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600">Ativo</span>';
    const acoes = o.isFinalized
      ? `<button type="button" onclick="openRecibo('${esc(o.id)}')" class="text-[10px] bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold px-2 py-1 rounded-lg cursor-pointer">🧾 Recibo</button>`
      : `<button type="button" onclick="openOrderModal('${esc(o.id)}')" class="text-[10px] bg-slate-200/80 dark:bg-slate-700 font-bold px-2 py-1 rounded-lg cursor-pointer">Editar</button><button type="button" onclick="addFrete('${esc(o.id)}')" class="text-[10px] bg-slate-200/80 dark:bg-slate-700 font-bold px-2 py-1 rounded-lg cursor-pointer">+ Frete</button><button type="button" onclick="openRecibo('${esc(o.id)}')" class="text-[10px] bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold px-2 py-1 rounded-lg cursor-pointer">🧾 Recibo</button><button type="button" onclick="deleteOrder('${esc(o.id)}')" class="text-xs bg-rose-500/15 text-rose-500 font-bold px-2 py-1 rounded-lg cursor-pointer">✕</button>`;
    return `<div class="p-4 space-y-1.5"><div class="flex justify-between items-center gap-2"><div class="min-w-0"><p class="font-extrabold text-sm text-slate-900 dark:text-white truncate">${esc(o.pedido)} · ${esc(o.cliente)}</p><p class="text-[11px] text-slate-500 truncate">${fmtDate(o.saida || o.date)}${o.prodDesc ? ' · ' + esc(o.prodDesc) : ''} · Fat: ${money(v.fat)}</p></div><div class="flex items-center gap-2 shrink-0">${selo}</div></div><div class="flex justify-between items-center gap-2"><span class="text-[10px] text-slate-500">Frete líq: ${money(v.freteLiquido)} · est ${money(v.fretePrevisto)}</span><div class="flex items-center gap-1.5 shrink-0">${acoes}</div></div><div class="flex justify-between items-center"><span class="text-[11px] font-bold ${v.lucro >= 0 ? 'text-emerald-600' : 'text-rose-600'}">Lucro ${money(v.lucro)}</span><span class="text-[10px] text-slate-400">custo ${money(v.inv)}${o.pagoMerc === false ? ' · NÃO PAGO' : ''}</span></div></div>`;
  }).join('') : '<p class="p-10 text-center text-sm text-slate-400">Nenhum pedido encontrado.</p>';
};

// ===== FINANÇAS — render =====
function getCardStyle(id) {
  if (id === 'cash') return 'from-emerald-600 to-emerald-400';
  if (id === 'caixa') return 'from-blue-700 to-blue-500';
  if (id === 'nubank') return 'from-purple-700 to-purple-500';
  if (id === 'c6') return 'from-slate-800 to-slate-600';
  if (id === 'inter') return 'from-orange-600 to-orange-400';
  if (id === 'card_riachuelo') return 'from-zinc-800 to-neutral-900';
  if (id === 'card_neon') return 'from-cyan-400 to-sky-500';
  if (id === 'card_htn') return 'from-neutral-800 to-stone-900';
  if (id === 'card_pernambucana') return 'from-blue-700 to-blue-800';
  return 'from-slate-700 to-slate-500';
}

function renderTxRow(t) {
  const inc = t.type === 'income';
  const isInvOut = t.cat === 'Investimento' && !inc;
  const isClassify = t.cat === 'A Classificar' || t.status === 'pending' || t.accountId === 'pending';
  const accName = db.accounts.find(a => a.id === t.accountId)?.name || db.cards.find(c => c.id === t.accountId)?.name || (t.accountId === 'pending' ? 'A Classificar' : t.accountId);
  const iconBg = isClassify ? 'bg-sky-500/15 text-sky-500' : (isInvOut ? 'bg-orange-500/15 text-orange-500' : (inc ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30' : 'bg-rose-100 text-rose-600 dark:bg-rose-900/30'));
  const valCls = isClassify ? 'text-sky-600 dark:text-sky-400' : (isInvOut ? 'text-orange-500' : (inc ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'));
  const iconChar = isClassify ? '🏷️' : (isInvOut ? '📈' : (inc ? '↙' : '↗'));
  const signChar = isClassify ? '•' : (isInvOut ? '↗' : (inc ? '+' : '−'));
  return `<div onclick="openDetalheTx('${esc(t.id)}')" class="p-3.5 flex items-center justify-between gap-2 hover:bg-slate-50/70 dark:hover:bg-slate-800/50 cursor-pointer ${isClassify ? 'border-l-2 border-sky-500 bg-sky-500/5' : ''}"><div class="flex items-center gap-2.5 min-w-0"><div class="w-8 h-8 rounded-xl ${iconBg} flex items-center justify-center font-bold shrink-0 text-xs">${iconChar}</div><div class="min-w-0"><p class="text-xs font-bold ${isClassify ? 'text-sky-700 dark:text-sky-300' : 'text-slate-800 dark:text-slate-200'} truncate">${esc(shortenDesc(t.desc))}</p><p class="text-[10px] ${isClassify ? 'text-sky-600/80 dark:text-sky-400/80' : 'text-slate-500'} truncate">${fmtDateTime(t.date, t.createdAt)} · ${isInvOut ? 'Investimento (Ativo)' : esc(t.cat || 'Geral')} · ${esc(accName)}${t.paymentMethod ? ' · ' + esc(t.paymentMethod) : ''}${t.status === 'pending' ? ' · Classificar' : ''}</p></div></div><div class="flex items-center gap-1.5 shrink-0"><span class="text-xs font-black ${valCls}">${signChar} ${money(t.amount)}</span><button type="button" onclick="event.stopPropagation();estornarTx('${esc(t.id)}')" title="Estornar" class="text-[11px] px-1.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-200 hover:text-blue-500 cursor-pointer">↩</button><button type="button" onclick="event.stopPropagation();deleteTx('${esc(t.id)}')" title="Excluir" class="text-[11px] px-1.5 py-1 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 font-bold cursor-pointer">✕</button></div></div>`;
}

window.openGroupTxModal = function(dateKey, catKey) {
  const f = document.getElementById('fin-filter')?.value || 'all';
  const items = db.txs.filter(t => {
    if ((t.date || '') !== dateKey) return false;
    if ((t.cat || 'Geral') !== catKey) return false;
    if (f !== 'all' && t.type !== f) return false;
    return true;
  });
  document.getElementById('gtxTitle').textContent = `${catKey} · ${fmtDate(dateKey)}`;
  document.getElementById('gtxSub').textContent = `${items.length} lançamento(s)`;
  document.getElementById('gtxList').innerHTML = items.map(renderTxRow).join('');
  document.getElementById('groupTxModal').classList.remove('hidden');
};

window.renderFinance = function() {
  const accountOrder = ['cash', 'caixa', 'nubank', 'c6', 'inter'];
  const orderedAccounts = db.accounts.filter(a => !a.hidden).slice().sort((a, b) => {
    const ia = accountOrder.indexOf(a.id);
    const ib = accountOrder.indexOf(b.id);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });

  const getBankBadge = id => {
    if (id === 'cash') return '<span class="w-6 h-6 rounded-lg bg-white/20 border border-white/30 flex items-center justify-center shrink-0"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg></span>';
    if (id === 'caixa') return '<span class="w-6 h-6 rounded-lg bg-white text-[#005CA9] font-black text-[11px] flex items-center justify-center shrink-0 shadow-xs"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 5l14 14" stroke="#005CA9" stroke-width="4" stroke-linecap="round"/><path d="M19 5L5 19" stroke="#F39200" stroke-width="4" stroke-linecap="round"/></svg></span>';
    if (id === 'nubank') return '<span class="w-6 h-6 rounded-lg bg-white text-[#820AD1] font-black text-[10px] tracking-tighter flex items-center justify-center shrink-0 shadow-xs">Nu</span>';
    if (id === 'c6') return '<span class="w-6 h-6 rounded-lg bg-slate-950 text-white border border-white/30 font-black text-[10px] tracking-tighter flex items-center justify-center shrink-0">C6</span>';
    if (id === 'inter') return '<span class="w-6 h-6 rounded-lg bg-white text-[#FF7A00] font-black text-[8px] tracking-tighter flex items-center justify-center shrink-0 shadow-xs">inter</span>';
    return '<span class="w-6 h-6 rounded-lg bg-white/20 border border-white/30 flex items-center justify-center text-[10px] font-black shrink-0">$</span>';
  };

  let totalBal = 0;
  document.getElementById('accounts-container').innerHTML = orderedAccounts.map(a => {
    const b = calcBal(a.id);
    totalBal += b;
    const customBg = a.color?.bg ? `style="background:${esc(a.color.bg)}"` : '';
    const gradClass = a.color?.bg ? '' : `bg-gradient-to-br ${getCardStyle(a.id)}`;
    return `<div onclick="handleAccountTap('${esc(a.id)}')" ondblclick="openAccountStatement('${esc(a.id)}')" class="fin-card-uniform ${gradClass} p-3.5 rounded-2xl shadow-md cursor-pointer transition hover:shadow-lg text-white" ${customBg}><div class="flex items-center justify-between gap-1.5"><div class="flex items-center gap-2 min-w-0">${getBankBadge(a.id)}<span class="text-xs font-bold truncate">${esc(a.name)}</span></div><div class="flex items-center gap-1 shrink-0"><button type="button" onclick="event.stopPropagation();openColorModal('account','${esc(a.id)}')" class="text-xs opacity-85 hover:opacity-100 cursor-pointer" title="Cor">🎨</button><button type="button" onclick="event.stopPropagation();editAccountOpening('${esc(a.id)}')" class="text-xs opacity-85 hover:opacity-100 cursor-pointer" title="Ajustar saldo">✏️</button></div></div><div class="mt-2"><p class="card-num-boost font-black text-white">${money(b)}</p><p class="text-[10px] text-white/80 mt-0.5">2x toque p/ extrato</p></div></div>`;
  }).join('');

  const chipSvg = '<svg width="24" height="18" viewBox="0 0 28 20" fill="none" class="shrink-0"><rect x="0.5" y="0.5" width="27" height="19" rx="4" fill="#FDE68A" fill-opacity="0.92" stroke="#D97706" stroke-opacity="0.65"/><path d="M9 1v18M19 1v18M1 10h8M19 10h8" stroke="#B45309" stroke-opacity="0.55" stroke-width="1.2"/></svg>';
  const nfcSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="opacity-75 shrink-0"><path d="M8.5 16.5a6.5 6.5 0 0 1 0-9"/><path d="M12 19a10 10 0 0 1 0-14"/><path d="M5 14a3 3 0 0 1 0-4"/></svg>';

  const getCardBrandBadge = (id) => {
    if (id === 'card_neon') return '<svg width="36" height="14" viewBox="0 0 48 16" fill="none" class="shrink-0 pb-0.5 opacity-95" aria-label="Visa"><text x="2" y="13" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-style="italic" font-size="14" letter-spacing="0.5">VISA</text></svg>';
    if (id === 'card_pernambucana') return '<svg width="34" height="16" viewBox="0 0 44 18" fill="none" class="shrink-0 pb-0.5 opacity-95" aria-label="Elo"><text x="1" y="13" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="14" letter-spacing="-0.5">elo</text><circle cx="33" cy="5.5" r="2.2" fill="#FACC15"/><circle cx="38" cy="9" r="2.2" fill="#38BDF8"/><circle cx="33" cy="12.5" r="2.2" fill="#EF4444"/></svg>';
    if (id === 'card_htn') return '<svg width="38" height="16" viewBox="0 0 48 18" fill="none" class="shrink-0 pb-0.5 opacity-95" aria-label="HTN"><text x="1" y="13.5" fill="#FFFFFF" font-family="Arial,sans-serif" font-weight="900" font-size="13" letter-spacing="-0.4">htn</text><polygon points="28,4 37,9 28,14" fill="#9AE03B"/><polygon points="28,11 33,14 28,14" fill="#FFFFFF"/></svg>';
    return '<div class="flex -space-x-1.5 opacity-90 shrink-0 pb-0.5" title="Mastercard"><span class="w-4 h-4 rounded-full bg-rose-500/90 border border-white/40"></span><span class="w-4 h-4 rounded-full bg-amber-400/90 border border-white/40"></span></div>';
  };

  document.getElementById('cards-container').innerHTML = db.cards.map(c => {
    const lim = Number(c.limit) || 0, bill = Number(c.bill) || 0, avail = Math.max(0, lim - bill);
    const pct = lim > 0 ? Math.min(100, (bill / lim) * 100) : 0;
    const customBg = c.color?.bg ? `style="background:${esc(c.color.bg)}"` : '';
    const gradClass = c.color?.bg ? '' : `bg-gradient-to-br ${getCardStyle(c.id)}`;
    return `<div onclick="handleCardTap('${esc(c.id)}')" class="fin-card-uniform cc-physical ${gradClass} p-3.5 rounded-2xl cursor-pointer transition hover:shadow-lg text-white" ${customBg}><div class="flex justify-between items-center gap-1"><div class="flex items-center gap-1.5 min-w-0">${chipSvg}${nfcSvg}<span class="text-xs font-extrabold truncate ml-0.5">${esc(c.name)}</span></div><div class="flex items-center gap-1 shrink-0"><button type="button" onclick="event.stopPropagation();openColorModal('card','${esc(c.id)}')" class="text-xs opacity-85 hover:opacity-100 cursor-pointer" title="Cor">🎨</button><button type="button" onclick="event.stopPropagation();openEditCardModal('${esc(c.id)}')" class="text-xs opacity-85 hover:opacity-100 cursor-pointer" title="Ajustar cartão">✏️</button></div></div><div class="my-1 flex items-end justify-between gap-2"><div class="min-w-0"><p class="text-[10px] text-white/80">Disponível: <b class="font-bold text-white">${money(avail)}</b></p><p class="text-sm font-black text-white">Fatura: ${money(bill)}</p></div>${getCardBrandBadge(c.id)}</div><div class="w-full bg-black/25 h-1.5 rounded-full overflow-hidden"><div class="bg-white h-full rounded-full" style="width:${pct}%"></div></div></div>`;
  }).join('');

  const recOrders = (db.orders || []).filter(o => !o.isFinalized && isOrderVisibleD0(o)).reduce((s, o) => s + calcOrder(o).fat, 0);
  const rec = Math.round(recOrders * 100) / 100;
  document.getElementById('fin-receber').textContent = money(rec);
  const recCard = document.getElementById('fin-receber-card');
  if (recCard) recCard.classList.toggle('opacity-40', rec < 0.005);

  const hide = Boolean(db.isPatrimonioHidden);
  document.getElementById('fin-patrimonio').textContent = hide ? 'R$ ••••••' : money(totalBal + rec);
  document.getElementById('btn-patrimonio-eye').textContent = hide ? '🙈' : '👁️';

  const f = document.getElementById('fin-filter').value;
  const days = Math.min(45, parseInt(document.getElementById('fin-period')?.value || '30', 10));
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  const d0 = getDataZero();
  const cutoffStr0 = `${cutoff.getFullYear()}-${String(cutoff.getMonth()+1).padStart(2,'0')}-${String(cutoff.getDate()).padStart(2,'0')}`;
  let cutoffStr = cutoffStr0;
  if (d0 && cutoffStr < d0) cutoffStr = d0;

  const list = db.txs.filter(t => {
    if (!isTxVisibleD0(t)) return false;
    if (t.cat === 'Investimento' && t.type === 'expense') return false;
    if (t.cat === 'Aporte') return false;
    if (f !== 'all' && t.type !== f) return false;
    if (t.date && t.date < cutoffStr) return false;
    return true;
  });

  if (!list.length) {
    document.getElementById('fin-list').innerHTML = `<p class="p-8 text-center text-sm text-slate-400">Sem lançamentos nos últimos ${days} dias.</p>`;
    return;
  }

  const groups = [];
  const groupMap = new Map();
  list.forEach(t => {
    const dKey = t.date || todayISO();
    const cKey = t.cat || 'Geral';
    const key = `${dKey}__${cKey}`;
    if (!groupMap.has(key)) {
      const g = { date: dKey, cat: cKey, items: [], net: 0 };
      groupMap.set(key, g);
      groups.push(g);
    }
    const g = groupMap.get(key);
    g.items.push(t);
    g.net += t.type === 'income' ? (Number(t.amount) || 0) : -(Number(t.amount) || 0);
  });

  document.getElementById('fin-list').innerHTML = groups.map(g => {
    if (g.items.length === 1) return renderTxRow(g.items[0]);
    const isPos = g.net >= 0;
    const absTot = Math.abs(g.net);
    return `<button type="button" onclick="openGroupTxModal('${esc(g.date)}','${esc(g.cat)}')" class="w-full text-left p-3.5 flex items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-slate-800/50 cursor-pointer"><div class="min-w-0"><p class="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">${esc(g.cat)} · ${g.items.length} lançamentos</p><p class="text-[10px] text-slate-500">${fmtDate(g.date)} · toque para detalhes</p></div><div class="flex items-center gap-2 shrink-0"><span class="text-xs font-black ${isPos ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}">${isPos ? '+' : '−'} ${money(absTot)}</span><span class="text-slate-400 text-xs font-black">›</span></div></button>`;
  }).join('');
};

// ===== ADMIN =====
window.admTab = window.admTab || 'pedidos';

window.calcNegocioMes = function(ym) {
  ym = ym || todayISO().slice(0, 7);
  const c = db.txs.filter(t => isTxVisibleD0(t) && t.accountId === 'caixa' && t.status !== 'pending' && String(t.date || '').slice(0, 7) === ym);
  const ent = c.filter(t => t.type === 'income' && !isNeutroTx(t)).reduce((s, t) => s + (Number(t.amount) || 0), 0);
  const prolabore = c.filter(t => t.type === 'expense' && (t.cat === 'Pró-labore' || t.cat === 'Transferência')).reduce((s, t) => s + (Number(t.amount) || 0), 0);
  const saiOp = c.filter(t => t.type === 'expense' && !isNeutroTx(t) && t.cat !== 'Pró-labore').reduce((s, t) => s + (Number(t.amount) || 0), 0);
  const sai = saiOp + prolabore;
  const r2 = v => Math.round(v * 100) / 100;
  return { ent: r2(ent), sai: r2(sai), saiOp: r2(saiOp), prolabore: r2(prolabore), res: r2(ent - sai) };
};

window.calcAReceber = function() {
  return (db.orders || []).filter(o => !o.isFinalized && isOrderVisibleD0(o)).map(o => ({ o, v: calcOrder(o) }));
};

window.getRanking = function(ym) {
  const cm = {};
  if (!ym) {
    (db.clients || []).forEach(cl => {
      const name = String(cl.name || '').trim();
      if (!name) return;
      const key = name.toLowerCase();
      if (!cm[key]) cm[key] = { name, count: 0, lucro: 0, fat: 0, meses: new Set() };
    });
  }
  (db.orders || []).forEach(o => {
    if (!isOrderVisibleD0(o)) return;
    if (ym && String(o.saida || o.date || '').slice(0, 7) !== ym) return;
    const v = calcOrder(o);
    const name = (o.cliente || 'Cliente').trim();
    const key = name.toLowerCase();
    if (!cm[key]) cm[key] = { name, count: 0, lucro: 0, fat: 0, meses: new Set() };
    cm[key].count++; cm[key].lucro += v.lucro; cm[key].fat += v.fat;
    cm[key].meses.add(String(o.saida || o.date || '').slice(0, 7));
  });
  return Object.values(cm).sort((a, b) => b.lucro - a.lucro || a.name.localeCompare(b.name));
};



function renderAdmin() {
  const view = document.getElementById('view-admin'); if (!view) return;
  const ym = todayISO().slice(0, 7);
  const cn = calcNegocioMes(ym);
  document.getElementById('adm-cn-mes').textContent = ym.slice(5, 7) + '/' + ym.slice(0, 4);
  document.getElementById('adm-cn-ent').textContent = money(cn.ent);
  document.getElementById('adm-cn-sai').textContent = money(cn.sai);
  const resEl = document.getElementById('adm-cn-res');
  resEl.textContent = money(cn.res);
  resEl.className = 'text-sm font-black num-align ' + (cn.res >= 0 ? 'text-emerald-600' : 'text-rose-600');

  const bensTot = (db.bens || []).reduce((s, b) => s + (Number(b.valor) || 0), 0);
  const bensEl = document.getElementById('adm-bens-total');
  if (bensEl) bensEl.textContent = money(bensTot);


  document.querySelectorAll('[data-adm-tab]').forEach(b => {
    const on = b.dataset.admTab === window.admTab;
    b.className = 'py-2.5 rounded-xl text-xs font-extrabold cursor-pointer ' + (on ? 'bg-blue-600 text-white' : 'bg-slate-200/80 dark:bg-slate-700/70 text-slate-600 dark:text-slate-300');
  });

  document.getElementById('adm-tab-pedidos').classList.toggle('hidden', window.admTab !== 'pedidos');
  document.getElementById('adm-tab-relatorio').classList.toggle('hidden', window.admTab !== 'relatorio');

  if (window.admTab === 'pedidos') renderAdmPedidos();
  else renderAdmRelatorio();
}
window.renderAdmin = renderAdmin;

function renderAdmPedidos() {
  const list = (db.orders || []).filter(isOrderVisibleD0).slice().sort((a, b) => String(b.saida || b.date || '').localeCompare(String(a.saida || a.date || '')));
  document.getElementById('adm-historico').innerHTML = list.length ? list.map(o => {
    const v = calcOrder(o);
    const st = o.isFinalized ? '<span class="text-[9px] font-extrabold px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600">RECEBIDO</span>' : '<span class="text-[9px] font-extrabold px-1.5 py-0.5 rounded-full bg-amber-500/15 text-amber-600">ABERTO</span>';
    return `<button type="button" data-pedido="${esc(o.id)}" onclick="openDetalhePedido(this.dataset.pedido)" class="w-full text-left p-3 flex justify-between items-center gap-2 hover:bg-slate-50/70 dark:hover:bg-slate-800/50 cursor-pointer"><div class="min-w-0"><p class="text-xs font-bold text-slate-900 dark:text-white truncate">#${esc(o.pedido)} · ${esc(o.cliente)}</p><p class="text-[10px] text-slate-500 mt-0.5">${fmtDate(o.saida || o.date)} ${st}</p></div><div class="text-right shrink-0"><p class="text-xs font-black text-slate-900 dark:text-white">Fat ${money(v.fat)}</p><p class="text-[10px] text-slate-500">Inv ${money(v.inv)}</p><p class="text-[10px] font-bold ${v.lucro >= 0 ? 'text-emerald-600' : 'text-rose-600'}">Lucro ${money(v.lucro)}</p></div></button>`;
  }).join('') : '<p class="p-6 text-center text-xs text-slate-400">Nenhum pedido.</p>';

  const rank = getRanking();
  document.getElementById('adm-ranking').innerHTML = rank.length ? rank.map((c, i) => `<div class="p-3 flex justify-between items-center gap-2 hover:bg-slate-50/70 dark:hover:bg-slate-800/50 ${i === 0 ? 'bg-blue-500/10' : ''}"><button type="button" data-cliente="${esc(c.name)}" onclick="openDetalheCliente(this.dataset.cliente)" class="flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer"><span class="w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-black shrink-0 ${i === 0 ? 'bg-blue-600 text-white' : 'bg-slate-200/80 dark:bg-slate-700'}">${i + 1}</span><div class="min-w-0"><p class="text-xs font-bold text-slate-900 dark:text-white truncate">${esc(c.name)}</p><p class="text-[10px] text-slate-500">${c.count} pedido(s) · ${c.meses.size} mês(es) · toque p/ ver</p></div></button><div class="flex items-center gap-2 shrink-0"><p class="text-xs font-black text-emerald-600">${money(c.lucro)}</p><button type="button" data-cliente="${esc(c.name)}" onclick="deleteClient(this.dataset.cliente)" title="Excluir cliente" class="w-7 h-7 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-500 text-xs font-black flex items-center justify-center cursor-pointer">✕</button></div></div>`).join('') : '<p class="p-6 text-center text-xs text-slate-400">Sem clientes.</p>';
}

function renderAdmRelatorio() {
  if (!Array.isArray(db.inv)) db.inv = [];
  let invChanged = false;
  (db.txs || []).forEach(t => {
    if (t.cat === 'Investimento' && t.type === 'expense' && t.status === 'paid') {
      const exists = db.inv.some(i => String(i.txId || '') === String(t.id) || (String(i.nome || '').trim().toLowerCase() === String(t.desc || '').trim().toLowerCase() && Math.abs((Number(i.capital) || 0) - (Number(t.amount) || 0)) < 0.01));
      if (!exists) {
        const amt = Number(t.amount) || 0;
        db.inv.unshift({ id: 'inv_' + t.id, txId: t.id, nome: t.desc || 'Investimento', capital: amt, margemPrevista: 0, aReceber: amt, status: 'a receber' });
        invChanged = true;
      }
    }
  });
  if (invChanged) persistDB();

  const inv = (db.inv || []).filter(isInvVisibleD0);
  const apl = inv.reduce((s, i) => s + (Number(i.capital) || 0), 0);
  const open = inv.filter(i => i.status !== 'recebido').reduce((s, i) => s + (Number(i.aReceber) || 0), 0);
  const ret = inv.filter(i => i.status === 'recebido').reduce((s, i) => s + (Number(i.capital) || 0), 0);
  const aplEl = document.getElementById('adm-inv-apl');
  aplEl.textContent = money(apl);
  aplEl.className = 'text-sm font-black text-orange-500 mt-0.5';
  document.getElementById('adm-inv-ret').textContent = money(ret);
  const openEl = document.getElementById('adm-inv-open');
  openEl.textContent = money(open);
  openEl.className = 'text-sm font-black text-orange-500 mt-0.5';

  document.getElementById('adm-inv-list').innerHTML = inv.length ? inv.map(i => {
    const margem = Number(i.margemPrevista) || Math.max(0, (Number(i.aReceber) || 0) - (Number(i.capital) || 0));
    return `<div class="qr-subbox rounded-xl p-3 border-l-4 border-orange-500 flex items-center justify-between gap-2"><div class="min-w-0"><p class="text-xs font-bold text-slate-900 dark:text-white truncate">${esc(i.nome)}</p><p class="text-[10px] text-slate-500 truncate">${esc(i.status || 'a receber')} · <span class="text-orange-500 font-bold">Aplicado ${money(i.capital)}</span> · <span class="text-emerald-500 font-bold">Lucro +${money(margem)}</span></p><p class="text-[10px] font-bold text-orange-500 truncate">A receber: ${money(i.aReceber)}</p></div><div class="flex flex-col items-end gap-1 shrink-0"><span class="text-xs font-black text-emerald-500">+ ${money(margem)}</span><div class="flex gap-1"><button type="button" onclick="editarMargemInv('${esc(i.id)}')" class="text-[10px] bg-slate-200/80 dark:bg-slate-700 font-bold px-2 py-1 rounded-lg cursor-pointer">Margem</button><button type="button" onclick="aportarInv('${esc(i.id)}')" class="text-[10px] bg-slate-800 text-white font-bold px-2 py-1 rounded-lg cursor-pointer">Aportar</button><button type="button" onclick="retornoInv('${esc(i.id)}')" class="text-[10px] bg-emerald-600 text-white font-bold px-2 py-1 rounded-lg cursor-pointer">Retorno</button><button type="button" onclick="deleteInv('${esc(i.id)}')" title="Excluir investimento" class="text-[10px] bg-rose-500/15 text-rose-500 font-black px-2 py-1 rounded-lg cursor-pointer">✕</button></div></div></div>`;
  }).join('') : '<p class="text-center text-xs text-slate-400 py-2">Nenhum investimento.</p>';

  const d0Ym = getDataZero() ? getDataZero().slice(0, 7) : '';
  const filtro = document.getElementById('adm-rel-filter');
  const meses = new Set([...db.txs.filter(isTxVisibleD0).map(t => String(t.date || '').slice(0, 7)).filter(y => y.length === 7 && (!d0Ym || y >= d0Ym)), todayISO().slice(0, 7)]);
  const mesesArr = [...meses].sort().reverse();
  const cur = filtro.value;
  filtro.innerHTML = '<option value="all">Tudo</option>' + mesesArr.map(y => `<option value="${y}">${y.slice(5, 7)}/${y.slice(0, 4)}</option>`).join('');
  if ([...filtro.options].some(o => o.value === cur)) filtro.value = cur;

  const sel = filtro.value;
  const list = (db.txs || []).filter(t => {
    if (!isTxVisibleD0(t)) return false;
    if (sel !== 'all' && String(t.date || '').slice(0, 7) !== sel) return false;
    return true;
  }).slice(0, 300);

  document.getElementById('adm-rel-list').innerHTML = list.length ? list.map(t => {
    const inc = t.type === 'income';
    const accName = db.accounts.find(a => a.id === t.accountId)?.name || db.cards.find(c => c.id === t.accountId)?.name || t.accountId;
    const isInvOut = t.cat === 'Investimento' && !inc;
    const neutro = isNeutroTx(t);
    const badgeCls = isInvOut ? 'bg-orange-500/15 text-orange-500' : (neutro ? 'bg-slate-200/80 text-slate-600 dark:bg-slate-700 dark:text-slate-300' : (inc ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'));
    const icon = isInvOut ? '📈' : (neutro ? '⇄' : (inc ? '↙' : '↗'));
    const valCls = isInvOut ? 'text-orange-500' : (neutro ? 'text-slate-500' : (inc ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'));
    return `<button type="button" data-tx="${esc(t.id)}" onclick="openDetalheTx(this.dataset.tx)" class="w-full text-left p-3 hover:bg-blue-500/10 active:bg-blue-500/15 transition flex items-center justify-between gap-2.5 cursor-pointer"><div class="flex items-center gap-2.5 min-w-0"><div class="w-8 h-8 rounded-xl ${badgeCls} flex items-center justify-center font-black text-xs shrink-0">${icon}</div><div class="min-w-0"><p class="text-xs font-black ${valCls}">${inc ? '+' : '−'} ${money(t.amount)}</p><p class="text-[11px] font-bold text-slate-800 dark:text-slate-200 truncate">${esc(t.desc)}</p><p class="text-[10px] text-slate-400 truncate">${fmtDateTime(t.date, t.createdAt)} · ${esc(accName)} · ${esc(t.cat || '')}</p></div></div><span class="px-2 py-1 rounded-lg bg-blue-500/15 text-blue-600 dark:text-blue-300 text-[10px] font-extrabold shrink-0">Ver ›</span></button>`;
  }).join('') : '<p class="p-6 text-center text-xs text-slate-400">Sem lançamentos.</p>';
}


// ===== DIÁRIO DE BORDO DENTRO DO FECHAMENTO =====
window.getMetasCapital = function() {
  const m = db.metasCapital || {};
  let meta1 = Number(m.meta1) || 35000;
  let meta2 = Number(m.meta2) || 60000;
  if (meta1 <= 0) meta1 = 35000;
  if (meta2 <= meta1) meta2 = meta1 + 25000;
  return { meta1, meta2 };
};

window.editMetaCapital = async function(n) {
  const metas = getMetasCapital();
  const atual = n === 1 ? metas.meta1 : metas.meta2;
  const txt = await askAppPrompt('Meta ' + n + ' de Capital de Giro', 'Novo valor da Meta ' + n + ' (R$):', String(atual));
  if (txt === null || txt === undefined || String(txt).trim() === '') return;
  const valor = toAmount(txt);
  if (!(valor > 0)) return showToast('Valor inválido para a meta.', false);
  if (n === 1 && valor >= metas.meta2) return showToast('A Meta 1 precisa ser menor que a Meta 2 (' + money(metas.meta2) + ').', false);
  if (n === 2 && valor <= metas.meta1) return showToast('A Meta 2 precisa ser maior que a Meta 1 (' + money(metas.meta1) + ').', false);
  if (!db.metasCapital || typeof db.metasCapital !== 'object') db.metasCapital = { meta1: 35000, meta2: 60000 };
  db.metasCapital[n === 1 ? 'meta1' : 'meta2'] = valor;
  persistDB();
  desenhaFechamento();
  if (typeof renderAdmin === 'function') renderAdmin();
  showToast('Meta ' + n + ' ajustada para ' + money(valor) + '.');
};

window.calcDiarioMes = function(ym) {
  ym = ym || todayISO().slice(0, 7);
  const pfAcc = ['c6', 'nubank', 'inter', 'cash'];
  const saldoPF = Math.round(pfAcc.reduce((s, id) => s + calcBal(id), 0) * 100) / 100;
  const saldoPJ = calcBal('caixa');
  const teto = calcTeto(ym);
  const cn = calcNegocioMes(ym);
  const noMes = t => String(t.date || '').slice(0, 7) === ym;
  const venceMes = t => String(t.dueDate || t.date || '').slice(0, 7) === ym;
  const ordena = arr => arr.slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  const pfPaid = ordena(db.txs.filter(t => isTxVisibleD0(t) && pfAcc.includes(t.accountId) && t.status !== 'pending' && noMes(t)));
  const pfPending = ordena(db.txs.filter(t => isTxVisibleD0(t) && pfAcc.includes(t.accountId) && t.status === 'pending' && t.type === 'expense' && venceMes(t)));
  const pjPaid = ordena(db.txs.filter(t => isTxVisibleD0(t) && t.accountId === 'caixa' && t.status !== 'pending' && noMes(t)));
  const pjPending = ordena(db.txs.filter(t => isTxVisibleD0(t) && t.accountId === 'caixa' && t.status === 'pending' && t.type === 'expense' && venceMes(t)));
  const pendentesPF = Math.round(pfPending.reduce((s, t) => s + (Number(t.amount) || 0), 0) * 100) / 100;
  const cartoesTotal = Math.round((db.cards || []).reduce((s, c) => s + Math.max(0, Number(c.bill) || 0), 0) * 100) / 100;
  const aPagarPF = Math.round((pendentesPF + cartoesTotal) * 100) / 100;
  const faltaReceberPJ = Math.max(0, Math.round((teto.limit - cn.prolabore) * 100) / 100);
  const projecaoPF = Math.round((saldoPF + faltaReceberPJ - aPagarPF) * 100) / 100;
  const invAReceber = Math.round((db.inv || []).filter(i => i.status !== 'recebido').reduce((s, i) => s + (Number(i.aReceber) || 0), 0) * 100) / 100;
  return { ym, saldoPF, saldoPJ, teto, cn, pfPaid, pfPending, pjPaid, pjPending, pendentesPF, cartoesTotal, aPagarPF, faltaReceberPJ, projecaoPF, invAReceber };
};

function diarioDonutHTML(entries, centro, vazioTxt) {
  const total = entries.reduce((s, e) => s + Math.max(0, Number(e.value) || 0), 0);
  let bg = '#232A3B';
  if (total > 0) {
    let acc = 0;
    bg = 'conic-gradient(' + entries.map(e => {
      const ini = acc;
      acc += (Math.max(0, Number(e.value) || 0) / total) * 100;
      return e.color + ' ' + ini.toFixed(2) + '% ' + acc.toFixed(2) + '%';
    }).join(', ') + ')';
  }
  const legend = total > 0
    ? entries.map(e => `<div class="flex justify-between items-center gap-2"><span class="text-slate-500 font-semibold flex items-center gap-1.5 min-w-0"><span class="w-2 h-2 rounded-full shrink-0" style="background:${e.color}"></span><span class="truncate">${esc(e.label)}</span></span><span class="font-extrabold text-slate-900 dark:text-white shrink-0">${money(e.value)}</span></div>`).join('')
    : `<p class="text-slate-400 font-semibold">${esc(vazioTxt)}</p>`;
  return `<div class="flex items-center justify-between gap-3"><div class="relative shrink-0 rounded-full" style="width:110px;height:110px;background:${bg};box-shadow:0 4px 12px rgba(0,0,0,.2)" role="img" aria-label="Gráfico de rosca"><div class="absolute rounded-full bg-white dark:bg-[#151A24] flex items-center justify-center text-[10px] font-extrabold uppercase tracking-wider text-slate-400 text-center px-2" style="inset:20px">${esc(centro)}</div></div><div class="flex-1 grid gap-2 text-xs min-w-0">${legend}</div></div>`;
}

function diarioBarHTML(rotulo, pctTxt, pct, cor, rodapeEsq, rodapeDir, alertaPct) {
  const w = Math.max(0, Math.min(100, Number(pct) || 0));
  const alerta = (alertaPct !== undefined && alertaPct !== null)
    ? `<div class="absolute top-0 bottom-0 z-10" style="left:${Math.max(0, Math.min(100, alertaPct))}%;width:2px;background:#EF4444;opacity:.85"></div>` : '';
  return `<div><div class="flex justify-between items-center gap-2 text-xs font-bold mb-2"><span class="text-slate-800 dark:text-white">${rotulo}</span><span class="text-slate-400 font-semibold shrink-0">${pctTxt}</span></div><div class="relative h-2.5 bg-slate-200 dark:bg-[#0B0E14] border border-slate-200 dark:border-[#232A3B] rounded-full overflow-hidden">${alerta}<div class="h-full rounded-full transition-all" style="width:${w}%;background:${cor}"></div></div><div class="flex justify-between gap-2 text-[11px] text-slate-400 font-semibold mt-1.5"><span>${rodapeEsq}</span><span class="text-right">${rodapeDir}</span></div></div>`;
}

function diarioTxListHTML(list, vazioTxt) {
  if (!list.length) return `<p class="text-[11px] text-slate-400 py-1">${esc(vazioTxt)}</p>`;
  return list.slice(0, 30).map(t => {
    const entrada = t.type === 'income';
    return `<div class="flex justify-between items-center gap-2 py-2 border-b border-dashed border-slate-200 dark:border-[#232A3B] last:border-b-0"><div class="min-w-0"><p class="text-[13px] font-bold text-slate-800 dark:text-white truncate">${esc(shortenDesc(t.desc))}</p><p class="text-[11px] text-slate-400 truncate">${fmtDate(t.dueDate || t.date)} · ${esc(t.cat || '')}</p></div><span class="text-[13px] font-extrabold shrink-0 ${entrada ? 'text-emerald-500' : 'text-rose-500'}">${entrada ? '+' : '−'} ${money(t.amount)}</span></div>`;
  }).join('');
}

function diarioEvolucaoHTML(ym) {
  const [ano, mes] = ym.split('-').map(Number);
  const meses = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(ano, (mes - 1) - i, 1);
    const y = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
    meses.push({ ym: y, rot: String(d.getMonth() + 1).padStart(2, '0') + '/' + String(d.getFullYear()).slice(2), ...calcNegocioMes(y) });
  }
  if (meses.every(m => m.ent === 0 && m.sai === 0)) return '<p class="text-[11px] text-slate-400 text-center py-5">Sem movimento do negócio nos últimos 6 meses.</p>';
  const maxBar = Math.max(1, ...meses.flatMap(m => [m.ent, m.sai]));
  const minRes = Math.min(0, ...meses.map(m => m.res)), maxRes = Math.max(0, ...meses.map(m => m.res));
  const W = 320, H = 150, base = 122, top = 12, slot = W / 6;
  const yRes = v => maxRes === minRes ? base : base - ((v - minRes) / (maxRes - minRes)) * (base - top);
  const bars = meses.map((m, i) => {
    const x = i * slot + slot / 2;
    const he = (m.ent / maxBar) * (base - top), hs = (m.sai / maxBar) * (base - top);
    return `<rect x="${x - 13}" y="${base - he}" width="11" height="${he}" rx="3" fill="#10B981"><title>${m.rot} entradas ${money(m.ent)}</title></rect><rect x="${x + 2}" y="${base - hs}" width="11" height="${hs}" rx="3" fill="#EF4444"><title>${m.rot} saídas ${money(m.sai)}</title></rect><text x="${x}" y="${H - 8}" text-anchor="middle" font-size="9" fill="#94A3B8" font-weight="700">${m.rot}</text>`;
  }).join('');
  const pts = meses.map((m, i) => (i * slot + slot / 2) + ',' + yRes(m.res)).join(' ');
  const dots = meses.map((m, i) => `<circle cx="${i * slot + slot / 2}" cy="${yRes(m.res)}" r="3.5" fill="#2563EB" stroke="#fff" stroke-width="1.5"><title>${m.rot} resultado ${money(m.res)}</title></circle>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" class="w-full" role="img" aria-label="Evolução de entradas, saídas e resultado dos últimos 6 meses"><line x1="0" y1="${base}" x2="${W}" y2="${base}" stroke="#94A3B8" stroke-opacity=".35"/>${bars}<polyline points="${pts}" fill="none" stroke="#2563EB" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}</svg>`;
}

const MARCO_ZERO_RESUMO = { saldoPF: 248.35, saldoPJ: 14444.85, prolaboreUsado: 345, gastosEvitaveis: 195.9, aPagarPF: 3020.71, projecaoPF: -117.36, pjEntradas: 14796.85, pjSaidas: 7, pjProlabore: 345, invAReceber: 1430 };

window.resumoEstadoAtual = function(ym) {
  ym = ym || todayISO().slice(0, 7);
  const d = calcDiarioMes(ym);
  const r2 = v => Math.round((Number(v) || 0) * 100) / 100;
  return {
    saldoPF: r2(d.saldoPF),
    saldoPJ: r2(d.saldoPJ),
    prolaboreUsado: r2(d.cn.prolabore),
    gastosEvitaveis: r2(d.teto.evitavel || 0),
    aPagarPF: r2(d.aPagarPF),
    projecaoPF: r2(d.projecaoPF),
    pjEntradas: r2(d.cn.ent),
    pjSaidas: r2(d.cn.saiOp),
    pjProlabore: r2(d.cn.prolabore),
    invAReceber: r2(d.invAReceber)
  };
};

window.gerarRelatorioTexto = function(ym) {
  ym = ym || todayISO().slice(0, 7);
  const d = calcDiarioMes(ym);
  const metas = getMetasCapital();
  const atual = resumoEstadoAtual(ym);
  const base = MARCO_ZERO_RESUMO;
  const ultimo = (db.relatorioUltimoResumo && typeof db.relatorioUltimoResumo === 'object') ? db.relatorioUltimoResumo : base;
  const num = v => (Number(v) || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const delta = v => ((Number(v) || 0) >= 0 ? 'mais ' : 'menos ') + num(Math.abs(Number(v) || 0));
  const hojeTxt = new Date().toLocaleDateString('pt-BR');

  const apontamentos = [];
  if (atual.projecaoPF < 0) apontamentos.push('Atenção na projeção pessoal: com as contas da agenda e cartões, a projeção está negativa em ' + num(atual.projecaoPF) + ' reais.');
  if (atual.saldoPJ < base.saldoPJ) apontamentos.push('Atenção no capital de giro: está ' + num(base.saldoPJ - atual.saldoPJ) + ' reais abaixo do marco zero de 12 de dezembro.');
  if (atual.saldoPJ < (ultimo.saldoPJ || 0)) apontamentos.push('O capital de giro caiu ' + num((ultimo.saldoPJ || 0) - atual.saldoPJ) + ' reais em relação ao último backup registrado.');
  if (atual.saldoPF < base.saldoPF) apontamentos.push('O saldo pessoal está ' + num(base.saldoPF - atual.saldoPF) + ' reais abaixo do marco zero de 12 de dezembro.');
  if (atual.prolaboreUsado >= d.teto.limit) apontamentos.push('Atenção no pró-labore: o teto de ' + num(d.teto.limit) + ' reais foi atingido.');
  else if (atual.prolaboreUsado >= d.teto.alerta) apontamentos.push('Atenção no pró-labore: passou do alerta de ' + num(d.teto.alerta) + ' reais, de um teto de ' + num(d.teto.limit) + ' reais.');
  if (!apontamentos.length) apontamentos.push('Sem apontamentos críticos neste relatório.');

  const capsula = {
    regras: {
      marcoZeroFixo: '2026-12-12',
      formatoRelatorio: 'Gerar arquivo .txt único ao baixar, com leitura humana espaçada no início, aviso claro de corte para código de IA e cápsula técnica estruturada ao final.',
      gatilhosAprofundamento: ['vamos aprofundar', 'pode se aprofundar', 'aprofunde', 'avance', 'ignore o relatório e aprofunde'],
      comparacao: 'Cruzar o estado atual do sistema com o marco zero de 12/12/2026 e com o último backup registrado, mostrando evolução acumulada e mudanças do período.',
      apontamentos: [
        'Apontar queda de capital, saldo ou projeção em relação ao marco zero ou último backup.',
        'Apontar subida ou injeção de capital e separar entradas operacionais/investimentos de ajustes ou transferências.',
        'Apontar consumo de pró-labore (teto R$ 3.000, alerta R$ 1.700) e gastos evitáveis (valor e frequência no mês).',
        'Apontar pressão de agenda e cartões na projeção futura.'
      ]
    },
    marcoZeroResumo: base,
    ultimoBackupResumo: ultimo,
    estadoAtualResumo: atual,
    dadosAtuais: JSON.parse(JSON.stringify(db))
  };

  const linhas = [
    'Relatório do Diário de Bordo, gerado em ' + hojeTxt + '.',
    '',
    'Na conta pessoal, o saldo atual é de ' + num(atual.saldoPF) + ' reais. Em comparação ao marco zero de 12 de dezembro, a variação é de ' + delta(atual.saldoPF - base.saldoPF) + ' reais. Em relação ao último backup registrado, a variação é de ' + delta(atual.saldoPF - (ultimo.saldoPF || 0)) + ' reais. A projeção pessoal com contas futuras é de ' + num(atual.projecaoPF) + ' reais, com ' + num(atual.aPagarPF) + ' reais a pagar na agenda e cartões.',
    '',
    'O pró-labore recebido no mês está em ' + num(atual.prolaboreUsado) + ' reais, de um teto de ' + num(d.teto.limit) + ' reais. Os gastos evitáveis estão em ' + num(atual.gastosEvitaveis) + ' reais, em ' + (d.teto.evitavelCount || 0) + ' ocorrência(s) no mês. Os investimentos previstos a receber somam ' + num(atual.invAReceber) + ' reais.',
    '',
    'Na empresa, o capital de giro está em ' + num(atual.saldoPJ) + ' reais. Em comparação ao marco zero de 12 de dezembro, a variação é de ' + delta(atual.saldoPJ - base.saldoPJ) + ' reais. Em relação ao último backup registrado, a variação é de ' + delta(atual.saldoPJ - (ultimo.saldoPJ || 0)) + ' reais. Faltam ' + num(Math.max(0, metas.meta1 - atual.saldoPJ)) + ' reais para a meta 1 de ' + num(metas.meta1) + ' reais.',
    '',
    'Apontamentos: ' + apontamentos.join(' '),
    '',
    'Atenção: os próximos caracteres são código de IA. Fim da leitura comum.',
    '',
    '--- CAPSULA_IA_INICIO ---',
    JSON.stringify(capsula),
    '--- CAPSULA_IA_FIM ---'
  ];
  return linhas.join('\n');
};

window.baixarRelatorioIA = function() {
  window.closeMenu();
  const ym = todayISO().slice(0, 7);
  const texto = gerarRelatorioTexto(ym);
  const fileName = 'relatorio_diario_bordo_' + todayISO() + '.txt';
  const blob = new Blob([texto], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 400);
  db.relatorioUltimoResumo = resumoEstadoAtual(ym);
  persistDB();
  showToast('Relatório baixado!');
};

// ===== FECHAMENTO =====
window.calcFechamento = function(ym) {
  const doMes = t => String(t.date || '').slice(0, 7) === ym;
  let recBruta = 0, frete = 0, lucroPed = 0, nPed = 0;
  (db.orders || []).forEach(o => {
    if (!isOrderVisibleD0(o)) return;
    if (String(o.saida || o.date || '').slice(0, 7) !== ym) return;
    const v = calcOrder(o);
    recBruta += v.fat; frete += Number(v.freteLiquido || 0); lucroPed += v.lucro; nPed++;
  });

  const cat = {};
  let despOp = 0, retiradaDono = 0;
  db.txs.forEach(t => {
    if (!isTxVisibleD0(t)) return;
    if (!doMes(t) || t.type !== 'expense' || t.status !== 'paid') return;
    if (t.accountId !== 'caixa') return;
    if (isNeutroTx(t)) return;
    const catL = String(t.cat || '').toLowerCase();
    if (catL.indexOf('pró-labore') === 0 || catL.indexOf('pro-labore') === 0 || catL.indexOf('prolabore') === 0 || catL.indexOf('retirada') === 0) {
      retiradaDono += Number(t.amount || 0);
    }
    const val = Number(t.amount || 0);
    despOp += val;
    const k = t.cat || 'Outros';
    if (!cat[k]) cat[k] = { n: 0, v: 0 };
    cat[k].n++; cat[k].v += val;
  });

  const recLiq = Math.round((recBruta - frete) * 100) / 100;
  const lucro = Math.round((recLiq - despOp) * 100) / 100;
  const margem = recLiq > 0 ? Math.round((lucro / recLiq) * 1000) / 10 : 0;
  return { recBruta, frete, recLiq, despOp, lucro, margem, cat, nPed, lucroPed, retiradaDono: Math.round(retiradaDono * 100) / 100 };
};

window.fecharMes = function(ym) {
  askAppConfirm('Fechar Mês', `Fechar o caixa de ${ym.slice(5, 7)}/${ym.slice(0, 4)}? O mês fica guardado no histórico e o mês seguinte começa zerado nos contadores (saldos e capital continuam). Lançamentos do mês fechado não poderão ser excluídos, apenas estornados.`, false).then(ok => {
    if (!ok) return;
    if (!db.fechamentos) db.fechamentos = {};
    db.fechamentos[ym] = {
      closedAt: new Date().toISOString(),
      resumo: calcFechamento(ym),
      diario: JSON.parse(JSON.stringify(calcDiarioMes(ym))),
      metas: getMetasCapital()
    };
    persistDB();
    const [ano, mes] = ym.split('-').map(Number);
    const prox = new Date(ano, mes, 1);
    const proxYm = prox.getFullYear() + '-' + String(prox.getMonth() + 1).padStart(2, '0');
    const sel = document.getElementById('fechMesSel');
    if (sel) sel.value = proxYm;
    desenhaFechamento();
    renderAll();
    showToast('Mês fechado! ' + proxYm.slice(5, 7) + '/' + proxYm.slice(0, 4) + ' começa zerado.');
  });
};

window.openFechamento = function() {
  if (!window.fechTab) window.fechTab = 'pf';
  const d0Ym = getDataZero() ? getDataZero().slice(0, 7) : '';
  const ms = new Set([todayISO().slice(0, 7)]);
  Object.keys(db.fechamentos || {}).forEach(y => { if (y.length === 7) ms.add(y); });
  db.txs.filter(isTxVisibleD0).forEach(t => { const y = String(t.date || '').slice(0, 7); if (y.length === 7 && (!d0Ym || y >= d0Ym)) ms.add(y); });
  (db.orders || []).filter(isOrderVisibleD0).forEach(o => { const y = String(o.saida || o.date || '').slice(0, 7); if (y.length === 7 && (!d0Ym || y >= d0Ym)) ms.add(y); });
  const msArr = [...ms].sort().reverse();
  const sel = document.getElementById('fechMesSel');
  if (sel) {
    if (d0Ym) sel.min = d0Ym; else sel.removeAttribute('min');
    sel.value = msArr[0] || todayISO().slice(0, 7);
  }
  desenhaFechamento();
  document.getElementById('fechamentoModal').classList.remove('hidden');
};

window.setFechTab = function(tab) {
  window.fechTab = tab === 'pj' ? 'pj' : 'pf';
  desenhaFechamento();
};

window.desenhaFechamento = function() {
  const el = document.getElementById('fechMesSel');
  const ym = (el && el.value) ? el.value : todayISO().slice(0, 7);
  const bd = document.getElementById('fechBody');
  if (!bd) return;
  if (!window.fechTab) window.fechTab = 'pf';
  const tab = window.fechTab;
  const mesTxt = ym.slice(5, 7) + '/' + ym.slice(0, 4);
  const snap = (db.fechamentos && db.fechamentos[ym]) || null;
  const d = (snap && snap.diario) ? snap.diario : calcDiarioMes(ym);
  const f = (snap && snap.resumo) ? snap.resumo : calcFechamento(ym);
  const metas = (snap && snap.metas) ? snap.metas : getMetasCapital();
  const fechado = !!snap;
  const card = 'bg-white dark:bg-[#151A24] border border-slate-200/70 dark:border-[#232A3B] rounded-[20px] p-4';
  const secTitle = 'text-sm font-extrabold text-slate-900 dark:text-white mb-3';

  let h = fechado
    ? `<div class="mb-3 px-3 py-2 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-extrabold flex items-center justify-between"><span>🔒 Mês ${mesTxt} fechado · histórico</span><span class="text-[10px]">somente estorno</span></div>`
    : `<button type="button" onclick="fecharMes('${esc(ym)}')" class="w-full mb-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 dark:bg-blue-600 text-white text-xs font-extrabold cursor-pointer">🔒 Fechar Mês ${mesTxt}</button>`;

  h += `<div class="grid grid-cols-2 gap-1 p-1 rounded-full bg-slate-100 dark:bg-[#151A24] border border-slate-200 dark:border-[#232A3B] mb-3" role="tablist" aria-label="Pessoal ou Empresa">
    <button type="button" onclick="setFechTab('pf')" class="py-2.5 rounded-full text-sm font-bold cursor-pointer ${tab === 'pf' ? 'text-white shadow-md' : 'text-slate-500'}" style="${tab === 'pf' ? 'background:#2563EB' : ''}">Pessoal (PF)</button>
    <button type="button" onclick="setFechTab('pj')" class="py-2.5 rounded-full text-sm font-bold cursor-pointer ${tab === 'pj' ? 'text-white shadow-md' : 'text-slate-500'}" style="${tab === 'pj' ? 'background:#2563EB' : ''}">Empresa (PJ)</button>
  </div>`;

  if (tab === 'pf') {
    const projCor = d.projecaoPF >= 0 ? 'color:#10B981;background:rgba(16,185,129,.12)' : 'color:#EF4444;background:rgba(239,68,68,.12)';
    h += `<div class="rounded-[20px] p-5 text-white relative overflow-hidden mb-3" style="background:linear-gradient(160deg,#1A2235 0%,#151A24 100%);border:1px solid #232A3B">
      <p class="text-[11px] font-bold uppercase tracking-[.08em] text-slate-400">Capital em Conta (Pessoa Física)</p>
      <p class="text-4xl font-extrabold tracking-tight mt-1.5">${money(d.saldoPF)}</p>
      <p class="inline-block text-xs font-semibold px-2.5 py-1 rounded-xl mt-2" style="${projCor}">Projeção c/ futuras: ${money(d.projecaoPF)}</p>
      <div class="flex justify-around gap-3 mt-5 pt-4" style="border-top:1px solid #232A3B">
        <div class="text-center"><p class="text-[11px] text-slate-400">↓ A Receber da PJ</p><p class="text-sm font-extrabold text-emerald-500 mt-0.5">${money(d.faltaReceberPJ)}</p></div>
        <div class="text-center"><p class="text-[11px] text-slate-400">↑ A Pagar (Agenda)</p><p class="text-sm font-extrabold text-rose-500 mt-0.5">${money(d.aPagarPF)}</p></div>
      </div>
    </div>`;

    const proPct = d.teto.limit > 0 ? (d.cn.prolabore / d.teto.limit) * 100 : 0;
    const alertaPct = d.teto.limit > 0 ? (d.teto.alerta / d.teto.limit) * 100 : 0;
    const evitPct = d.teto.evitavelPct || 0;
    h += `<div class="${card} grid gap-4 mb-3">`
      + diarioBarHTML('Teto Pró-labore (' + money(d.teto.limit) + ')', '<span style="color:#EF4444">Alerta em ' + money(d.teto.alerta) + '</span>', proPct, '#10B981', 'Recebido: <strong class="text-slate-700 dark:text-slate-200">' + money(d.cn.prolabore) + '</strong>', 'Falta: <strong class="text-slate-700 dark:text-slate-200">' + money(d.faltaReceberPJ) + '</strong>', alertaPct)
      + diarioBarHTML('Gastos Evitáveis Marcados (Mês)', (d.teto.evitavelCount || 0) + 'x no mês', evitPct, '#F59E0B', 'Marcado: <strong class="text-slate-700 dark:text-slate-200">' + money(d.teto.evitavel || 0) + '</strong>', Math.round(evitPct) + '% do teto · total ' + d.teto.pct + '%')
      + `</div>`;

    const byCat = {};
    d.teto.itens.forEach(t => { const k = t.cat || 'Gasto'; byCat[k] = (byCat[k] || 0) + (Number(t.amount) || 0); });
    const palette = ['#2563EB', '#3B82F6', '#F59E0B', '#10B981', '#EF4444', '#06B6D4', '#EC4899'];
    const entries = Object.entries(byCat).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([label, value], i) => ({ label, value, color: palette[i % palette.length] }));
    h += `<div class="${card} mb-3"><h2 class="${secTitle}">Para onde foi o dinheiro (Mês)</h2>` + diarioDonutHTML(entries, 'Gastos', 'Sem gastos pessoais neste mês.') + `</div>`;

    if ((db.cards || []).length) {
      h += `<div class="${card} mb-3"><h2 class="${secTitle}">Cartões de Crédito</h2><div class="grid gap-3">`
        + db.cards.map(c => {
            const lim = Number(c.limit) || 0, bill = Number(c.bill) || 0;
            const pct = lim > 0 ? (bill / lim) * 100 : 0;
            return diarioBarHTML(esc(c.name) + ' · vence dia ' + esc(c.dueDay || '—'), Math.round(pct) + '%', pct, '#EF4444', 'Fatura: <strong class="text-slate-700 dark:text-slate-200">' + money(bill) + '</strong>', 'Limite: ' + money(lim));
          }).join('')
        + `</div></div>`;
    }

    const invList = (db.inv || []).filter(i => i.status !== 'recebido');
    h += `<div class="${card}"><h2 class="${secTitle}">Extratos</h2>
      <details class="border-b border-slate-200 dark:border-[#232A3B] py-2"><summary class="text-[13px] font-bold text-slate-800 dark:text-white cursor-pointer">Movimentação Efetivada</summary><div class="pt-2">${diarioTxListHTML(d.pfPaid, 'Nenhuma movimentação neste mês.')}</div></details>
      <details class="border-b border-slate-200 dark:border-[#232A3B] py-2"><summary class="text-[13px] font-bold text-slate-800 dark:text-white cursor-pointer">Próximas Contas (Agenda)</summary><div class="pt-2">${diarioTxListHTML(d.pfPending, 'Nenhuma conta futura pendente.')}</div></details>
      <details class="py-2"><summary class="text-[13px] font-bold text-slate-800 dark:text-white cursor-pointer">Investimentos a Receber</summary><div class="pt-2">${invList.length ? invList.map(i => `<div class="flex justify-between items-center gap-2 py-2 border-b border-dashed border-slate-200 dark:border-[#232A3B] last:border-b-0"><div class="min-w-0"><p class="text-[13px] font-bold text-slate-800 dark:text-white truncate">📦 ${esc(i.nome)}</p><p class="text-[11px] text-slate-400">Capital ${money(i.capital)} · Margem ${money(i.margemPrevista)}</p></div><span class="text-[13px] font-extrabold text-emerald-500 shrink-0">+ ${money(i.aReceber)}</span></div>`).join('') : '<p class="text-[11px] text-slate-400 py-1">Nenhum investimento a receber.</p>'}</div></details>
    </div>`;
  } else {
    const faltaTxt = d.saldoPJ < metas.meta1
      ? 'Faltam ' + money(metas.meta1 - d.saldoPJ) + ' para a Meta 1'
      : (d.saldoPJ < metas.meta2 ? 'Faltam ' + money(metas.meta2 - d.saldoPJ) + ' para a Meta 2' : 'Meta 2 atingida 🎉');
    h += `<div class="rounded-[20px] p-5 text-white relative overflow-hidden mb-3" style="background:linear-gradient(135deg,#2563EB 0%,#1D4ED8 100%);box-shadow:0 8px 20px rgba(37,99,235,.25)">
      <p class="text-[11px] font-bold uppercase tracking-[.08em] text-white/80">Capital de Giro (Caixa Econômica)</p>
      <p class="text-4xl font-extrabold tracking-tight mt-1.5">${money(d.saldoPJ)}</p>
      <p class="inline-block text-xs font-semibold px-2.5 py-1 rounded-xl bg-white/20 mt-2">${faltaTxt}</p>
    </div>`;

    const box = (rot, val, cor) => `<div class="bg-slate-50 dark:bg-[#0B0E14] border border-slate-200/70 dark:border-[#232A3B] rounded-xl p-3 min-w-0"><p class="text-[10px] uppercase font-bold text-slate-500 truncate">${rot}</p><p class="text-base font-extrabold mt-1 truncate" style="color:${cor}">${money(val)}</p></div>`;
    h += `<div class="${card} mb-3"><h2 class="${secTitle}">Resumo do Mês · ${mesTxt}</h2>
      <div class="grid grid-cols-2 gap-2.5">
        ${box('Entradas', d.cn.ent, '#10B981')}
        ${box('Saídas (Operação)', d.cn.saiOp, '#EF4444')}
        ${box('Pró-labore Pago', d.cn.prolabore, '#EF4444')}
        ${box('Resultado Líquido', d.cn.res, d.cn.res >= 0 ? '#10B981' : '#EF4444')}
      </div>
      <div class="mt-4">${diarioDonutHTML([
        { label: 'Operação / Custos', value: d.cn.saiOp, color: '#3B82F6' },
        { label: 'Pró-labore', value: d.cn.prolabore, color: '#2563EB' }
      ], 'Saídas', 'Sem saídas do negócio neste mês.')}</div>
    </div>`;

    const metaBar = (n, meta, cor) => {
      const pct = meta > 0 ? (d.saldoPJ / meta) * 100 : 0;
      const rot = `Meta ${n} — ${money(meta)} <button type="button" onclick="editMetaCapital(${n})" aria-label="Ajustar Meta ${n}" title="Ajustar Meta ${n}" class="inline-flex items-center justify-center w-6 h-6 ml-1 rounded-lg bg-slate-100 dark:bg-[#0B0E14] border border-slate-200 dark:border-[#232A3B] text-[12px] cursor-pointer align-middle">⚙️</button>`;
      return diarioBarHTML(rot, Math.round(pct) + '%', pct, cor, 'Capital atual: <strong class="text-slate-700 dark:text-slate-200">' + money(d.saldoPJ) + '</strong>', d.saldoPJ < meta ? 'Faltam ' + money(meta - d.saldoPJ) : 'Meta atingida 🎉');
    };
    h += `<div class="${card} grid gap-4 mb-3">${metaBar(1, metas.meta1, '#3B82F6')}${metaBar(2, metas.meta2, '#10B981')}</div>`;

    h += `<div class="${card} mb-3"><div class="flex items-center justify-between gap-2 mb-1"><h2 class="text-sm font-extrabold text-slate-900 dark:text-white">Evolução do Negócio · 6 meses</h2><p class="text-[10px] font-bold text-slate-400 shrink-0"><span style="color:#10B981">■</span> Entradas <span style="color:#EF4444">■</span> Saídas <span style="color:#2563EB">—</span> Resultado</p></div>${diarioEvolucaoHTML(ym)}</div>`;

    const L = (rot, val, cls) => `<div class="flex justify-between gap-2"><span class="${cls || 'text-slate-500'}">${rot}</span><span class="font-black num-align">${money(val)}</span></div>`;
    h += `<div class="${card} mb-3"><h2 class="${secTitle}">Fechamento do Mês · ${mesTxt}</h2><div class="space-y-1.5 text-xs num-align">
      ${L('Pedidos no mês', f.nPed)}
      ${L('Receita Bruta', f.recBruta)}
      ${L('(−) Frete', f.frete)}
      ${L('(=) Receita Líquida', f.recLiq, 'font-bold text-slate-700 dark:text-slate-200')}
      ${L('(−) Despesas do Negócio', f.despOp)}
      <div class="flex justify-between gap-2 pt-2 border-t border-slate-200/70 dark:border-[#232A3B]"><span class="font-bold">(=) Lucro Líquido</span><span class="font-black num-align ${f.lucro >= 0 ? 'text-emerald-500' : 'text-rose-500'}">${money(f.lucro)}</span></div>
      <div class="flex justify-between gap-2"><span class="text-slate-500">Margem</span><span class="font-bold num-align">${f.margem}%</span></div>
      ${f.retiradaDono > 0 ? L('Retirada do Dono · Pró-labore', f.retiradaDono, 'text-amber-500 font-semibold') : ''}
    </div>`;

    const cats = Object.keys(f.cat).sort((a, b) => f.cat[b].v - f.cat[a].v);
    if (cats.length) {
      h += `<p class="text-[10px] font-extrabold uppercase tracking-wider text-blue-500 mt-4 mb-1.5">Despesas do Mês · toque para detalhar</p><div class="space-y-1.5 text-xs num-align">`
        + cats.map(k => `<button type="button" data-ym="${esc(ym)}" data-cat="${esc(k)}" onclick="openCatDetalhe(this.dataset.ym,this.dataset.cat)" class="w-full text-left flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 hover:bg-blue-500/20 transition cursor-pointer"><span class="flex items-center gap-2 min-w-0"><span class="w-2 h-2 rounded-full shrink-0" style="background:#2563EB"></span><span class="font-bold text-slate-800 dark:text-slate-100 truncate">${esc(k)}</span><span class="px-1.5 py-0.5 rounded-md bg-blue-500/20 text-blue-500 text-[10px] font-extrabold shrink-0">${f.cat[k].n}</span></span><span class="font-black text-rose-500 shrink-0">${money(f.cat[k].v)} <span class="text-blue-500">›</span></span></button>`).join('')
        + `</div>`;
    }

    const rank = getRanking(ym);
    if (rank.length) {
      h += `<p class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-500 mt-4 mb-1.5">Ranking do Mês · toque para abrir</p><div class="space-y-1.5 text-xs num-align">`
        + rank.slice(0, 8).map((c, i) => `<button type="button" data-cliente="${esc(c.name)}" onclick="openDetalheCliente(this.dataset.cliente)" class="w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#0B0E14] border border-slate-200/70 dark:border-[#232A3B] hover:bg-blue-500/10 transition cursor-pointer"><span class="font-semibold truncate"><b class="text-blue-500 mr-1.5">${i + 1}.</b>${esc(c.name)}</span><span class="font-black text-emerald-500 shrink-0">${money(c.lucro)} <span class="text-slate-400">›</span></span></button>`).join('')
        + `</div>`;
    }
    h += `</div>`;

    h += `<div class="${card}"><h2 class="${secTitle}">Movimentação PJ</h2>
      <details class="border-b border-slate-200 dark:border-[#232A3B] py-2"><summary class="text-[13px] font-bold text-slate-800 dark:text-white cursor-pointer">Extrato do Mês</summary><div class="pt-2">${diarioTxListHTML(d.pjPaid, 'Nenhuma movimentação PJ neste mês.')}</div></details>
      <details class="py-2"><summary class="text-[13px] font-bold text-slate-800 dark:text-white cursor-pointer">Próximas Contas PJ</summary><div class="pt-2">${diarioTxListHTML(d.pjPending, 'Nenhuma conta futura pendente.')}</div></details>
    </div>`;
  }

  bd.innerHTML = h;
};


// ===== DETALHE UNIFICADO =====
window.openDetalhe = function({ titulo, subtitulo, linhas, extras }) {
  const m = document.getElementById('detalheModal');
  if (!m) return;
  m.querySelector('#detTitle').textContent = titulo || 'Detalhe';
  m.querySelector('#detSub').textContent = subtitulo || '';
  let html = '';
  if (Array.isArray(linhas) && linhas.length) {
    html += '<div class="qr-subbox rounded-xl p-3 space-y-1.5 text-xs">' + linhas.map(l => `<div class="flex justify-between gap-2"><span class="text-slate-500">${esc(l.rot)}</span><span class="font-bold ${l.cls || ''}">${esc(l.val)}</span></div>`).join('') + '</div>';
  }
  if (extras) html += extras;
  m.querySelector('#detBody').innerHTML = html;
  m.classList.remove('hidden');
};

window.openDetalhePedido = function(id) {
  const o = (db.orders || []).find(x => String(x.id) === String(id)); if (!o) return;
  const v = calcOrder(o);
  openDetalhe({
    titulo: `#${o.pedido} · ${o.cliente}`,
    subtitulo: `${fmtDate(o.saida || o.date)} · ${o.isFinalized ? 'recebido' : 'em aberto'}`,
    linhas: [
      { rot: 'Custo (inv)', val: money(v.inv) },
      { rot: 'Faturamento', val: money(v.fat) },
      { rot: 'Frete líquido', val: money(v.freteLiquido) },
      { rot: 'Lucro', val: money(v.lucro), cls: v.lucro >= 0 ? 'text-emerald-600' : 'text-rose-600' }
    ]
  });
};

window.openDetalheCliente = function(nome) {
  const pedidos = (db.orders || []).filter(o => (o.cliente || '').trim().toLowerCase() === String(nome).trim().toLowerCase());
  const meses = {};
  let fat = 0, lucro = 0;
  pedidos.forEach(o => {
    const v = calcOrder(o);
    fat += v.fat; lucro += v.lucro;
    const ym = String(o.saida || o.date || '').slice(0, 7);
    if (!meses[ym]) meses[ym] = { n: 0, lucro: 0, fat: 0 };
    meses[ym].n++; meses[ym].lucro += v.lucro; meses[ym].fat += v.fat;
  });
  const mesesHtml = Object.keys(meses).sort().reverse().map(ym => `<div class="qr-subbox rounded-xl p-2.5 flex justify-between items-center gap-2 text-[11px]"><div><b>${ym.slice(5, 7)}/${ym.slice(0, 4)}</b> · ${meses[ym].n} pedido(s)</div><div class="text-right"><div class="font-bold">${money(meses[ym].fat)}</div><div class="font-black ${meses[ym].lucro >= 0 ? 'text-emerald-600' : 'text-rose-600'}">${money(meses[ym].lucro)}</div></div></div>`).join('');
  openDetalhe({
    titulo: nome,
    subtitulo: `${pedidos.length} pedido(s)`,
    linhas: [
      { rot: 'Faturamento total', val: money(fat) },
      { rot: 'Lucro total', val: money(lucro), cls: lucro >= 0 ? 'text-emerald-600' : 'text-rose-600' }
    ],
    extras: '<p class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mt-2 mb-1">Meses</p>' +
      (mesesHtml || '<p class="text-center text-xs text-slate-400 py-2">Sem pedidos ainda (zerado).</p>') +
      `<button type="button" data-cliente="${esc(nome)}" onclick="deleteClient(this.dataset.cliente)" class="w-full mt-3 py-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-500 text-xs font-extrabold cursor-pointer">🗑️ Excluir Cliente e Histórico</button>`
  });
};

window.openDetalheTx = function(id) {
  const t = (db.txs || []).find(x => String(x.id) === String(id)); if (!t) return;
  const inc = t.type === 'income';
  const accName = db.accounts.find(a => a.id === t.accountId)?.name || db.cards.find(c => c.id === t.accountId)?.name || t.accountId;
  const btnEstornar = t.estornado
    ? '<p class="text-center text-[11px] font-bold text-amber-500 pt-1">Lançamento já estornado</p>'
    : `<button type="button" onclick="estornarTx('${esc(t.id)}')" class="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold cursor-pointer">↩ Estornar</button>`;
  openDetalhe({
    titulo: t.desc || 'Lançamento',
    subtitulo: `${fmtDateTime(t.date, t.createdAt)} · ${t.status === 'pending' ? 'pendente' : 'pago'}`,
    linhas: [
      { rot: 'Entrou', val: inc ? money(t.amount) : '—', cls: 'text-emerald-600' },
      { rot: 'Saiu', val: !inc ? money(t.amount) : '—', cls: 'text-rose-600' },
      { rot: 'Resultado', val: (inc ? '+' : '−') + ' ' + money(t.amount), cls: inc ? 'text-emerald-600' : 'text-rose-600' },
      { rot: 'Conta', val: accName },
      { rot: 'Categoria', val: t.cat || '—' }
    ],
    extras: btnEstornar
  });
};

window.setAdmTab = function(t) { window.admTab = t; renderAdmin(); };

// ===== BENS =====
window.openBens = function() {
  if (!db.bens) db.bens = [];
  const m = document.getElementById('bensModal');
  const c = document.getElementById('bensModalContent');
  if (!m || !c) return;
  const b = db.bens;
  const tot = b.reduce((s, x) => s + Number(x.valor || 0), 0);
  const it = b.map(x => `<div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-700/60"><div class="min-w-0"><p class="text-xs font-bold truncate text-slate-800 dark:text-white">${esc(x.desc)}</p><p class="text-[10px] text-slate-500">${esc(x.cat || 'Geral')}</p></div><div class="flex items-center gap-2"><span class="text-xs font-black num-align">${money(x.valor)}</span><button type="button" onclick="delBem('${esc(x.id)}')" class="text-rose-600 font-black text-xs px-1 cursor-pointer">X</button></div></div>`).join('');
  c.innerHTML = `<div class="flex items-center justify-between"><h3 class="text-sm font-black text-slate-900 dark:text-white">Inventario de Bens</h3><button type="button" onclick="document.getElementById('bensModal').classList.add('hidden')" class="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 font-black cursor-pointer">X</button></div><div class="rounded-xl p-3 text-white" style="background:linear-gradient(135deg,#065f46,#10b981)"><p class="text-[10px] uppercase font-bold text-emerald-100">Total em bens</p><p class="text-xl font-black">${money(tot)}</p></div><div class="space-y-1.5">${it || '<p class="text-center text-xs text-slate-400 py-3">Nenhum bem cadastrado.</p>'}</div><input type="text" id="bemDesc" class="field" placeholder="Ex: Notebook Dell"><div class="grid grid-cols-2 gap-2"><input type="text" id="bemValor" inputmode="decimal" class="field" placeholder="Valor R$"><select id="bemCat" class="field py-0"><option>Equipamento</option><option>Veiculo</option><option>Movel</option><option>Imovel</option><option>Outro</option></select></div><button type="button" onclick="addBem()" class="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold cursor-pointer">Adicionar bem</button>`;
  m.classList.remove('hidden');
};

window.addBem = function() {
  const d = document.getElementById('bemDesc'), v = document.getElementById('bemValor'), c = document.getElementById('bemCat');
  const desc = d ? d.value : '', val = toAmount(v ? v.value : '');
  if (!desc.trim() || !(val > 0)) return showToast('Informe descricao e valor.', false);
  if (!db.bens) db.bens = [];
  db.bens.push({ id: String(Date.now()), desc: desc.trim(), cat: c ? c.value : 'Geral', valor: val });
  persistDB(); window.openBens(); renderAdmin(); showToast('Bem adicionado.');
};

window.delBem = function(id) {
  db.bens = (db.bens || []).filter(b => String(b.id) !== String(id));
  persistDB(); window.openBens(); renderAdmin();
};

window.openCatDetalhe = function(ym, cat) {
  const list = db.txs.filter(t => String(t.date || '').slice(0, 7) === ym && t.accountId === 'caixa' && !isNeutroTx(t) && t.type === 'expense' && t.status === 'paid' && (t.cat || 'Outros') === cat).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const tot = list.reduce((s, t) => s + Number(t.amount || 0), 0);
  const m = document.getElementById('catModal');
  const c = document.getElementById('catModalContent');
  if (!m || !c) return;
  const it = list.map(t => `<div class="flex justify-between items-center gap-2 px-3 py-2.5 rounded-xl qr-subbox"><div class="min-w-0"><p class="text-xs font-bold text-slate-800 dark:text-white truncate">${esc(t.desc)}</p><p class="text-[10px] text-slate-500">${fmtDateTime(t.date, t.createdAt)}</p></div><p class="text-xs font-black text-rose-600 shrink-0">${money(t.amount)}</p></div>`).join('');
  c.innerHTML = `<div class="flex justify-between items-center"><div><p class="text-[10px] font-extrabold uppercase tracking-wider text-blue-500">DETALHES DA CATEGORIA</p><h3 class="text-sm font-black text-slate-900 dark:text-white">${esc(cat)}</h3></div><button type="button" onclick="document.getElementById('catModal').classList.add('hidden')" class="w-8 h-8 rounded-xl qr-pill font-black cursor-pointer">✕</button></div><p class="text-[11px] font-bold text-slate-500">${list.length} lançamento(s) · total <span class="text-rose-500 font-black">${money(tot)}</span></p><div class="space-y-1.5">${it || '<p class="p-4 text-center text-xs text-slate-400">Nada aqui.</p>'}</div>`;
  m.classList.remove('hidden');
};

// ===== NOTIFICAÇÕES LOCAIS (sino) =====
function getActiveBellNotifs() {
  const hoje = todayISO();
  const items = [];
  (db.txs || []).forEach(t => {
    if (t.status !== 'pending') return;
    const due = t.dueDate || '';
    if (due && due > hoje) return;
    if (due && due <= hoje) {
      if (t.notifReadDue === hoje || t.notifRead === true) return;
    } else if (t.notifRead === true) return;
    const isClassify = t.cat === 'A Classificar' || t.accountId === 'pending';
    items.push({ key: 'tx:' + t.id, kind: 'tx', id: t.id, title: shortenDesc(t.desc), sub: `${due ? 'Vence ' + fmtDate(due) : fmtDateTime(t.date, t.createdAt)} · ${isClassify ? 'A Classificar' : esc(t.cat || 'Pendente')}`, amount: Number(t.amount) || 0, color: isClassify ? 'text-sky-400' : (t.type === 'income' ? 'text-emerald-400' : 'text-amber-400') });
  });
  const nowD = new Date();
  const curDay = nowD.getDate();
  const ym = hoje.slice(0, 7);
  (db.cards || []).forEach(c => {
    const bill = Number(c.bill) || 0;
    if (bill <= 0) return;
    const dueDay = Number(c.dueDay) || 10;
    const diff = dueDay - curDay;
    if (diff >= 0 && diff <= 3) {
      if (c.notifReadYm === ym && c.notifReadDay === curDay) return;
      items.push({ key: 'card:' + c.id, kind: 'card', id: c.id, title: `Fatura ${c.name}`, sub: diff === 0 ? 'Vence hoje' : `Vence em ${diff} dia(s) (dia ${dueDay})`, amount: bill, color: 'text-rose-400' });
    }
  });
  (db.orders || []).forEach(o => {
    if (o.isFinalized || !o.entrega || o.entrega > hoje) return;
    if (o.notifReadDue === hoje) return;
    items.push({ key: 'ord:' + o.id, kind: 'order', id: o.id, title: `Entrega #${o.pedido} · ${o.cliente}`, sub: o.entrega === hoje ? 'Prevista para hoje' : `Previsão ${fmtDate(o.entrega)}`, amount: calcOrder(o).fat, color: 'text-blue-400' });
  });
  return items;
}

function renderNotifPanel() {
  const listEl = document.getElementById('notifPanelList');
  if (!listEl) return;
  const items = getActiveBellNotifs();
  if (!items.length) {
    listEl.innerHTML = '<p class="py-4 text-center text-[11px] text-slate-400">Nenhuma notificação pendente.</p>';
    return;
  }
  listEl.innerHTML = items.map(it => `<div class="qr-subbox rounded-xl p-2.5 flex items-center justify-between gap-2"><div class="min-w-0"><p class="text-[11px] font-bold text-slate-900 dark:text-white truncate">${esc(it.title)}</p><p class="text-[10px] text-slate-400 truncate">${esc(it.sub)}</p></div><div class="flex items-center gap-1.5 shrink-0"><span class="text-[11px] font-black ${it.color}">${money(it.amount)}</span><button type="button" onclick="event.stopPropagation();markNotifRead('${esc(it.kind)}','${esc(it.id)}')" title="Marcar como lida" class="px-1.5 py-0.5 rounded-lg bg-sky-500/20 text-sky-400 text-[10px] font-extrabold cursor-pointer">✓</button></div></div>`).join('');
}

window.toggleNotifPanel = function(e) {
  if (e) e.stopPropagation();
  const panel = document.getElementById('notifPanel');
  if (!panel) return;
  const willOpen = panel.classList.contains('hidden');
  panel.classList.toggle('hidden', !willOpen);
  if (willOpen) renderNotifPanel();
};

function applyReadFlag(kind, id) {
  const hoje = todayISO();
  const curDay = new Date().getDate();
  const ym = hoje.slice(0, 7);
  if (kind === 'tx') {
    const t = (db.txs || []).find(x => String(x.id) === String(id));
    if (t) { t.notifRead = true; if (t.dueDate) t.notifReadDue = hoje; }
  } else if (kind === 'card') {
    const c = (db.cards || []).find(x => String(x.id) === String(id));
    if (c) { c.notifReadYm = ym; c.notifReadDay = curDay; }
  } else if (kind === 'order') {
    const o = (db.orders || []).find(x => String(x.id) === String(id));
    if (o) o.notifReadDue = hoje;
  }
}

window.markNotifRead = function(kind, id) {
  applyReadFlag(kind, id);
  persistDB();
  renderAll();
  renderNotifPanel();
};

window.markAllNotifsRead = function() {
  const items = getActiveBellNotifs();
  items.forEach(it => applyReadFlag(it.kind, it.id));
  persistDB();
  renderAll();
  const panel = document.getElementById('notifPanel');
  if (panel) panel.classList.add('hidden');
  showToast('Notificações marcadas como lidas.');
};

// ===== RENDER ALL =====
function renderAll() {
  const userEl = document.getElementById('menu-user-name');
  if (userEl) userEl.textContent = db.profile?.name || 'Meu Perfil';

  const accOpts = db.accounts.filter(a => !a.hidden).map(a => `<option value="${a.id}">${esc(a.name)}</option>`).join('');
  ['fAccount', 'qrTxAcc'].forEach(id => { const el = document.getElementById(id); if (el) el.innerHTML = accOpts; });

  const t = calcTeto();
  const fab = document.getElementById('qrPctFab');
  if (fab) { fab.textContent = t.pct + '%'; fab.style.background = t.cor; fab.title = 'Teto de gasto: ' + t.pct + '% no total (essencial ' + (t.essencialPct || 0) + '% + evitável ' + (t.evitavelPct || 0) + '%)'; fab.setAttribute('aria-label', fab.title); }

  const bellItems = getActiveBellNotifs();
  const notifBadge = document.getElementById('notif-badge');
  if (notifBadge) {
    notifBadge.textContent = bellItems.length;
    notifBadge.classList.toggle('hidden', bellItems.length === 0);
  }
  const menuNotifCount = document.getElementById('menu-notif-count');
  if (menuNotifCount) {
    menuNotifCount.textContent = bellItems.length;
    menuNotifCount.classList.toggle('hidden', bellItems.length === 0);
  }
  const notifPanel = document.getElementById('notifPanel');
  if (notifPanel && !notifPanel.classList.contains('hidden')) renderNotifPanel();

  renderAgendaBar();
  const obsTxt = document.getElementById('qrObsPreviewText');
  if (obsTxt) obsTxt.textContent = db.obs.length ? db.obs[0].text : 'Sem lembretes. Toque ou digite "obs"...';

  if (currentTab === 'finance') renderFinance();
  else if (currentTab === 'orders') renderOrders();
  else if (currentTab === 'admin') renderAdmin();

  checkTetoNotifications();
}

// ===== ESCUTA (ntfy -> app) =====
const SCORE_POS_ACTION = /(enviou|enviamos|enviado|enviada|transferiu|transferimos|mandou|recebeu|recebemos|recebido|recebida|recebimento|adicionado|adicionada|adicionou|entrou|caiu|aprovada|aprovado|realizada|realizado|pagou|pagamento|compra|debitado|debitada|creditado|creditada|dep[óo]sito|entrada|reembolso|estorno|transfer[êe]ncia|efetuado|efetuada|conclu[íi]do|conclu[íi]da|fatura paga|saque)/i;
const SCORE_POS_METHOD = /(pix|d[ée]bito|cr[ée]dito|cart[ãa]o|fatura|conta|saldo|valor|final\s*\d{4})/i;
const SCORE_NEG_OFFER  = /(pr[ée]-aprovado|limite dispon[íi]vel|empr[ée]stimo|simule|parcelas a partir|at[ée]\s*R\$|pe[çc]a j[áa]|dispon[íi]vel para voc[êe]|renegocia[çc][ãa]o|oportunidades dispon)/i;
const SCORE_NEG_PROMO  = /(promo[çc][ãa]o|oferta|cupom|desconto|%\s*off|aproveite|parab[ée]ns|cashback|clique|s[óo]\s*hoje|resgate|corre pro app)/i;
const IN_WORDS  = /te enviou|voc[êe] recebeu|recebemos|recebeu|recebido|recebida|recebimento|valor adicionado|dinheiro adicionado|adicionado|adicionada|adicionou|creditado|creditada|dep[óo]sito|entrada|entrou na|caiu na|reembolso|estorno|pix recebido|transfer[êe]ncia recebida/i;
const OUT_WORDS = /voc[êe] enviou|voc[êe] transferiu|transferiu|transferimos|enviamos|mandou|enviado|enviada|transfer[êe]ncia enviada|transfer[êe]ncia realizada|transfer[êe]ncia feita|pix enviado|pix realizado|pix feito|saiu da|pagou|pagamento efetuado|pagamento realizado|pagamento aprovado|transa(?:cao|ção) aprovada|compra aprovada|compra|d[ée]bito|debitado|debitada|saque/i;

function toLocalISODate(ms) {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function reconcileOwnTransfers() {
  let changed = false;
  const candidates = (db.txs || []).filter(t =>
    t.status === 'paid' &&
    !t.refOrderId &&
    t.accountId &&
    t.accountId !== 'pending' &&
    ['Gasto', 'Operação', 'Outras Receitas'].includes(t.cat)
  );
  for (let i = 0; i < candidates.length; i++) {
    const a = candidates[i];
    if (a.cat === 'Transferência') continue;
    const aMs = a.createdAt ? new Date(a.createdAt).getTime() : new Date((a.date || todayISO()) + 'T12:00:00').getTime();
    const match = candidates.find(b => {
      if (b === a || b.cat === 'Transferência') return false;
      if (b.type === a.type || b.accountId === a.accountId) return false;
      if (Math.abs((Number(b.amount) || 0) - (Number(a.amount) || 0)) >= 0.01) return false;
      const bMs = b.createdAt ? new Date(b.createdAt).getTime() : new Date((b.date || todayISO()) + 'T12:00:00').getTime();
      return Math.abs(aMs - bMs) <= 15 * 60 * 1000;
    });
    if (match) {
      a.cat = 'Transferência';
      match.cat = 'Transferência';
      a.transferPeerId = match.id;
      match.transferPeerId = a.id;
      changed = true;
    }
  }
  if (changed) persistDB();
  return changed;
}

window.processPaymentNotification = function(rawText, sourceApp = '', msgId = '', eventTimeSec = 0, opts = {}) {
  try {
    const raw = String(rawText || '').trim();
    if (!raw || raw.startsWith('%')) return;

    const eventTimeMs = eventTimeSec ? Number(eventTimeSec) * 1000 : Date.now();
    const eventDateISO = toLocalISODate(eventTimeMs);
    const eventIsoStr = new Date(eventTimeMs).toISOString();
    const normRaw = raw.toLowerCase().replace(/\s+/g, ' ').trim();

    if (msgId && db.queueSync.seenIds.includes(String(msgId))) return;

    const d0 = getDataZero();
    const d0At = getDataZeroAt();
    if (d0 && (eventDateISO < d0 || (d0At > 0 && eventTimeMs < d0At))) {
      if (msgId) {
        if (!db.queueSync.seenIds.includes(String(msgId))) db.queueSync.seenIds.push(String(msgId));
        if (db.queueSync.seenIds.length > 500) db.queueSync.seenIds = db.queueSync.seenIds.slice(-500);
      }
      return;
    }

    const src = String(sourceApp || '').trim().toLowerCase();
    const rawLow = raw.toLowerCase();
    const pattern = normalizeNotifPattern(raw);

    const markSeen = () => {
      if (msgId) {
        if (!db.queueSync.seenIds.includes(String(msgId))) db.queueSync.seenIds.push(String(msgId));
        if (db.queueSync.seenIds.length > 500) db.queueSync.seenIds = db.queueSync.seenIds.slice(-500);
      }
    };

    if (db.escutaRules && Array.isArray(db.escutaRules.blocked)) {
      const isBlocked = db.escutaRules.blocked.some(b => b.pattern === pattern && (!b.sourceApp || !src || b.sourceApp === src));
      if (isBlocked) { markSeen(); persistDB(); return; }
    }

    const rsMatch = raw.match(/R\$\s*(\d{1,3}(?:\.\d{3})*,\d{2}|\d+[.,]\d{2}|\d+)/i);
    if (!rsMatch) return;
    const amount = toAmount(rsMatch[1]);
    if (amount <= 0) return;

    if (src && Array.isArray(db.spamSenders) && db.spamSenders.includes(src)) return;

    let accountId = null, cardId = null;
    if (src.includes('riachuelo')) cardId = 'card_riachuelo';
    else if (src.includes('neon')) cardId = 'card_neon';
    else if (src.includes('htn')) cardId = 'card_htn';
    else if (src.includes('pernambucana')) cardId = 'card_pernambucana';
    if (src.includes('gabba') || src.includes('caixa')) accountId = 'caixa';
    else if (src.includes('c6')) accountId = 'c6';
    else if (src.includes('inter')) accountId = 'inter';
    else if (src.includes('nubank') || src.includes('com.nu.') || /\bnu\b/.test(src)) accountId = 'nubank';

    if (!cardId && !accountId) {
      if (rawLow.includes('riachuelo')) cardId = 'card_riachuelo';
      else if (rawLow.includes('neon')) cardId = 'card_neon';
      else if (rawLow.includes('htn')) cardId = 'card_htn';
      else if (rawLow.includes('pernambucana')) cardId = 'card_pernambucana';
      else if (rawLow.includes('nubank') || rawLow.includes('nuconta') || /\bnu\b/.test(rawLow)) accountId = 'nubank';
      else if (rawLow.includes('caixa')) accountId = 'caixa';
      else if (rawLow.includes('c6')) accountId = 'c6';
      else if (rawLow.includes('inter')) accountId = 'inter';
    }

    const isOfficial = Boolean(cardId || accountId);

    const learnedRule = (db.escutaRules && Array.isArray(db.escutaRules.learned))
      ? db.escutaRules.learned.find(r => r.pattern === pattern && (!r.sourceApp || !src || r.sourceApp === src))
      : null;

    let notifScore = 0;
    if (SCORE_POS_ACTION.test(raw)) notifScore += 3;
    if (SCORE_POS_METHOD.test(raw)) notifScore += 2;
    if (isOfficial) notifScore += 2;
    if (SCORE_NEG_OFFER.test(raw)) notifScore -= 4;
    if (SCORE_NEG_PROMO.test(raw)) notifScore -= 3;

    if (!learnedRule && notifScore <= 0 && !isOfficial) {
      markSeen(); persistDB(); return;
    }

    const targetAccountId = learnedRule ? learnedRule.accountId : (cardId || accountId || 'pending');
    let isTriagem = !learnedRule && (targetAccountId === 'pending' || notifScore < 4);

    const hasIn = IN_WORDS.test(raw);
    const hasOut = OUT_WORDS.test(raw);
    let type = null;

    if (learnedRule) {
      type = learnedRule.type || 'expense';
    } else if (hasIn && !hasOut) {
      type = 'income';
    } else if (hasOut && !hasIn) {
      type = 'expense';
    } else if (hasIn && hasOut) {
      if (/recebeu|recebemos|recebido|recebida|recebimento|adicionado|adicionada|adicionou|creditado|creditada|estorno|reembolso/i.test(raw)) type = 'income';
      else type = 'expense';
    } else {
      type = 'expense';
      isTriagem = true;
    }

    const isDup = db.txs.some(t => {
      if (t.type !== type) return false;
      if (Math.abs((Number(t.amount) || 0) - amount) >= 0.01) return false;
      if ((t.accountId || '') !== targetAccountId) {
        if (t.accountId !== 'pending' || (t.sourceApp || '').toLowerCase() !== src) return false;
      }
      const txTime = t.createdAt ? new Date(t.createdAt).getTime() : new Date((t.date || eventDateISO) + 'T12:00:00').getTime();
      const diffMs = Math.abs(eventTimeMs - txTime);
      if (diffMs < 15 * 60 * 1000) return true;
      const normTx = String(t.rawNotif || t.desc || '').toLowerCase().replace(/\s+/g, ' ').trim();
      if (normTx && normTx === normRaw && diffMs < 60 * 60 * 1000) return true;
      return false;
    });

    markSeen();
    if (isDup) isTriagem = true;

    let desc = raw.length > 60 ? raw.substring(0, 60) + '...' : raw;
    desc = desc.replace(/\s+/g, ' ').trim();
    if (isDup && !desc.startsWith('[Repetido]')) desc = `[Repetido] ${desc}`;

    let cat = 'A Classificar';
    const inferCat = () => {
      const t = rawLow;
      if (/muffato|supermercado|mercado|atacad|hortifruti|padaria/.test(t)) return 'Mercado';
      if (/99 tecnologia|uber|99pay|transporte|combust|posto /.test(t)) return 'Transporte';
      if (/farmacia|farmácia|drogaria|hospital|clinica|clínica/.test(t)) return 'Saúde';
      if (/cinema|shopping|restaurante|japones|japonês|sushi|ifood|lazer/.test(t)) return 'Lazer';
      return 'Gasto';
    };
    if (learnedRule && !isDup) {
      cat = learnedRule.cat || (type === 'income' ? 'Outras Receitas' : (targetAccountId === 'caixa' ? 'Operação' : inferCat()));
    } else if (!isTriagem) {
      cat = type === 'income' ? 'Outras Receitas' : inferCat();
      if (accountId === 'caixa' && type === 'expense') cat = 'Operação';
    }

    const txId = String(Date.now()) + '_' + Math.floor(Math.random() * 1000);
    let transferPeer = null;

    if (!isTriagem && targetAccountId !== 'pending' && (!learnedRule || cat !== 'Investimento')) {
      transferPeer = db.txs.find(t => {
        if (t.status !== 'paid' || t.type === type || t.refOrderId) return false;
        if (!t.accountId || t.accountId === 'pending' || t.accountId === targetAccountId) return false;
        if (Math.abs((Number(t.amount) || 0) - amount) >= 0.01) return false;
        if (!['Gasto', 'Operação', 'Outras Receitas', 'Transferência'].includes(t.cat)) return false;
        const tMs = t.createdAt ? new Date(t.createdAt).getTime() : new Date((t.date || eventDateISO) + 'T12:00:00').getTime();
        return Math.abs(eventTimeMs - tMs) <= 15 * 60 * 1000;
      });
      if (transferPeer) {
        cat = 'Transferência';
        transferPeer.cat = 'Transferência';
        transferPeer.transferPeerId = txId;
      }
    }

    const newTx = {
      id: txId, type, desc, rawNotif: raw, amount, date: eventDateISO,
      accountId: isTriagem ? 'pending' : targetAccountId,
      cat, status: isTriagem ? 'pending' : 'paid',
      createdAt: eventIsoStr,
      sourceApp: sourceApp,
      ...(transferPeer ? { transferPeerId: transferPeer.id } : {})
    };
    db.txs.unshift(newTx);

    const targetCard = !isTriagem ? (db.cards || []).find(c => c.id === targetAccountId) : null;
    if (targetCard && !newTx.cardBillApplied) {
      const delta = type === 'income' ? -amount : amount;
      targetCard.bill = Math.max(0, Math.round(((Number(targetCard.bill) || 0) + delta) * 100) / 100);
      if (!Array.isArray(targetCard.history)) targetCard.history = [];
      if (!targetCard.history.some(h => String(h.id) === String(txId))) {
        targetCard.history.unshift({ id: txId, note: desc, amount: delta, createdAt: new Date().toISOString(), status: 'open' });
      }
      newTx.cardBillApplied = true;
    }

    persistDB();
    if (!opts.silent) {
      showToast(`${isTriagem ? 'A classificar' : (transferPeer ? 'Transferência' : (type === 'income' ? 'Entrada' : 'Saída'))} capturada: ${money(amount)}`);
      renderAll();
    }
  } catch (e) { console.error('Erro ao processar notificação', e); }
};

let queueBusy = false;
async function syncQueueHistory(forceLookbackSec = 0) {
  if (queueBusy) return { ok: false, reason: 'busy' };
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return { ok: false, reason: 'offline' };
  if (db.prefs && db.prefs.escutaOn === false && !forceLookbackSec) return { ok: false, reason: 'muted' };
  queueBusy = true;
  const ctrl = new AbortController();
  const killer = setTimeout(() => { try { ctrl.abort(); } catch (e) {} }, 12000);
  let processed = 0;

  try {
    const nowSec = Math.floor(Date.now() / 1000);
    const since = forceLookbackSec > 0
      ? Math.max(0, nowSec - forceLookbackSec)
      : (db.queueSync.lastTime ? Math.max(0, Number(db.queueSync.lastTime) - 10) : Math.max(0, nowSec - 43200));

    const resp = await fetch(`${QUEUE_JSON_URL}?poll=1&since=${since}`, { cache: 'no-store', signal: ctrl.signal });
    if (!resp.ok) return { ok: false, reason: 'http' };
    const text = await resp.text();
    const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
    const events = [];
    for (const line of lines) {
      try {
        const item = JSON.parse(line);
        if (item.event === 'message' && typeof item.message === 'string') events.push(item);
      } catch (e) {}
    }
    if (!events.length) return { ok: true, count: 0 };
    events.sort((a, b) => (Number(a.time) || 0) - (Number(b.time) || 0));

    let maxTime = Number(db.queueSync.lastTime) || 0;
    for (const ev of events) {
      if (Number(ev.time) > maxTime) maxTime = Number(ev.time);
      const parts = ev.message.split('|');
      const sourceApp = (parts[0] || '').trim();
      const rawText = parts.slice(1).join('|').trim();
      if (rawText) {
        const beforeLen = db.txs.length + (db.triagem ? db.triagem.length : 0);
        processPaymentNotification(rawText, sourceApp, ev.id || `${ev.time}_${rawText}`, ev.time, { silent: true });
        const afterLen = db.txs.length + (db.triagem ? db.triagem.length : 0);
        if (afterLen > beforeLen) processed++;
      }
    }
    reconcileOwnTransfers();
    if (maxTime > 0) {
      db.queueSync.lastTime = maxTime;
      persistDB();
    }
    if (processed > 0) renderAll();
    return { ok: true, count: processed, total: events.length };
  } catch (e) {
    return { ok: false, reason: 'error' };
  } finally {
    clearTimeout(killer);
    queueBusy = false;
  }
}

window.syncNowFromSettings = async function() {
  showToast('Sincronizando últimas 24h...');
  const res = await syncQueueHistory(86400);
  if (!res || !res.ok) {
    if (res && res.reason === 'offline') return showToast('Sem internet no momento.', false);
    return showToast('Não foi possível consultar a fila agora.', false);
  }
  if (res.count > 0) showToast(`${res.count} lançamento(s) importado(s)!`);
  else showToast(`Fila verificada (${res.total || 0} msg) · nada novo.`);
};

// ===== PULL TO REFRESH =====
function initPullToRefresh() {
  const indicator = document.getElementById('ptr-indicator');
  const icon = indicator?.querySelector('svg');
  if (!indicator || !icon) return;
  let startY = null, lastY = null, pulling = false;
  const threshold = 140;
  const deadZone = 28;

  const reset = () => {
    startY = null; lastY = null; pulling = false;
    indicator.classList.remove('active', 'loading');
    indicator.style.transform = 'translateX(-50%) translateY(-60px)';
    indicator.style.opacity = '';
    icon.classList.remove('ptr-spinning');
    icon.style.transform = 'rotate(0deg)';
  };

  document.addEventListener('touchstart', e => {
    const anyModalOpen = !!document.querySelector('[id$="Modal"]:not(.hidden)');
    const inModal = anyModalOpen || (e.target && e.target.closest && e.target.closest('.modal-scroll, [role="dialog"], [id$="Modal"], input, textarea, select'));
    const scroller = document.querySelector('main'); const topY = scroller ? scroller.scrollTop : 0;
    if (!inModal && topY <= 3 && e.touches?.length === 1) {
      startY = e.touches[0].clientY;
      lastY = startY;
    } else {
      startY = null;
      lastY = null;
    }
    pulling = false;
  }, { passive: true });

  document.addEventListener('touchmove', e => {
    if (startY === null || !e.touches?.length || e.touches.length > 1) return;
    const scroller = document.querySelector('main'); const topY = scroller ? scroller.scrollTop : 0;
    if (topY > 3) { reset(); return; }
    lastY = e.touches[0].clientY;
    const dist = lastY - startY;
    if (dist > deadZone) {
      // A tela fica fixa; só a bolinha do indicador desce.
      if (e.cancelable) e.preventDefault();
      pulling = true;
      const eff = dist - deadZone;
      const p = Math.min(1, eff / threshold);
      indicator.classList.add('active');
      indicator.style.transform = `translateX(-50%) translateY(${Math.min(64, eff * 0.65 - 20)}px)`;
      indicator.style.opacity = String(Math.max(0.35, p));
      icon.style.transform = `rotate(${p * 180}deg)`;
    } else if (pulling) {
      reset();
    }
  }, { passive: false });

  const finish = () => {
    if (startY === null) return;
    const dist = (lastY ?? startY) - startY;
    const wasPulling = pulling;
    if (!wasPulling || dist < threshold + deadZone) { reset(); return; }
    startY = null; lastY = null; pulling = false;
    indicator.classList.remove('active');
    indicator.classList.add('loading');
    icon.classList.add('ptr-spinning');
    indicator.style.transform = 'translateX(-50%) translateY(20px)';
    indicator.style.opacity = '1';
    setTimeout(() => { location.reload(); }, 280);
  };
  document.addEventListener('touchend', finish, { passive: true });
  document.addEventListener('touchcancel', reset, { passive: true });
  window.addEventListener('blur', reset);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState !== 'visible') reset(); });
}

// ===== BOOT =====
function initApp() {
  loadDB();
  reconcileOwnTransfers();
  currentTab = 'quick';
  window.switchTab('quick');
  initPullToRefresh();

  document.addEventListener('click', e => {
    const panel = document.getElementById('notifPanel');
    const bellBtn = document.getElementById('notif-bell-btn');
    if (panel && !panel.classList.contains('hidden') && !panel.contains(e.target) && (!bellBtn || !bellBtn.contains(e.target))) {
      panel.classList.add('hidden');
    }
  });

  if (typeof navigator !== 'undefined' && navigator.serviceWorker && navigator.serviceWorker.register) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  syncQueueHistory();
  setInterval(() => syncQueueHistory(), 25000);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      loadDB();
      reconcileOwnTransfers();
      renderAll();
      syncQueueHistory();
    }
  });
}

(async function start() {
  try {
    await bootStorage();
  } catch (e) {
    setIdbError('boot', e);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp, { once: true });
  } else {
    initApp();
  }
})();
})();
</script>
</body>
</html>
</body>
