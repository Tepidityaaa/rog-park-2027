(() => {
  'use strict';
  const key = 'rog2027.visitor.v1', prefix='rog2027.pending.v1.';
  const id = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), x => x.toString(16).padStart(2,'0')).join('');
  let storage,v;
  for (const name of ['localStorage','sessionStorage']) {
    try {
      const s=window[name];
      v=s.getItem(key);
      if(!/^[0-9a-f]{32}$/.test(v)){v=id();s.setItem(key,v)}
      storage=s;
      break;
    }catch{}
  }
  v=v||id();
  const qa=new URLSearchParams(location.search).get('check')==='1'||!!navigator.webdriver;
  const pending=new Map();
  const endpoint='';
  let viewed=false,sending=false;
  try{
    const rows=Object.keys(storage).filter(k=>k.startsWith(prefix)).map(k=>[k,JSON.parse(storage.getItem(k))]).sort((a,b)=>b[1].time-a[1].time);
    rows.forEach(([k,r],n)=>{
      if(n>=120||r.time<Date.now()-7*86400000)storage.removeItem(k);
      else if(r.v===v&&r.qa===qa)pending.set(k,r)
    });
  }catch{}
  async function flush(){
    if(!endpoint||sending||!navigator.onLine)return;
    sending=true;
    try{
      for(const [k,r] of pending) {
        const res=await fetch(endpoint,{method:'POST',keepalive:true,credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},body:JSON.stringify(r)});
        if(res.status!==204)break;
        pending.delete(k);
        try{storage.removeItem(k)}catch{}
      }
    }catch{}finally{sending=false}
  }
  function record(ride){
    const r={eid:id(),v,ride,qa,time:Date.now()};
    const k=prefix+r.eid;
    pending.set(k,r);
    try{storage.setItem(k,JSON.stringify(r))}catch{}
    void flush();
  }
  function open(){
    if(viewed||document.visibilityState==='hidden'||document.prerendering)return;
    viewed=true;
    record(-2);
  }
  window.parkStart=ride=>{
    if(Number.isInteger(ride)&&ride>=-1&&ride<=10){
      open();record(ride)
    }
  };
  addEventListener('online',flush);
  document.addEventListener('visibilitychange',open);
  document.addEventListener('prerenderingchange',open);
  open();
})();
