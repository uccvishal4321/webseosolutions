const f=document.getElementById('lead');
if(f){f.onsubmit=e=>{e.preventDefault();const m=[...new FormData(f)].map(([k,v])=>k+': '+v).join('\n');window.open('https://wa.me/919015042005?text='+encodeURIComponent(m),'_blank')}}
const s=location.pathname.split('/').pop().replace('.html',''),o=document.getElementById('service');if(o&&[...o.options].some(x=>x.value===s))o.value=s;