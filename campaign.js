window.createCampaign = function(files, games, esc, action, img, heading, empty){
  const key='detektiv-aktak:campaign:v1';
  const levels=['Könnyű','Közepes','Nehéz','Szakértő'];
  let data={route:'home',active:'GA-001',narration:true,score:true,motion:true,uiSound:false};
  let saved=true, filter='all';
  try{const past=JSON.parse(localStorage.getItem(key));if(past)data={...data,...past};}
  catch{saved=false;}
  function save(){
    try{localStorage.setItem(key,JSON.stringify(data));saved=true;}
    catch{saved=false;}
  }
  const status=file=>{
    const state=games.get(file.id).state;
    return state.solved?'Lezárva':state.briefed?'Folyamatban':'Megoldásra vár';
  };
  function tile(file,open='open-case'){
    const state=status(file);
    return action('<div class="dossier-clip"></div><div class="dossier-photo">'+img(file.cover,'')+
      '<span>'+esc(file.id)+'</span></div><div class="dossier-copy"><div class="dossier-meta"><span>'+esc(file.difficulty)+'</span><span>'+esc(state)+'</span></div>'+
      '<h2>'+esc(file.title)+'</h2><p>'+esc(file.summary)+'</p><strong class="dossier-open">'+(open==='continue-case'?'Folytatás':'Dosszié megnyitása')+' →</strong></div>',open,file.id,'dossier');
  }
  function home(detective){
    const active=files.filter(file=>status(file)==='Folyamatban');
    const recent=active.find(item=>item.id===data.active)||active[0];
    const hero=files.find(item=>item.id==='GA-001')||files[0];
    return '<section class="hero campaign-hero">'+img(hero.cover,'')+'<div class="hero-copy"><div class="eyebrow">BŰNÜGYI OSZTÁLY</div>'+
      '<h1>'+esc(MYSTERY_PROJECT.title)+'</h1><p class="english-title" lang="en">'+esc(MYSTERY_PROJECT.englishTitle)+'</p><p>Szolgálatban: '+esc(detective.data.name)+'</p><div class="hero-actions">'+
      action('Ügyiratok megnyitása →','nav','catalog','button primary')+
      (recent?action('Folytatás: '+esc(recent.id),'continue-case',recent.id,'button secondary'):'')+'</div></div></section>'+
      '<section class="section"><h2>Főmenü</h2><div class="tools">'+[
        ['profile','Nyomozói profil','Személyi akta, statisztikák és kitüntetések','♙'],
        ['customize','Karakter testreszabása','Megjelenés és szolgálati név','◈'],
        ['ongoing','Folyamatban lévő ügyek','Mentett nyomozások folytatása','⌖'],
        ['archive','Lezárt ügyek','Lezárt dossziék és rekonstrukciók','▤'],
        ['settings','Beállítások','Narráció, zene, hangok és animáció','♫']
      ].map(([id,label,desc,icon])=>action('<i aria-hidden="true">'+icon+'</i><span><strong>'+label+'</strong><small>'+desc+'</small></span><b>›</b>','nav',id,'tool-card')).join('')+'</div></section>';
  }
  function catalog(route){
    const archive=route==='archive', current=route==='ongoing';
    const title=archive?'Lezárt ügyek archívuma':current?'Folyamatban lévő ügyek':'Ügyiratválasztó';
    let list=files;
    if(archive)list=files.filter(file=>status(file)==='Lezárva');
    else if(current)list=files.filter(file=>status(file)==='Folyamatban');
    else if(filter!=='all')list=files.filter(file=>file.difficulty===filter);
    return heading('BŰNÜGYI OSZTÁLY',title,current?'Válassz egy mentett nyomozást.':archive?'A sikeresen lezárt dossziék.':'Válassz egy dossziét a megbízás megnyitásához.')+
      (!archive&&!current?'<div class="scene-menu" aria-label="Nehézségi szűrő">'+['all',...levels].map(id=>'<button type="button" class="button '+(filter===id?'active':'')+'" aria-pressed="'+(filter===id)+'" data-action="filter" data-id="'+id+'">'+(id==='all'?'Mindegyik':id)+'</button>').join('')+'</div>':'')+
      (list.length?'<div class="dossiers">'+list.map(file=>tile(file,current?'continue-case':'open-case')).join('')+'</div>':empty(archive?'Még nincs lezárt ügy.':'Még nincs folyamatban lévő ügy.'));
  }
  function settings(){
    return heading('BŰNÜGYI OSZTÁLY','Beállítások')+
      '<section class="panel preferences"><h2>Kép és hang</h2>'+[
      ['narration','Magyar narráció','A bevezetők hangos felolvasása.'],
      ['score','Háttérzene és jelenethangok','A bevezetők kísérőhangjai.'],
      ['uiSound','Irodai hangok','Visszafogott hangjelzés a játék vezérlésekor.'],
      ['motion','Képmozgás és átmenetek','Lassú kameramozgás és animációk.']
    ].map(([id,label,desc])=>'<label class="preference"><div><strong>'+label+'</strong><small>'+desc+'</small></div><input type="checkbox" data-setting="'+id+'" '+(data[id]?'checked':'')+'></label>').join('')+'</section>';
  }
  return {data,get saved(){return saved;},save,home,catalog,settings,status,filter(value){filter=value;}};
};

