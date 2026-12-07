'use strict';
// Matrix assets are queried on the server; references and saved deliveries share the same 20-slot page.
const mediaPaging={page:1,size:20,filters:'',key:'',data:null,error:'',timer:null,request:0};
function mediaPageFilters(){return JSON.stringify([matrixMediaAccount,matrixMediaFormat,smLibraryPurpose,mediaQuery.trim(),saasRevision]);}
function mediaLocalItems(){return smLibraryItems().filter(item=>{
 const asset=item.id.startsWith('asset-')?state.assets.find(a=>String(a.id)===item.id.slice(6)):null;
 return !(asset?.matrixAssetId&&!asset.deliveryPackage)&&(smLibraryPurpose==='all'||item.group===smLibraryPurpose)&&(item.title+' '+item.kind).toLowerCase().includes(mediaQuery.trim().toLowerCase());
});}
function mediaPageControls(total){
 const pages=Math.max(1,Math.ceil(total/20)),current=mediaPaging.page;
 return `<nav class="media-pagination" aria-label="Media library pagination"><span>${total} items · 20 per page · page ${current} / ${pages}</span><div class="actions"><button class="button small" data-action="media-page" data-page="${current-1}" ${current<=1?'disabled':''}>Previous</button><label>Page <select aria-label="Go to page" data-media-page-select>${Array.from({length:pages},(_,i)=>`<option value="${i+1}" ${current===i+1?'selected':''}>${i+1}</option>`).join('')}</select></label><button class="button small" data-action="media-page" data-page="${current+1}" ${current>=pages?'disabled':''}>Next</button></div></nav>`;
}
async function mediaFetchPage(key,request){
 try{
  const q=new URLSearchParams({page:String(mediaPaging.page),size:'20',account:matrixMediaAccount,type:matrixMediaFormat,q:mediaQuery.trim()});
  const data=['all','source'].includes(smLibraryPurpose)?await saasApi('/api/media?'+q):{records:[],total:0};
  if(request!==mediaPaging.request||key!==mediaPaging.key)return;
  if(!Array.isArray(data.records)||!Number.isSafeInteger(data.total)||data.total<0)throw Error('Media pagination data unavailable');
  mediaPaging.data=data;mediaPaging.error='';
  const pages=Math.max(1,Math.ceil((data.total+mediaLocalItems().length)/20));
  if(mediaPaging.page>pages){mediaPaging.page=pages;mediaPaging.key='';}
 }catch(e){if(request!==mediaPaging.request||key!==mediaPaging.key)return;mediaPaging.error=e.message;}
 if(location.hash.split('/')[0]==='#media'){
  const target=document.querySelector('#media-results');if(target)target.innerHTML=mediaResults();
 }
}
mediaResults=function(){
 const filters=mediaPageFilters();
 if(filters!==mediaPaging.filters){mediaPaging.filters=filters;mediaPaging.page=1;}
 const key=filters+':'+mediaPaging.page;
 if(mediaPaging.key!==key){
  mediaPaging.key=key;mediaPaging.data=null;mediaPaging.error='';clearTimeout(mediaPaging.timer);
  const request=++mediaPaging.request;
  mediaPaging.timer=setTimeout(()=>mediaFetchPage(key,request),180);
 }
 if(mediaPaging.error)return `<div class="panel empty" role="alert"><p>${esc(mediaPaging.error)}</p>${btn('Reload','media-page-retry','refresh','small')}</div>`;
 if(!mediaPaging.data)return '<div class="panel empty" role="status">Loading media, 20 per page…</div>';
 const data=mediaPaging.data,extras=mediaLocalItems(),total=data.total+extras.length,offset=(mediaPaging.page-1)*20;
 const list=data.records.map(a=>({title:a.name,kind:a.source==='uploaded'?'Uploaded source':'Matrix source',preview:smLibraryAssetPreview(a),html:btn('Use in draft','use-media','','small',`data-id="${esc(a.id)}"`)}));
 if(list.length<20)list.push(...extras.slice(Math.max(0,offset-data.total),Math.max(0,offset-data.total)+20-list.length));
 return mediaPageControls(total)+`<div class="media-grid">${list.map(x=>`<article class="media-card"><div class="media-preview">${x.preview}</div><div class="media-info"><small>${esc(x.kind)}</small><h3>${esc(x.title)}</h3>${x.html}</div></article>`).join('')}</div>`+(total?mediaPageControls(total):'<div class="panel empty"><h3>No matching items</h3><p>No media matches the current filters，Adjust the search or filters.。</p></div>');
};
actions['media-page']=e=>{
 const next=Number(e.dataset.page),total=(mediaPaging.data?.total||0)+mediaLocalItems().length;
 if(!Number.isInteger(next)||next<1||next>Math.max(1,Math.ceil(total/20)))return;
 mediaPaging.page=next;document.querySelector('#media-results').innerHTML=mediaResults();
 document.querySelector('#media-results').scrollIntoView({block:'start',behavior:'smooth'});
};
actions['media-page-retry']=()=>{mediaPaging.key='';document.querySelector('#media-results').innerHTML=mediaResults();};
document.addEventListener('change',e=>{if(e.target.matches('[data-media-page-select]'))actions['media-page']({dataset:{page:e.target.value}});});
const mediaUseOriginal=actions['use-media'];
actions['use-media']=e=>{
 const asset=mediaPaging.data?.records.find(a=>String(a.id)===e.dataset.id);
 if(asset&&!state.assets.some(a=>String(a.id)===String(asset.id)))state.assets.push(asset);
 return mediaUseOriginal(e);
};
if(location.hash.split('/')[0]==='#media')render();
