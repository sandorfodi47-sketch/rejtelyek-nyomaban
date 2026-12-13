window.createDetectiveProfile = function (files, esc) {
  const key = 'detektiv-aktak:profile:v1';
  const defaults = {base:'male',face:'classic',skin:'ivory',hair:'swept',hairColor:'natural',eyes:'original',beard:'none',clothes:'suit',hat:'none',glasses:'none',clip:'none',badge:'badge'};
  let data = {completed:false, name:'', appearance:{...defaults}, activity:{}};
  try {
    const restored = JSON.parse(localStorage.getItem(key));
    if(restored) data={...data,...restored,appearance:{...defaults,...restored.appearance}};
  } catch { /* A fresh profile remains usable for this visit. */ }
  let saved = true;

  const fields = [
    ['base','Alapkarakter',[['male','Férfi'],['female','Nő']]],
    ['face','Arcforma',[['classic','Klasszikus'],['narrow','Keskeny'],['broad','Széles']]],
    ['skin','Bőrtónus',[['ivory','Világos'],['warm','Meleg közép'],['tan','Napbarnított'],['deep','Mély']]],
    ['hair','Frizura',[['swept','Oldalra fésült'],['wavy','Hullámos'],['slick','Hátrasimított'],['none','Borotvált']]],
    ['hairColor','Hajszín',[['natural','Eredeti'],['black','Fekete'],['brown','Barna'],['copper','Rézvörös'],['blond','Szőke'],['silver','Ősz']]],
    ['eyes','Szemszín',[['original','Eredeti'],['blue','Kék'],['green','Zöld'],['hazel','Mogyoróbarna'],['gray','Szürke']]],
    ['beard','Arcszőrzet',[['none','Nincs'],['stubble','Borosta'],['mustache','Bajusz'],['short','Rövid szakáll']]],
    ['clothes','Ruházat',[['suit','Sötétkék zakó'],['coat','Ballonkabát'],['shirt','Olívazöld ing'],['none','Egyszerű póló']]],
    ['hat','Fejfedő',[['none','Nincs'],['fedora','Nyomozói kalap'],['beret','Barett'],['cap','Sapka']]],
    ['glasses','Szemüveg',[['none','Nincs'],['glasses','Teknőckeretes']]],
    ['clip','Kiegészítő',[['none','Nincs'],['clip','Ezüst hajcsat']]],
    ['badge','Jelvény',[['badge','Kitűzve'],['none','Nincs kitűzve']]]
  ];

  function persist(){
    try {localStorage.setItem(key,JSON.stringify(data));saved=true;}
    catch {saved=false;}
  }
  function update(field,value){
    const definition=fields.find(([id])=>id===field);
    if(field==='name')data.name=value.slice(0,40);
    else if(definition?.[2].some(([id])=>id===value))data.appearance[field]=value;
    persist();
  }
  function finish(){
    data.name=data.name.trim();
    if(!data.name)return false;
    data.completed=true;persist();return true;
  }
  function sync(file,state,elapsed=0,start=false){
    const existing=data.activity[file.id];
    if(!existing && !start && !state.found.length && !state.heard.length && !state.solved)return;
    const activity=existing || {found:[],solved:false,seconds:0};
    const found=[...new Set([...activity.found,...state.found])];
    const solved=activity.solved || state.solved;
    if(existing && !elapsed && found.length===activity.found.length && solved===activity.solved)return;
    data.activity[file.id]={found,solved,seconds:activity.seconds+elapsed};
    persist();
  }
  function stats(){
    const history=files.map(file=>data.activity[file.id]).filter(Boolean);
    const solved=history.filter(item=>item.solved).length;
    const evidence=history.reduce((sum,item)=>sum+item.found.length,0);
    return {solved,evidence,active:history.length-solved,waiting:files.length-history.length,
      rate:history.length?Math.round(solved/history.length*100):null,
      seconds:history.reduce((sum,item)=>sum+item.seconds,0)};
  }
  function portrait(className=''){
    const a=data.appearance;
    const layer=(file,kind)=>file==='none'?'':'<img alt="" class="avatar-layer '+kind+'" src="assets/avatar/'+file+'.png" draggable="false">';
    return '<div class="avatar '+className+'" role="img" aria-label="A saját nyomozó portréja">'+
      '<div class="avatar-identity face-'+a.face+'">'+layer('base-'+a.base+'-'+a.skin,'avatar-base')+
      (a.eyes==='original'?'':layer('eyes-'+a.base+'-'+a.eyes,'avatar-eyes'))+
      (a.beard==='none'?'':layer('beard-'+a.base+'-'+a.beard,'avatar-beard hair-'+a.hairColor))+
      layer(a.hair,'avatar-hair hair-'+a.hairColor)+layer(a.glasses,'avatar-glasses')+
      (a.hair==='none'?'':layer(a.clip,'avatar-clip'))+layer(a.hat,'avatar-hat')+'</div>'+
      layer(a.clothes,'avatar-clothes')+layer(a.badge,'avatar-badge')+'</div>';
  }
  const time = seconds => {
    const hours=Math.floor(seconds/3600), mins=Math.floor(seconds/60)%60;
    return hours?hours+' ó '+mins+' p':mins?mins+' p '+seconds%60+' mp':seconds+' mp';
  };
  function profile(){
    const s=stats();
    const ranks=s.solved>=5?'Vezető nyomozó':s.solved?'Bűnügyi nyomozó':'Próbaidős nyomozó';
    const metrics=[['Megoldott ügy',s.solved],['Folyamatban',s.active],['Megoldásra vár',s.waiting],
      ['Sikeres ügyek aránya',s.rate===null?'—':s.rate+'%'],['Egyedi bizonyíték',s.evidence],['Aktív nyomozási idő',time(s.seconds)]];
    const medals=[s.evidence>=5&&'Biztos szem · Öt különböző bizonyíték',s.solved&&'Első lezárt akta · Első megoldott ügy'].filter(Boolean);
    return '<section class="panel detective-card">'+portrait()+'<div><div class="eyebrow">'+ranks+'</div><h1>'+esc(data.name)+'</h1><p>A nyomozó személyi aktája</p><button class="button primary" type="button" data-action="nav" data-id="customize">Megjelenés szerkesztése →</button></div></section>'+
      '<section class="section"><h2>Szolgálati statisztika</h2><dl class="profile-stats">'+metrics.map(([label,value])=>'<div class="panel"><dt>'+label+'</dt><dd'+(label==='Aktív nyomozási idő'?' id="active-time"':'')+'>'+value+'</dd></div>').join('')+'</dl><small class="muted">A sikerarány a megkezdett ügyekhez viszonyít. Egy bizonyíték ügyenként egyszer számít.</small></section>'+
      '<section class="panel section"><h2>Kitüntetések</h2>'+(medals.length?'<ul class="medals">'+medals.map(m=>'<li>'+m+'</li>').join('')+'</ul>':'<p>A teljesítményért járó kitüntetések itt jelennek meg.</p>')+'</section>';
  }
  function editor(){
    return '<div class="page-title"><div class="eyebrow">BŰNÜGYI OSZTÁLY</div><h1>'+ (data.completed?'Megjelenés szerkesztése':'Hozd létre a nyomozódat')+'</h1><p>Válassz megjelenést és add meg a szolgálati nevedet.</p></div>'+
      '<div class="character-editor"><aside class="panel character-preview"><div id="avatar-preview">'+portrait()+'</div><div class="eyebrow">ÉLŐ ELŐNÉZET</div></aside>'+
      '<form id="character-form" class="panel"><label>Nyomozó neve<input name="name" type="text" maxlength="40" autocomplete="nickname" required value="'+esc(data.name)+'" placeholder="Például: Farkas Alex"></label>'+
      '<div class="grid two avatar-fields">'+fields.map(([id,label,options])=>'<label>'+label+'<select name="'+id+'">'+options.map(([value,text])=>'<option value="'+value+'"'+(data.appearance[id]===value?' selected':'')+'>'+text+'</option>').join('')+'</select></label>').join('')+'</div>'+
      '<p class="feedback" id="character-feedback" role="status"></p><button class="button primary">'+(data.completed?'Vissza a profilhoz →':'Nyomozás megkezdése →')+'</button></form></div>';
  }
  return {get data(){return data;},get saved(){return saved;},update,finish,sync,stats,time,portrait,profile,editor};
};
