window.createInvestigation = function (file) {
  const key = 'detektiv-aktak:v1:' + file.id;
  const fresh = () => ({page:'office', briefed:false, found:[], heard:[], links:[], notes:'', solved:false, draft:{suspect:'',motive:'',method:'',proof:[]}});
  let state = fresh();
  let saved = true;
  try {
    const restored = JSON.parse(localStorage.getItem(key));
    if (restored) state = {...state, ...restored, briefed:restored.briefed ?? Boolean(restored.solved || restored.found?.length || restored.heard?.length)};
  } catch { saved = false; }

  const persist = () => {
    try { localStorage.setItem(key, JSON.stringify(state)); saved = true; }
    catch { saved = false; }
  };
  const has = id => state.found.includes(id);
  const ready = (needs = []) => needs.every(has);
  function collect(id) {
    if (!file.evidence[id] || has(id)) return;
    state.found.push(id);
    persist();
  }
  function interview(question) {
    if (!ready(question.needs)) return;
    if (!state.heard.includes(question.id)) state.heard.push(question.id);
    if (question.gives) collect(question.gives);
    persist();
  }
  function evaluate() {
    const answer = file.accusation;
    const draft = state.draft;
    if (!draft.suspect || !draft.motive || !draft.method) return 'Válassz személyt, indítékot és eseménysort.';
    if (draft.proof.length < 3) return 'A jelentéshez legalább három nyomot csatolj.';
    if (draft.suspect !== answer.suspect || draft.motive !== answer.motive || draft.method !== answer.method) {
      return 'A jelentés egyik állítása nem egyezik az időrenddel vagy a leletekkel. Ellenőrizd az alibiket, az indítékot és a helyszíni nyomokat.';
    }
    const selected = id => has(id) && draft.proof.includes(id);
    if (answer.proof.some(group => !group.every(selected))) {
      return 'A következtetést még nem támasztja alá a csatolt bizonyítéklánc. Az indítékhoz, a személy jelenlétéhez és az eseményekhez is csatolj igazoló leleteket.';
    }
    const relevant = new Set([...answer.proof.flat(), ...(answer.support || [])]);
    if (draft.proof.some(id => !relevant.has(id))) {
      return 'A jelentésben maradt olyan nyom, amely nem támasztja alá a megállapításaidat. Ellenőrizd, melyik bizonyíték kapcsolódik közvetlenül az eseményhez.';
    }
    state.solved = true;
    persist();
    return '';
  }
  return {get state(){return state;}, get saved(){return saved;}, persist, has, ready, collect, interview, evaluate,
    reset(){state = fresh(); persist();}
  };
};
