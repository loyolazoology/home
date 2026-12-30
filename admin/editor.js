<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Manage Student Spotlight | AZ-BT, Loyola College</title>
<link rel="icon" type="image/svg+xml" href="/loyola_college.svg">
<link rel="stylesheet" href="/common/common.css">
<script src="/common/layout.js" defer></script>
<style>
.page-content [hidden]{display:none!important}
.page-content .adm-box{max-width:400px;margin:0 auto 40px;background:#fff;border-radius:14px;border-top:4px solid var(--gold,#D4A64A);box-shadow:0 12px 32px rgba(5,24,56,.14);padding:28px 24px;animation:adm-rise .5s both}
.page-content .adm-icon{display:block;text-align:center;font-size:2.2rem;color:var(--blue,#23365D);margin-bottom:14px}
.page-content .adm-label{display:block;font-weight:600;font-size:.85rem;color:var(--blue,#23365D);margin:12px 0 4px}
.page-content .adm-input{width:100%;box-sizing:border-box;padding:11px 12px;font:inherit;font-size:1rem;border:1px solid #cfd6e4;border-radius:8px}
.page-content .adm-input:focus{outline:2px solid var(--gold,#D4A64A);border-color:transparent}
.page-content .adm-row{display:flex;gap:8px}
.page-content .adm-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:8px;padding:11px 18px;font:600 .9rem Poppins,sans-serif;background:var(--blue,#23365D);color:#fff;cursor:pointer}
.page-content .adm-btn:hover{background:var(--maroon,#6C232E)}
.page-content .adm-btn:disabled{opacity:.6;cursor:wait}
.page-content .adm-wide{width:100%;margin-top:18px}
.page-content .adm-msg{min-height:1.4em;margin-top:12px;font-size:.85rem;text-align:center;color:var(--maroon,#6C232E)}
.page-content .adm-bar{display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;margin-bottom:18px}
.page-content .adm-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:16px;margin-bottom:30px}
.page-content .adm-tile{display:block;text-align:center;text-decoration:none;background:#fff;border-radius:14px;padding:24px 14px;color:var(--blue,#23365D);box-shadow:0 8px 24px rgba(5,24,56,.12);border-bottom:3px solid var(--gold,#D4A64A);transition:transform .2s;animation:adm-rise .5s both}
.page-content .adm-tile:hover{transform:translateY(-4px)}
.page-content .adm-tile i{display:block;font-size:1.8rem;color:var(--maroon,#6C232E);margin-bottom:10px}
.page-content .adm-tile strong{display:block}
.page-content .adm-tile span{font-size:.8rem;opacity:.75}
@keyframes adm-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.page-content *{animation:none!important;transition:none!important}}
.page-content .ed{max-width:820px;margin:0 auto 40px}
.page-content .ed .adm-box{max-width:none;margin:0 0 24px}
.page-content textarea.adm-input{resize:vertical}
.page-content .ed-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}
.page-content .ed-check{display:flex;gap:8px;align-items:center;margin-top:14px;font-size:.9rem}
.page-content .ed-hint{font-size:.75rem;color:#666;margin-top:4px}
.page-content .ed-item{background:#fff;border-radius:12px;padding:14px 16px;margin-bottom:12px;box-shadow:0 4px 14px rgba(5,24,56,.1);border-left:4px solid var(--gold,#D4A64A)}
.page-content .ed-item h3{color:var(--blue,#23365D);font-size:1rem;line-height:1.4;margin:4px 0;overflow-wrap:anywhere}
.page-content .ed-meta{font-size:.75rem;color:#666;overflow-wrap:anywhere}
.page-content .ed-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.page-content .ed{max-width:960px}
.page-content .adm-alt{background:#5b6478}
.page-content .ed-previews{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0}
.page-content .ed-file{width:120px;display:flex;flex-direction:column;gap:6px;align-items:center;border:1px solid #cfd6e4;border-radius:10px;padding:8px;font-size:.72rem;text-align:center;overflow-wrap:anywhere}
.page-content .ed-file img{width:100%;height:80px;object-fit:cover;border-radius:6px}
.page-content .ed-file-icon{font-size:2.4rem;line-height:80px;color:var(--blue,#23365D)}
.page-content .ed-remove{border:0;background:none;color:var(--maroon,#6C232E);font:600 .75rem Poppins,sans-serif;cursor:pointer;margin-top:auto}
.page-content .table-wrap{overflow-x:auto;background:#fff;border-radius:12px;box-shadow:0 4px 14px rgba(5,24,56,.1)}
.page-content .ed-table{width:100%;min-width:680px;border-collapse:collapse;font-size:.85rem}
.page-content .ed-table th,.page-content .ed-table td{padding:10px 12px;text-align:left;vertical-align:top;border-bottom:1px solid #e6eaf2}
.page-content .ed-table th{color:var(--blue,#23365D);background:#f1f3f6}
.page-content .ed-table .ed-actions{margin-top:0;flex-wrap:nowrap}
.page-content .ed-table .adm-btn{padding:8px 12px;font-size:.8rem}
.page-content .ed-status{display:inline-block;padding:3px 10px;border-radius:50px;font-size:.72rem;font-weight:700;background:#eceef3;color:#555}
.page-content .ed-live{background:#e4f3e7;color:#1d6b31}
.page-content .ed-students .adm-input{margin-bottom:8px}
.page-content .ed-suggest{list-style:none;margin:-4px 0 8px;padding:4px;max-height:260px;overflow-y:auto;border:1px solid #cfd6e4;border-radius:8px;background:#fff;box-shadow:0 10px 24px rgba(5,24,56,.14);animation:adm-rise .2s both}
.page-content .ed-suggest li{display:flex;justify-content:space-between;gap:4px 12px;flex-wrap:wrap;padding:8px 10px;border-radius:6px;cursor:pointer;font-size:.85rem}
.page-content .ed-suggest li span{color:#666;font-size:.75rem}
.page-content .ed-suggest li:hover,.page-content .ed-suggest li[aria-selected="true"]{background:#fbf3df}
.page-content .ed-chips{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}
.page-content .ed-chip{display:grid;grid-template-columns:1fr auto auto;align-items:center;gap:8px;padding:6px 6px 6px 12px;border:1px solid #e6d5ab;border-radius:8px;background:#fdf9ee;font-size:.8rem;animation:adm-rise .25s both}
.page-content .ed-chip strong{overflow-wrap:anywhere}
.page-content .ed-chip em{font-style:normal;font-size:.72rem;color:var(--maroon,#6C232E);white-space:nowrap}
.page-content .ed-chip button{border:0;background:none;cursor:pointer;color:var(--maroon,#6C232E);width:28px;height:28px}
.page-content .ed-manual{margin-top:10px;font-size:.85rem}
.page-content .ed-manual summary{cursor:pointer;color:var(--blue,#23365D);font-weight:600}
.page-content .ed-manual .ed-two{margin:8px 0}
.page-content .ed-item,.page-content .table-wrap{animation:adm-rise .4s both}
</style>
</head>
<body>
<site-header></site-header>

<main class="page-content">
  <div class="container">
    <h1 class="page-title">Manage Student Spotlight</h1>
    <div class="ed">
      <div class="adm-bar">
        <a class="adm-btn" href="/admin/"><i class="fa-solid fa-arrow-left"></i> Dashboard</a>
        <button class="adm-btn" type="button" id="logout"><i class="fa-solid fa-right-from-bracket"></i> Log out</button>
      </div>

      <form class="adm-box" id="form"></form>

      <p class="adm-msg" id="msg" role="status" aria-live="polite">Loading...</p>
      <input class="adm-input" id="search" placeholder="Search title, student, category, ID or status" aria-label="Search">
      <div id="list" style="margin-top:14px"></div>
    </div>
  </div>
</main>

<site-footer></site-footer>
<script src="/common/config.js"></script>
<script src="/admin/admin.js"></script>
<script src="/admin/editor.js"></script>
<script>
AZBTEditor.start({
  module: 'spotlight',
  noun: 'spotlight',
  students: {
    csv: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQi4AovLdJDN3HubeVOQNBKOCtkaJcA5ogxdCe81z8WoDQUaoCxYk7Y48vWQm1u_FRH3k5gikxCLBQk/pub?gid=0&single=true&output=csv',
    names: 'students_names',
    depts: 'dept_numbers'
  }
});
</script>
</body>
</html>
