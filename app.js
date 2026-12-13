(() => {
  const games = new Map(CASES.map(file=>[file.id,createInvestigation(file)]));
  const verified=new Set(MYSTERY_PROJECT.verified);
  const checkpoints=MYSTERY_PROJECT.checkpoints;
  const verifiedCount=checkpoints.filter(([id])=>verified.has(id)).length;
  const playablePercent=Math.round(100*verifiedCount/checkpoints.length);
  let file=CASES.find(item=>item.id==='GA-001')||CASES[0];
  let game=games.get(file.id);
  const root = document.querySelector('#shell');
  const pages = [
    ['story','Történet','▷'], ['office','Iroda','◈'], ['file','Ügyirat','▤'], ['scene','Helyszín','⌖'],
    ['people','Gyanúsítottak','♙'], ['lab','Labor','◬'], ['digital','Digitális nyomok','▣'],
    ['board','Bizonyítéktábla','◇'], ['accuse','Vádemelés','✓']
  ];
  const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const img = (id,alt='',cls='') => '<img class="'+cls+'" src="assets/'+id+'.webp" alt="'+esc(alt)+'" decoding="async" draggable="false">';
  const action = (label,type,id='',cls='button') => '<button type="button" class="'+cls+'" data-action="'+type+'" data-id="'+esc(id)+'">'+label+'</button>';
  const badge = label => '<span class="badge">'+label+'</span>';
  const heading = (tag,title,copy='') => '<div class="page-title"><div class="eyebrow">'+tag+'</div><h1>'+title+'</h1>'+(copy?'<p>'+copy+'</p>':'')+'</div>';
  const detective = createDetectiveProfile(CASES,esc);
  const investigating = new Set(['file','scene','people','lab','digital','board','accuse']);
  let lastInput=Date.now(), lastTick=Date.now(), partial=0;
  for(const record of CASES)detective.sync(record,games.get(record.id).state);
  const empty = message => '<p class="empty">'+message+'</p>';
  const campaign = createCampaign(CASES,games,esc,action,img,heading,empty);
  file=CASES.find(item=>item.id===campaign.data.active)||file;
  game=games.get(file.id);
  const story=createCaseStory(esc,action,img,()=>refreshAt(storyFocus),campaign.data);
  let storyFocus=null;
  story.open(file);
  if(campaign.data.route==='case'&&!game.state.briefed)campaign.data.route='story';
  const timelineVisible = i=>file.timelineNeeds?(!file.timelineNeeds[i]||game.has(file.timelineNeeds[i])):[true,game.has('msg'),game.has('video'),game.has('access'),game.has('audio'),true][i];
  const evidence = id => file.evidence[id];

  const option = (id,label,on=false) => '<option value="'+esc(id)+'"'+(on?' selected':'')+'>'+esc(label)+'</option>';

  let sceneIndex=0, cameraIndex=0, playing=0, zoom=1, person='', returnFocus=null, modal=null, pendingLink=['',''];
  let audioContext, ambience;
  function sound() {
    if (!campaign.data.uiSound) { if(ambience){ambience.stop();ambience=null;} return; }
    try {
      audioContext ||= new AudioContext();
      audioContext.resume().catch(()=>{});
      if(!ambience){
        ambience=audioContext.createOscillator();
        const level=audioContext.createGain();
        ambience.type='sine'; ambience.frequency.value=49; level.gain.value=.028;
        ambience.connect(level).connect(audioContext.destination); ambience.start();
      }
      const ping=audioContext.createOscillator(), gain=audioContext.createGain(), now=audioContext.currentTime;
      ping.frequency.setValueAtTime(420,now); ping.frequency.exponentialRampToValueAtTime(205,now+.13);
      gain.gain.setValueAtTime(.034,now); gain.gain.exponentialRampToValueAtTime(.001,now+.16);
      ping.connect(gain).connect(audioContext.destination); ping.start(); ping.stop(now+.17);
    } catch { /* Audio is optional. */ }
  }

  function office() {
    const shortcuts=[
      ['scene','Helyszínelés','Vizsgáld át a galériát.','⌖'],['people','Kihallgatások','Ellenőrizd a három alibit.','♙'],
      ['lab','Laboratórium','Hasonlítsd össze a mintákat.','◬'],['digital','Digitális nyomozás','Vesd össze a naplókat és a felvételeket.','▣'],
      ['board','Bizonyítéktábla','Kapcsold össze a nyomokat.','◇'],['accuse','Vádemelés','Állítsd össze a jelentést.','✓']
    ];
    const recent=game.state.found.slice(-3).reverse();
    return '<div class="dashboard"><div><section class="hero">'+img(file.cover,'Helyszíni fotó')+
      '<div class="hero-copy"><div class="hero-top"><span class="status-dot"></span>'+ (game.state.solved?'LEZÁRT ÜGY':'AKTÍV ÜGY')+'<span> / '+file.id+'</span></div><h1>'+file.title+'</h1><p>'+file.location+' · '+file.date+'</p><div class="hero-actions">'+action(game.state.solved?'Ügy lezárása':'Nyomozás folytatása <span>→</span>','nav',game.state.solved?'accuse':'scene','button primary')+action('Ügyirat','nav','file','button secondary')+'</div></div></section>'+
      '<section class="section"><h2>Nyomozási eszközök</h2><div class="tools">'+shortcuts.map(([id,name,desc,icon])=>action('<i>'+icon+'</i><span><strong>'+name+'</strong><small>'+desc+'</small></span><b>›</b>','nav',id,'tool-card')).join('')+'</div></section></div>'+
      '<aside class="brief"><section class="panel briefing"><div class="eyebrow">ÜGYÖSSZEFOGLALÓ</div><h2>Első jelentés</h2><p>'+file.summary+'</p>'+action('Teljes ügyirat →','nav','file','text-button')+'</section><section class="panel briefing"><div class="eyebrow">NYOMOZÁSI NAPLÓ</div><h2>Friss bizonyítékok</h2>'+ (recent.length?recent.map(id=>record(id)).join(''):empty('A begyűjtött nyomok itt jelennek meg.'))+'</section></aside></div>';
  }

  function record(id) {
    const [name,type]=evidence(id);
    return action('<span><small>'+type+'</small><strong>'+name+'</strong></span><b>›</b>','evidence',id,'record');
  }

  function caseFile() {

    return heading(file.id+' / ÜGYIRAT','Ügyirat','A helyszínre érkező egység jelentése és a hitelesített események.')+
      '<div class="grid two"><article class="panel paper"><div class="eyebrow">RENDŐRSÉGI JELENTÉS · 01</div><h2>'+file.title+'</h2><p>'+file.summary+'</p><p>'+file.report+'</p></article>'+
      '<article class="panel victim">'+(file.victimImage?img(file.victimImage,file.victimName+' portréja'):'<span class="person-fallback">▤</span>')+'<div><div class="eyebrow">ÉRINTETT SZEMÉLY</div><h2>'+esc(file.victimName)+'</h2><p>'+file.victim+'</p></div></article></div>'+
      '<section class="panel section"><h2>Időrend</h2><ol class="timeline">'+file.timeline.map(([time,event],i)=>timelineVisible(i)?'<li><time>'+time+'</time><span>'+event+'</span></li>':'').join('')+'</ol></section>';
  }

  function crimeScene() {
    const scene=file.scenes[sceneIndex];
    return heading(file.id+' / HELYSZÍNELÉS','Helyszínelés','Vizsgáld meg a fényképeket. A jelölt részleteket megnyitva rögzítheted a nyomokat.')+
      '<div class="scene-menu">'+file.scenes.map(({name},i)=>action(name,'scene',i,'button '+(i===sceneIndex?'active':''))).join('')+'</div>'+
      '<section class="panel photo-panel"><div class="photo-toolbar"><span>'+scene.caption+'</span><div>'+action('−<span class="sr"> Kicsinyítés</span>','zoom','-','icon-button')+action(Math.round(100*zoom)+'%<span class="sr"> Nagyítás alaphelyzetbe</span>','zoom','0','icon-button')+action('+<span class="sr"> Nagyítás</span>','zoom','+','icon-button')+'</div></div>'+
      '<div class="photo-viewport" tabindex="0" aria-label="Nagyított kép mozgatása görgetéssel"><div class="photo" style="width:'+zoom*100+'%">'+img(scene.id,scene.name)+scene.clues.map(([id,x,y],i)=>'<button type="button" class="hotspot '+(game.has(id)?'collected':'')+'" style="left:'+x+'%;top:'+y+'%" data-action="evidence" data-id="'+id+'" aria-label="'+(game.has(id)?esc(evidence(id)[0]):'Megvizsgálható képrészlet '+(i+1))+'">'+(game.has(id)?'✓':'+')+'</button>').join('')+'</div></div>'+
      '<div class="photo-caption"><span>'+scene.name+'</span><span>'+scene.clues.filter(([id])=>game.has(id)).length+' / '+scene.clues.length+' rögzítve</span></div></section>';
  }

  function people() {
    const profile=file.people.find(p=>p.id===person);
    if(!profile) return heading(file.id+' / SZEMÉLYEK','Gyanúsítottak','Nyisd meg a személyi aktát a vallomás felvételéhez.')+
      '<div class="grid three">'+file.people.map(p=>action(img(p.id,p.name+' portréja')+'<div><small>'+p.role+'</small><strong>'+p.name+'</strong><span>Akta megnyitása →</span></div>','person',p.id,'profile')).join('')+'</div>';
    return action('← Gyanúsítottak','person','','text-button back')+
      '<div class="panel person-detail">'+img(profile.id,profile.name+' portréja')+'<div><div class="eyebrow">'+profile.role+' · '+profile.age+' éves</div><h1>'+profile.name+'</h1><p>'+profile.relation+'</p><dl><dt>Lehetséges indíték</dt><dd>'+profile.motive+'</dd><dt>Bejelentett alibi</dt><dd>'+profile.alibi+'</dd></dl></div></div>'+
      '<section class="panel section"><h2>Kihallgatás</h2><div class="questions">'+file.interviews[person].map(q=>{
        const heard=game.state.heard.includes(q.id);
        const available=game.ready(q.needs);
        if(!available) return '<div class="locked"><strong>Zárolt kérdés</strong><small>Szükséges nyomok: '+q.needs.filter(id=>!game.has(id)).map(id=>evidence(id)[0]).join(', ')+'</small></div>';
        return '<article>'+action(q.ask+' <span>'+(heard?'✓':'→')+'</span>','question',q.id,'question')+(heard?'<blockquote>'+q.reply+'</blockquote>':'')+'</article>';
      }).join('')+'</div></section>';
  }

  function laboratory() {
    return heading(file.id+' / KRIMINALISZTIKA','Laboratórium','A helyszínről rögzített nyomokból ellenőrizhető leletek készülnek.')+
      '<div class="grid two">'+file.lab.map(test=>'<article class="panel lab"><div class="eyebrow">'+(game.has(test.id)?'LELET ELKÉSZÜLT':game.ready(test.needs)?'MINTA ELÉRHETŐ':'MINTÁRA VÁR')+'</div><h2>'+test.name+'</h2><p>'+test.method+'</p>'+
      (game.has(test.id)?record(test.id):game.ready(test.needs)?action('Vizsgálat elvégzése →','test',test.id,'button primary'):empty('Szükséges: '+test.needs.map(id=>evidence(id)[0]).join(', ')))+'</article>').join('')+'</div>';
  }

  function digital() {
    return heading(file.id+' / ADATELEMZÉS','Digitális nyomozás','Ellenőrizd a mozgásokat, az időbélyegeket és a szereplők közti kommunikációt.')+
      '<div class="grid two">'+file.digital.map(id=>'<article class="panel digital-card"><div class="eyebrow">'+evidence(id)[1]+'</div><h2>'+evidence(id)[0]+'</h2>'+
      action(id==='video'?'Felvétel megnyitása →':game.has(id)?'Adatlap megnyitása →':'Adatlap ellenőrzése →',id==='video'?'camera':'evidence',id,'text-button')+
      (game.has(id)?badge('Rögzítve'):'')+'</article>').join('')+'</div>';
  }

  function boardEntries() {
    return [
      ...file.people.map(p=>[p.id,p.name,'Személy']),
      ['victim',file.victimName,'Érintett személy'],
      ...file.scenes.map(s=>[s.id,s.name,'Helyszín']),
      ...file.timeline.map(([time,event],i)=>['event'+i,time+' · '+event,'Esemény']).filter((_,i)=>timelineVisible(i)),
      ...game.state.found.map(id=>[id,evidence(id)[0],evidence(id)[1]])
    ];
  }
  const nodeLabel = id => boardEntries().find(entry=>entry[0]===id)?.[1] || id;
  function board() {
    const entries=boardEntries();
    const nodes=which=>option('','Válassz elemet…')+entries.map(([id,name,type])=>option(id,type+' · '+name,pendingLink[which]===id)).join('');
    return heading(file.id+' / ÖSSZEFÜGGÉSEK','Bizonyítéktábla','Kösd össze a személyeket, nyomokat, helyszíneket és időpontokat. Adj címet az összefüggésnek.')+
      '<div class="grid two"><section class="panel"><h2>Kapcsolat rögzítése</h2><form id="link-form"><label>Első elem<select required id="from">'+nodes(0)+'</select></label><label>Második elem<select required id="to">'+nodes(1)+'</select></label><label>Kapcsolat leírása<input name="relation" maxlength="100" required placeholder="Például: cáfolja az alibit"></label><p class="feedback" id="link-feedback" role="status"></p><button class="button primary">Kapcsolat mentése</button></form></section>'+
      '<section class="panel"><h2>Nyomozói jegyzet</h2><label><span class="sr">Jegyzet szövege</span><textarea id="notes" rows="7" placeholder="Mit szeretnél még ellenőrizni?">'+esc(game.state.notes)+'</textarea></label><small class="muted">Írás közben automatikusan ment.</small></section></div>'+
      '<section class="panel board-lines section"><h2>Rögzített kapcsolatok</h2>'+(game.state.links.length?game.state.links.map(({from,to,relation},i)=>'<div class="connection"><div><strong>'+esc(nodeLabel(from))+'</strong><div class="connector">↓ <span>'+esc(relation)+'</span></div><strong>'+esc(nodeLabel(to))+'</strong></div>'+action('Törlés','unlink',i,'text-button')+'</div>').join(''):empty('A mentett kapcsolatok itt jelennek meg.'))+'</section>'+
      '<section class="panel section"><h2>Bizonyítéktár</h2>'+(game.state.found.length?'<div class="grid two">'+game.state.found.map(record).join('')+'</div>':empty('Még nincs begyűjtött bizonyíték.'))+'</section>';
  }
  function accusation() {
    if(game.state.solved) return heading(file.id+' / LEZÁRT ÜGY','Ügy lezárva','A benyújtott vádiratot a parancsnokság elfogadta.')+
      '<section class="panel verdict"><span class="verdict-icon">✓</span><h2>Az események rekonstrukciója</h2><p>'+file.accusation.conclusion+'</p><h3>A többi gyanúsított alibije</h3><p>'+file.accusation.looseEnds+'</p>'+action('Vissza az irodába →','nav','office','button primary')+'</section>';
    const draft=game.state.draft;
    const options=(field,items)=>'<select name="'+field+'" required>'+option('','Válassz…')+items.map(([id,name])=>option(id,name,draft[field]===id)).join('')+'</select>';
    return heading(file.id+' / ZÁRÓJELENTÉS','Vádemelés','A parancsnokságnak a tettes, az indíték és az eseménysor mellett a bizonyítékláncra is szüksége van.')+
      '<form id="accusation"><div class="grid two"><section class="panel"><h2>Megállapítások</h2><label>Ki a tettes?'+options('suspect',file.people.map(p=>[p.id,p.name]))+'</label>'+
      '<label>Mi volt az indítéka?'+options('motive',file.accusation.motives)+'</label><label>Hogyan történt?'+options('method',file.accusation.methods)+'</label></section>'+
      '<section class="panel"><h2>Csatolt bizonyítékok</h2><p>Válaszd ki azokat a nyomokat, amelyek a megállapításaidat közvetlenül alátámasztják.</p>'+
      (game.state.found.length?game.state.found.map(id=>'<label class="check"><input type="checkbox" name="proof" value="'+id+'"'+(draft.proof.includes(id)?' checked':'')+'>'+evidence(id)[0]+'</label>').join(''):empty('A rögzített bizonyítékok itt választhatók ki.'))+
      '</section></div><p class="feedback" id="report-feedback" role="status"></p><button class="button primary">Jelentés benyújtása →</button></form>';
  }

  const views={office,file:caseFile,scene:crimeScene,people,lab:laboratory,digital,board,accuse:accusation};
  const menuPages=[
    ['home','Főmenü','◈'], ['catalog','Ügyiratok','▤'], ['ongoing','Folyamatban','⌖'],
    ['archive','Archívum','▣'], ['profile','Nyomozói profil','♙'], ['settings','Beállítások','♫']
  ];
  const menuViews={home:()=>campaign.home(detective),catalog:()=>campaign.catalog('catalog'),ongoing:()=>campaign.catalog('ongoing'),
    archive:()=>campaign.catalog('archive'),profile:detective.profile,customize:detective.editor,settings:campaign.settings};
  function render() {
    const state=game.state;
    const route=!detective.data.completed?'customize':campaign.data.route;
    const inCase=route==='case'||route==='story';
    const page=route==='case'?(views[state.page]?state.page:'office'):route;
    detective.sync(file,state);
    const menu=inCase?[['home','Főmenü','◈'],...(state.briefed?pages:pages.slice(0,1))]:menuPages;
    const view=route==='story'?story.view(state.briefed):route==='case'?views[page]():(menuViews[page]||menuViews.home)();
    root.classList.toggle('no-motion',!campaign.data.motion);
    root.innerHTML='<header class="topbar">'+(detective.data.completed?'<button type="button" class="brand" data-action="nav" data-id="home" aria-label="Főmenü">':'<div class="brand">')+
      '<span class="brand-mark" aria-hidden="true">◈</span><span><strong>Rejtélyek nyomában<span class="brand-subtitle">, avagy a titkok nyitja</span></strong></span>'+(detective.data.completed?'</button>':'</div>')+'<div class="top-actions">'+
      '<span id="save-status" class="save">'+(game.saved&&detective.saved&&campaign.saved?'● Mentve':'Mentés nem elérhető')+'</span>'+
      (detective.data.completed?action(detective.portrait('avatar-mini')+'<span class="sr">Nyomozói profil</span>','nav','profile','profile-button'):'')+
      action('<span>'+playablePercent+'%</span><small>Készültség</small><span class="sr"> – részletek</span>','build-status','','build-status')+'</div></header>'+
      '<div class="layout '+(!detective.data.completed?'onboarding':'')+'">'+
      (detective.data.completed?'<aside class="sidebar"><div class="eyebrow nav-label">'+(inCase?'NYOMOZÓI IRODA':'BŰNÜGYI OSZTÁLY')+'</div><nav aria-label="Navigáció">'+
      menu.map(([id,name,icon])=>'<button type="button" class="nav-button '+(page===id?'current':'')+'" '+(page===id?'aria-current="page" ':'')+'data-action="nav" data-id="'+id+'"><i aria-hidden="true">'+icon+'</i><span>'+name+'</span></button>').join('')+
      '</nav>'+(inCase&&state.briefed&&!state.solved?'<div class="side-footer"><span>'+file.id+'</span>'+action('Ügy újrakezdése','reset','','text-button')+'</div>':'')+'</aside>':'')+
      '<main id="content" tabindex="-1">'+(inCase?'<div class="breadcrumb"><span>ÜGYEK</span><span aria-hidden="true">/</span><span>'+file.id+'</span><span class="crumb-right">'+state.found.length+' rögzített nyom</span></div>':'')+view+'</main></div>'+
      '<dialog id="dialog" aria-labelledby="modal-heading"></dialog>';
    syncNav();
  }
  function syncNav() {
    const nav=root.querySelector('nav');
    const active=nav?.querySelector('.current');
    if(active && nav.scrollWidth>nav.clientWidth)nav.scrollLeft=active.offsetLeft-nav.offsetLeft-10;
  }
  function routeRender(){
    campaign.save();
    render();window.scrollTo(0,0);
    root.querySelector('main').focus({preventScroll:true});
  }
  function chooseCase(id, resume=false){
    tick();story.stop();
    const next=CASES.find(item=>item.id===id);
    if(!next)return;
    const changed=file.id!==id;
    file=next;game=games.get(id);campaign.data.active=id;
    if(changed){person='';sceneIndex=0;cameraIndex=0;zoom=1;pendingLink=['',''];partial=0;}
    story.open(file);
    campaign.data.route=resume&&game.state.briefed?'case':'story';
    routeRender();
  }
  function navigate(id) {
    if(!detective.data.completed && id!=='customize')return;
    if(id==='story'){chooseCase(file.id);return;}
    tick();story.stop();
    if(menuViews[id])campaign.data.route=id;
    else if(views[id]&&game.state.briefed) {
      campaign.data.route='case';game.state.page=id;game.persist();
      detective.sync(file,game.state,0,investigating.has(id)&&!game.state.solved);
      if(id==='people')person='';
    } else return;
    routeRender();
  }
  function closeModal() {
    clearInterval(playing); playing=0; modal=null;
    const dialog=root.querySelector('dialog');
    if(dialog?.open)dialog.close();
    if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
    returnFocus=null;
  }
  function dialogContent(content) {
    const dialog=root.querySelector('dialog');
    dialog.innerHTML='<div class="dialog-body">'+action('×<span class="sr"> Bezárás</span>','close','','icon-button dismiss')+content+'</div>';
    if(!dialog.open){returnFocus=document.activeElement;dialog.showModal();}
    return dialog;
  }
  function showEvidence(id) {
    const [name,type,detail]=evidence(id);
    modal={kind:'evidence',id};
    dialogContent('<div class="eyebrow">'+esc(type)+'</div><h2 id="modal-heading">'+esc(name)+'</h2>'+(['button','step','ledger','cup'].includes(id)?img(id,name+' közelről','detail-photo'):'')+'<p>'+esc(detail)+'</p>'+
      (id==='print'?'<div class="print-pair"><div><i></i><small>Pohárnyom</small></div><div><i></i><small>Varga Lilla referenciamintája</small></div></div>':'')+
      (id==='dna'?'<div class="dna-pair"><span>Gombminta <b>12 / 15 · 09 / 11 · 14 / 16</b></span><span>Márk referenciája <b>12 / 15 · 09 / 11 · 14 / 16</b></span></div>':'')+
      (game.has(id)?badge('Rögzítve a bizonyítéktárban'):action('Rögzítés a bizonyítéktárban','collect',id,'button primary')));
  }
  function camera() {
    const frame=file.camera[cameraIndex];
    modal={kind:'camera'};
    dialogContent('<div class="eyebrow">DIGITÁLIS BIZONYÍTÉK</div><h2 id="modal-heading">Kamerafelvétel</h2><div class="cctv">'+img(frame.scene,'Illusztrált kameraállókép')+'<span>● REC &nbsp; '+frame.time+'</span></div>'+
      '<div class="camera-controls">'+action('−<span class="sr"> Előző időkód</span>','frame','-','icon-button')+
      action(playing?'Szünet':'Lejátszás','play','','button')+action('+<span class="sr"> Következő időkód</span>','frame','+','icon-button')+'<small>'+(cameraIndex+1)+' / '+file.camera.length+'</small></div>'+
      '<h3>'+frame.label+'</h3><p>'+frame.detail+'</p><small class="muted">Rekonstruált képkocka, hitelesített megfigyelési jegyzőkönyvvel.</small><div class="modal-action">'+
      (game.has('video')?badge('Rögzítve a bizonyítéktárban'):action('Kameranapló rögzítése','collect','video','button primary'))+'</div>');
  }

  function rememberDraft(form) {
    const data=new FormData(form);
    game.state.draft={suspect:data.get('suspect'),motive:data.get('motive'),method:data.get('method'),proof:data.getAll('proof')};
    game.persist();
  }
  function saveStatus() {
    const el=root.querySelector('#save-status');
    el.textContent=game.saved&&detective.saved&&campaign.saved?'● Mentve':'Mentés nem elérhető';
  }
  function refreshAt(selector,scroll=window.scrollY) {
    render(); window.scrollTo(0,scroll);
    if(selector)root.querySelector(selector)?.focus({preventScroll:true});
  }

  root.addEventListener('click',event=>{
    const button=event.target.closest('button[data-action]');
    if(!button)return;
    const {action:kind,id}=button.dataset;
    if(campaign.data.route!=='story')sound();
    switch(kind){
      case 'nav':navigate(id);break;
      case 'build-status':
        dialogContent('<div class="eyebrow">PROTOTÍPUS ÁLLAPOTA</div><h2 id="modal-heading">'+playablePercent+'% készültség</h2><p>'+
          verifiedCount+' / '+checkpoints.length+' fejlesztési terület elkészült és ellenőrzött.</p><ul class="checkpoint-list">'+
          checkpoints.map(([id,label])=>'<li><span class="'+(verified.has(id)?'passed':'pending')+'">'+
            (verified.has(id)?'Ellenőrizve':'Ellenőrzésre vár')+'</span><span>'+esc(label)+'</span></li>').join('')+'</ul>');
        break;
      case 'open-case':chooseCase(id);break;
      case 'continue-case':chooseCase(id,true);break;
      case 'filter':campaign.filter(id);refreshAt('[data-action="filter"][data-id="'+id+'"]');break;
      case 'story-control':
        storyFocus='[data-action="story-control"][data-id="'+id+'"]';
        story.control(id);campaign.save();saveStatus();break;
      case 'begin-case':
        if(story.finished||game.state.briefed){
          const returning=game.state.briefed;
          game.state.briefed=true;game.persist();
          detective.sync(file,game.state,0,true);
          navigate(returning?game.state.page:'office');
        }
        break;
      case 'scene':sceneIndex=Number(id);zoom=1;refreshAt('[data-action="scene"][data-id="'+id+'"]');break;
      case 'zoom':{
        const old=root.querySelector('.photo-viewport'), ratio=zoom;
        const x=old.scrollLeft, y=old.scrollTop, center=old.clientWidth/2;
        zoom=id==='0'?1:Math.max(1,Math.min(3,zoom+(id==='+'?.5:-.5)));
        refreshAt('[data-action="zoom"][data-id="'+id+'"]');
        const viewport=root.querySelector('.photo-viewport');
        viewport.scrollLeft=(x+center)*zoom/ratio-center;
        viewport.scrollTop=y*zoom/ratio;break;
      }
      case 'evidence':showEvidence(id);break;
      case 'collect':{
        game.collect(id);const cameraOpen=modal?.kind==='camera';
        closeModal();refreshAt('[data-id="'+id+'"]');
        if(cameraOpen)camera();else showEvidence(id);break;
      }
      case 'person':person=id;render();window.scrollTo(0,0);root.querySelector('main').focus();break;
      case 'test':{
        const test=file.lab.find(item=>item.id===id);
        if(test&&game.ready(test.needs)){game.collect(id);refreshAt('[data-id="'+id+'"]');showEvidence(id);}
        break;
      }
      case 'question':{
        const q=file.interviews[person]?.find(item=>item.id===id);
        if(q){game.interview(q);refreshAt('[data-id="'+id+'"]');}
        break;
      }
      case 'camera':cameraIndex=0;camera();break;
      case 'frame':{
        clearInterval(playing);playing=0;
        cameraIndex=(cameraIndex+(id==='+'?1:-1)+file.camera.length)%file.camera.length;camera();break;
      }
      case 'play':
        if(playing){clearInterval(playing);playing=0;}
        else {
          if(cameraIndex===file.camera.length-1)cameraIndex=0;
          playing=setInterval(()=>{
            cameraIndex++;
            if(cameraIndex>=file.camera.length-1){clearInterval(playing);playing=0;}
            camera();
          },2300);
        }
        camera();break;
      case 'close':closeModal();break;
      case 'unlink':game.state.links.splice(Number(id),1);game.persist();refreshAt();break;
      case 'reset':
        dialogContent('<h2 id="modal-heading">Újrakezded az ügyet?</h2><p>A mentett nyomok, vallomások, kapcsolatok és jegyzetek törlődnek.</p>'+action('Mentés törlése és új ügy indítása','confirm','','button primary'));break;
      case 'confirm':
        detective.sync(file,game.state);
        closeModal();game.reset();sound();person='';sceneIndex=0;cameraIndex=0;zoom=1;pendingLink=['',''];chooseCase(file.id);break;
    }
  });
  document.addEventListener('cancel',event=>{
    if(event.target.id==='dialog'){event.preventDefault();closeModal();}
  },true);
  root.addEventListener('input',event=>{
    if(event.target.form?.id==='character-form'&&event.target.name==='name'){detective.update('name',event.target.value);saveStatus();}
    if(event.target.id==='notes'){game.state.notes=event.target.value;game.persist();saveStatus();}
  });
  root.addEventListener('change',event=>{
    if(event.target.dataset.setting){
      campaign.data[event.target.dataset.setting]=event.target.checked;
      campaign.save();
      root.classList.toggle('no-motion',!campaign.data.motion);
      sound();saveStatus();
    }
    if(event.target.form?.id==='character-form'&&event.target.tagName==='SELECT'){
      detective.update(event.target.name,event.target.value);
      root.querySelector('#avatar-preview').innerHTML=detective.portrait();
      saveStatus();
    }
    if(event.target.form?.id==='accusation'){rememberDraft(event.target.form);saveStatus();}
    if(event.target.id==='from')pendingLink[0]=event.target.value;
    if(event.target.id==='to')pendingLink[1]=event.target.value;
  });
  root.addEventListener('submit',event=>{
    event.preventDefault();
    const form=event.target;
    if(form.id==='character-form'){
      const editing=detective.data.completed;
      detective.update('name',form.elements.name.value);
      if(!detective.finish()){
        root.querySelector('#character-feedback').textContent='Add meg a nyomozó nevét.';
        return;
      }
      navigate(editing?'profile':'home');
    }
    if(form.id==='link-form'){
      const [from,to]=pendingLink;
      const relation=new FormData(form).get('relation').trim();
      const feedback=root.querySelector('#link-feedback');
      if(!relation || from===to){feedback.textContent='Válassz két különböző elemet, és írd le a kapcsolatot.';return;}
      game.state.links.push({from,to,relation});game.persist();pendingLink=['',''];refreshAt('#from');
    }
    if(form.id==='accusation'){
      tick();rememberDraft(form);const feedback=game.evaluate();
      if(feedback)root.querySelector('#report-feedback').textContent=feedback;
      else navigate('accuse');
    }
  });
  function tick(){
    const now=Date.now();
    const delta=Math.min(2500,Math.max(0,now-lastTick));
    lastTick=now;
    if(document.hidden || !detective.data.completed || campaign.data.route!=='case' || !investigating.has(game.state.page) || game.state.solved || now-lastInput>60000)return;
    partial+=delta;
    const elapsed=Math.floor(partial/1000);
    if(elapsed){partial-=elapsed*1000;detective.sync(file,game.state,elapsed,true);}
  }
  for(const name of ['pointerdown','keydown','scroll','input']){
    window.addEventListener(name,()=>{lastInput=Date.now();},{passive:true,capture:true});
  }
  document.addEventListener('visibilitychange',()=>{lastTick=Date.now();if(document.hidden&&campaign.data.route==='story')story.control('pause');});
  window.addEventListener('pagehide',()=>{tick();story.stop();});
  setInterval(tick,1000);
  render();
})();