window.createCaseStory = function(esc,action,img,onChange,preferences){
  let file=null, index=0, finished=false, running=false, zoom=false;
  let timer=0, deadline=0, remaining=0, sequence=0;
  let audio=null, activeTrack="", score=null, cue=null, failed=false;
  const duration=()=>Math.max(8000,file.story[index][2].split(/\s+/).length*390);
  function silence(){
    sequence++;clearTimeout(timer);timer=0;
    audio?.pause();score?.pause();cue?.pause();
  }
  function stop(){
    silence();running=false;activeTrack="";score=null;cue=null;remaining=0;failed=false;
  }
  function open(record){
    stop();file=record;index=0;finished=false;zoom=false;
  }
  function background(){
    if(!preferences.score){score?.pause();return;}
    if(!score){score=new Audio('assets/story/score.wav');score.loop=true;score.volume=.25;}
    score.play().catch(()=>{});
    if(file.cues?.[index]){
      if(!cue){cue=new Audio('assets/story/'+file.cues[index]+'.wav');cue.volume=.28;}
      if(!cue.ended)cue.play().catch(()=>{});
    }
  }
  function advance(){
    if(index>=file.story.length-1){
      stop();finished=true;onChange();return;
    }
    move(index+1,running);
  }
  function countdown(){
    remaining=remaining||duration();deadline=Date.now()+remaining;
    timer=setTimeout(advance,remaining);
  }
  function play(){
    if(running)return;
    if(finished)open(file);
    running=true;background();
    if(preferences.narration&&!failed){
      const path='assets/story/'+file.id+'-'+(index+1)+'.mp3';
      audio ||= new Audio();
      if(activeTrack!==path){audio.src=path;activeTrack=path;}
      const ticket=++sequence;
      audio.onended=()=>{if(sequence===ticket&&running)advance();};
      audio.play().catch(()=>{
        if(sequence!==ticket || !running)return;
        failed=true;countdown();onChange();
      });
    } else countdown();
    onChange();
  }
  function pause(){
    if(!running)return;
    if(timer)remaining=Math.max(1,deadline-Date.now());
    running=false;silence();onChange();
  }
  function move(next,autoplay=false){
    stop();index=Math.max(0,Math.min(file.story.length-1,next));
    finished=false;zoom=false;
    if(autoplay)play();else onChange();
  }
  function control(kind){
    if(kind==='pause')pause();
    if(kind==='play'){if(running)pause();else play();}
    if(kind==='prev')move(index-1,running);
    if(kind==='next')advance();
    if(kind==='restart'){open(file);play();}
    if(kind==='zoom'){zoom=!zoom;onChange();}
    if(kind==='mute'){
      const wasRunning=running;
      stop();preferences.narration=!preferences.narration;
      if(wasRunning)play();else onChange();
    }
  }
  function view(briefed){
    const [image,title,line]=file.story[index];
    const isLast=index===file.story.length-1;
    const elapsed=(activeTrack&&audio.currentTime)||Math.max(0,(duration()-(remaining||duration()))/1000);
    return '<section class="story-stage panel"><div class="story-bar"><div><div class="eyebrow">MEGBÍZÁS · '+file.id+'</div><h1>'+esc(file.title)+'</h1></div><span class="story-counter">'+(index+1)+' / '+file.story.length+'</span></div>'+
      '<div class="story-image '+(zoom?'story-zoomed':'')+' '+(running?'story-running':'')+'" style="--film-offset:'+(-elapsed)+'s">'+img(image,title)+
      '<div class="story-caption"><span>'+esc(file.contact)+'</span><h2>'+esc(title)+'</h2></div>'+action(zoom?'−<span class="sr"> Kép kicsinyítése</span>':'+<span class="sr"> Kép nagyítása</span>','story-control','zoom','icon-button story-zoom')+'</div>'+
      '<div class="story-text" aria-live="polite"><p>'+esc(line)+'</p>'+(failed?'<p class="feedback">A narráció nem indult el. A jelenetek felirattal folytatódnak.</p>':'')+'</div>'+
      '<div class="story-controls">'+(index>0?action('← Előző','story-control','prev'):'')+
      action(running?'Szünet':finished?'Lejátszás újra':index||remaining||activeTrack?'Folytatás':'Lejátszás','story-control','play','button primary')+
      (!finished?action(isLast?'Bevezető befejezése':'Következő →','story-control','next'):'')+
      action('Újra az elejétől','story-control','restart')+
      action(preferences.narration?'Narráció kikapcsolása':'Narráció bekapcsolása','story-control','mute')+'</div>'+
      '<div class="story-start">'+(finished||briefed?action(briefed?'Vissza a nyomozáshoz →':'Nyomozás megkezdése →','begin-case','','button primary'):'<small class="muted">A nyomozás a bevezető végén indul.</small>')+'</div></section>';
  }
  return {open,stop,control,view,get finished(){return finished;}};
};
