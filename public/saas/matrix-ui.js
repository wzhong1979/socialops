'use strict';
// Original UI, original Matrix identities and records.
// Team switching moved to the React shell (src/components/TeamSwitcher.tsx).
actions['saas-member']=()=>window.open(saasBoot.matrix.api.replace(/\/$/,'')+'/matrix/#/settings/users','_blank','noopener');
actions['saas-integrations']=async()=>{try{const s=await saasApi('/api/integrations');showModal('Matrix environment','Original login, accounts, database and media storage.',`<div class="saas-notes"><strong>${esc(s.matrix.teamName||'Matrix team '+s.matrix.teamId)}</strong><p>Profile: ${esc(s.database.profile)} · Shared Matrix session</p><p>Accounts are read directly from Matrix, with original account IDs.</p></div><div class="saas-notes"><strong>Campaign database</strong><p>${s.database.schemaPending?'Migration pending: run matrix_saas_workspace.sql in the current Matrix database.':'Campaigns, template versions and approvals persist in the Matrix MySQL database.'}</p></div><div class="saas-notes"><strong>Media & execution</strong><p>Uploads go to the original Matrix library / COS. Scheduling requires a separate dispatch integration; it is not proof of platform publication.</p></div>`,'',720);}catch(e){toast(e.message);}};
const matrixOriginalAccountModal=saasAccountModal;
saasAccountModal=function(id){
 const account=state.accounts.find(a=>String(a.id)===String(id));
 if(!account)return;
 matrixOriginalAccountModal(account.id);
 const accountData=`data-id="${esc(account.id)}"`;
 const remove=['admin','operator'].includes(saasUser.role)
  ?btn('Delete account','matrix-account-delete','trash','small danger',accountData):'';
 if(remove)document.querySelector('#modal .modal-body')?.insertAdjacentHTML('beforeend',`<div class="actions" style="margin-top:16px">${remove}</div>`);
};
actions.account=e=>saasAccountModal(e.dataset.id);actions.reconnect=actions.account;
actions['matrix-account-delete']=async button=>{
 const account=state.accounts.find(a=>String(a.id)===button.dataset.id);
 if(!account||button.disabled||!window.confirm(`Delete ${account.platform} account @${account.handle} from Matrix? Pending and queued tasks will be canceled. The device login record will be cleared if no other active account uses this device for the same platform.`))return;
 button.disabled=true;
 try{
  await saasFlush();
  saasAdopt(await saasApi('/api/accounts/'+encodeURIComponent(account.id),{method:'DELETE'}));
  selected.delete(account.id);
  if(button.isConnected)closeModal();
  render();
  toast('Account deleted from Matrix.');
 }catch(error){
  button.disabled=false;
  toast(error.message);
 }
};
actions['matrix-account-detail']=async e=>{try{const a=await saasApi('/api/matrix/accounts/'+e.dataset.id),v=a.environment||{},p=a.persona||{};showModal('Matrix account details',a.platform+' · @'+a.username,`<div class="detail-grid"><div><h3>Original account</h3><p>Account status: ${esc(a.accountStatus)}</p><p>Followers: ${a.followerCount??'Unavailable'} · Works: ${a.videoCount??'Unavailable'}</p><p>${esc(a.remark||'')}</p><h3>Persona</h3><p>${esc(p.bio||p.description||p.personaDescription||p.nickname||'No persona description')}</p></div><div><h3>Device API status</h3><p>${esc(v.deviceName||a.deviceId||'No device assigned')}</p><p>Connection: ${esc(v.connectionStatus||'Unknown')}</p><p>Last online: ${esc(v.lastOnlineAt||'Unknown')}</p></div></div><p class="saas-meta">Device connectivity is provided by Matrix / RC. App identity still requires a separate verification.</p>`,'',760);}catch(err){toast(err.message);}};
actions['matrix-account-history']=async e=>{try{const id=e.dataset.id,[tasks,results]=await Promise.all([saasApi('/api/matrix/accounts/'+id+'/tasks'),saasApi('/api/matrix/accounts/'+id+'/publish-results')]);const list=Array.isArray(results)?results:results.records||[];showModal('Matrix executions & publish records','Actual task records for this account.',`<h3>Execution tasks</h3>${tasks.map(t=>`<div class="saas-notes"><strong>${esc(t.title||t.scriptName||t.instanceNo||'Task '+t.id)}</strong><p>${esc(t.status)} · ${esc(t.runAt||t.createdAt||'')}</p>${btn('Execution details','matrix-task-details','clock','small',`data-id="${t.id}"`)}</div>`).join('')||'<p>No Matrix execution tasks.</p>'}<h3>Publish records</h3>${list.map(r=>`<div class="saas-notes"><strong>${esc(r.caption||r.description||r.title||'Published content')}</strong><p>${esc(r.publishedAt||r.publishTime||r.createdAt||'')} · ${esc(r.status||'Recorded by Matrix')}</p></div>`).join('')||'<p>No recorded publish results.</p>'}`,'',820);}catch(err){toast(err.message);}};
actions['matrix-task-details']=async e=>{try{const [t,attempts]=await Promise.all([saasApi('/api/matrix/tasks/'+e.dataset.id),saasApi('/api/matrix/tasks/'+e.dataset.id+'/executions')]);showModal('Matrix task execution',t.title||t.instanceNo||'Task '+t.id,`<p>Task status: ${esc(t.status)}</p>${attempts.map(a=>`<div class="saas-notes"><strong>${esc(a.status)}</strong><p>${esc(a.startedAt||a.createdAt||'')} → ${esc(a.completedAt||a.finishedAt||'')}</p><p>${esc(a.errorMessage||a.error||'')}</p></div>`).join('')||'<p>No attempts recorded.</p>'}`,'',700);}catch(err){toast(err.message);}};
const matrixOriginalTasks=tasks;
tasks=function(){return matrixOriginalTasks()+`<section class="panel" style="margin-top:20px"><h2>Existing Matrix task history</h2><p>Inspect actual execution attempts and publication records by account.</p>${state.accounts.map(a=>btn(a.platform+' · @'+a.handle,'matrix-account-history','clock','small',`data-id="${a.id}"`)).join(' ')||'<p>No accounts in the current Matrix team.</p>'}</section>`;};
const matrixOriginalMedia=media;
let matrixMediaAccount='all',matrixMediaFormat='All';
function matrixMediaAccounts(asset){
 const project=state.studio.projects.find(p=>p.id===(asset.studioProjectId||asset.deliveryPackage?.projectId));
 return [...new Set([asset.accountId,...(asset.deliveryPackage?.accounts||[]),...(project?.accounts||[])].filter(id=>id!==null&&id!==undefined&&String(id)!==''&&String(id)!=='0').map(String))];
}
function matrixMediaKind(item){const type=String(item.mediaType||item.type||'').toLowerCase();return type==='image'?'Image':type==='video'||item.templateKey||item.productType?'Video':'';}
const matrixOriginalLibraryItems=smLibraryItems;
smLibraryItems=function(){const resources=creativeResources();return matrixOriginalLibraryItems().filter(item=>{
 const asset=item.id.startsWith('asset-')?state.assets.find(a=>String(a.id)===item.id.slice(6)):null;
 const resource=asset?null:resources.find(r=>r.id===item.id),accountIds=asset?matrixMediaAccounts(asset):[],kind=matrixMediaKind(asset||resource||{});
 const matchesAccount=matrixMediaAccount==='all'||(matrixMediaAccount==='shared'?accountIds.length===0:accountIds.includes(matrixMediaAccount));
 return matchesAccount&&(matrixMediaFormat==='All'||kind===matrixMediaFormat);
});};
media=function(){const toolbar=`<div class="matrix-media-filters">$1<label class="matrix-media-filter"><span>Account</span><select class="control" id="matrix-media-account" aria-label="Filter media by account"><option value="all">All accounts</option><option value="shared" ${matrixMediaAccount==='shared'?'selected':''}>Team-wide / unassigned</option>${state.accounts.map(a=>`<option value="${a.id}" ${matrixMediaAccount===String(a.id)?'selected':''}>${esc(a.platform+' · @'+a.handle)}</option>`).join('')}</select></label><label class="matrix-media-filter"><span>Media type</span><select class="control" id="matrix-media-format" aria-label="Filter images or videos">${[['All','Images & videos'],['Image','Images'],['Video','Videos']].map(([value,label])=>`<option value="${value}" ${matrixMediaFormat===value?'selected':''}>${label}</option>`).join('')}</select></label>${btn('Clear filters','matrix-media-clear','refresh','small')}</div>`;
 return matrixOriginalMedia().replace(/(<label class="field-search">[\s\S]*?<\/label>)/,search=>toolbar.replace('$1',()=>search))
  .replace('The included cards represent sample assets. Import your own image or video to preview it locally; imported files stay in this browser session.','Original Matrix assets and approved delivery references. Uploaded files are saved to the existing Matrix media library / COS.')
  .replace('Files imported here are local to this browser session.','Imported files are saved to the existing Matrix media library / COS.');
};
document.addEventListener('change',e=>{if(!['matrix-media-account','matrix-media-format'].includes(e.target.id))return;const id=e.target.id;if(id==='matrix-media-account')matrixMediaAccount=e.target.value;else matrixMediaFormat=e.target.value;render();document.querySelector('#'+id)?.focus();});
actions['matrix-media-clear']=()=>{matrixMediaAccount='all';matrixMediaFormat='All';mediaQuery='';smLibraryPurpose='all';render();};

// Existing Matrix users can be assigned as creators/reviewers without new credentials.
studioPeople.Creator=saasBoot.members.find(m=>m.id!==saasUser.id)?.name||saasUser.name;
studioPeople.Client=saasBoot.members.find(m=>m.id!==saasUser.id)?.name||saasUser.name;
addAccount=function(){showModal('Add an account to Matrix','Saved through the existing Matrix account service.',`<form id="saas-account-create"><div class="field"><label>Platform<select name="platform">${platforms.map(p=>`<option>${p}</option>`).join('')}</select></label></div><div class="field"><label>Matrix account username<input name="handle" required maxlength="64"></label></div><div class="field"><label>Existing device ID<input name="deviceId" maxlength="64"></label></div><p class="saas-meta">This creates the account and persona in Matrix for the current team. It does not register or log in to a social platform.</p><p class="form-error" id="saas-form-error"></p><button class="button primary">Save in Matrix</button></form>`,'',600);};
actions['add-account']=addAccount;

// Covers load only near the viewport, with at most three concurrent requests.
// Original video bytes are requested only for playback or a failed image cover.
const libraryCoverQueue=[],libraryCoverJobs=new Map(),libraryObservedCards=new Set();
let libraryCoverActive=0;
function libraryFrameTime(duration){return Number.isFinite(duration)&&duration>0?Math.min(8,duration*.2):1.5;}
function libraryLoadCover(card){
 return new Promise(resolve=>{
  const video=card.querySelector('video'),image=card.querySelector('.library-cover');
  let finished=false,timer,attempt=0;
  const cleanups=[];
  const on=(el,event,fn)=>{el.addEventListener(event,fn);cleanups.push(()=>el.removeEventListener(event,fn));};
  const finish=()=>{if(finished)return;finished=true;clearTimeout(timer);cleanups.forEach(fn=>fn());libraryCoverJobs.delete(card);resolve();};
  libraryCoverJobs.set(card,finish);
  const ready=()=>{video.preload='none';card.dataset.coverState='ready';finish();};
  const failed=()=>{card.dataset.coverState='unavailable';card.querySelector('.library-cover-status').textContent='Cover unavailable; press play';finish();};
  const armTimeout=fn=>{clearTimeout(timer);timer=setTimeout(fn,15000);};
  const frame=()=>{
   if(finished||card.dataset.coverState==='playing')return;
   // Where CORS allows pixel reads, skip nearly black/blank intro frames.
   let blank=false;
   try{
    const canvas=document.createElement('canvas');canvas.width=32;canvas.height=18;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(video,0,0,32,18);
    const pixels=ctx.getImageData(0,0,32,18).data;let lit=0;
    for(let i=0;i<pixels.length;i+=4)if(pixels[i]+pixels[i+1]+pixels[i+2]>60)lit++;
    blank=lit<32*18*.08;
   }catch{/* Cross-origin video may still display its selected frame. */}
   if(blank&&attempt<2&&Number.isFinite(video.duration)){
    attempt++;video.currentTime=Math.min(video.duration*.85,video.duration*(attempt===1?.5:.75));return;
   }
   ready();
  };
  const fallback=()=>{
   if(finished)return;
   if(image){image.onload=null;image.onerror=null;image.hidden=true;}
   on(video,'loadedmetadata',()=>{if(!finished)video.currentTime=libraryFrameTime(video.duration);});
   on(video,'seeked',frame);
   on(video,'error',failed);
   armTimeout(failed);video.preload='auto';video.load();
  };
  card.dataset.coverState='loading';
  if(image){
   image.onload=()=>{if(finished)return;image.hidden=false;video.poster=image.src;ready();};
   image.onerror=fallback;
   cleanups.push(()=>{image.onload=null;image.onerror=null;});
   armTimeout(fallback);image.src=image.dataset.coverSrc;
  }else fallback();
 });
}
function libraryDrainCovers(){
 while(libraryCoverActive<3&&libraryCoverQueue.length){
  const card=libraryCoverQueue.shift();if(!card.isConnected||card.dataset.coverState!=='pending')continue;
  libraryCoverActive++;
  libraryLoadCover(card).finally(()=>{libraryCoverActive--;libraryDrainCovers();});
 }
}
const libraryCoverObserver=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting){libraryCoverObserver.unobserve(entry.target);libraryObservedCards.delete(entry.target);libraryCoverQueue.push(entry.target);}
 libraryDrainCovers();
},{rootMargin:'200px'}):null;
function libraryObserveCovers(){
 for(const card of libraryObservedCards)if(!card.isConnected){libraryCoverObserver?.unobserve(card);libraryObservedCards.delete(card);}
 for(const [card,cancel] of libraryCoverJobs)if(!card.isConnected){cancel();const video=card.querySelector('video');video.removeAttribute('src');video.load();}
 document.querySelectorAll('.library-video[data-cover-state="pending"]').forEach(card=>{
  if(card.dataset.coverObserved)return;card.dataset.coverObserved='true';card.querySelector('video').controls=false;
  if(libraryCoverObserver){libraryObservedCards.add(card);libraryCoverObserver.observe(card);}else libraryCoverQueue.push(card);
 });
 libraryDrainCovers();
}
actions['library-video-play']=e=>{
 const card=e.closest('.library-video'),video=card.querySelector('video');
 libraryCoverJobs.get(card)?.();libraryCoverObserver?.unobserve(card);
 card.dataset.coverState='playing';card.querySelector('.library-cover')?.setAttribute('hidden','');
 card.querySelector('.library-video-error').hidden=true;video.controls=true;
 // Cover selection must never change where user-initiated playback starts.
 if(video.readyState>=1)video.currentTime=0;
 video.play().catch(()=>{card.querySelector('.library-video-error').hidden=false;});
};
actions['library-video-retry']=e=>{
 const card=e.closest('.library-video');card.querySelector('video').load();actions['library-video-play'](e);
};
if(typeof MutationObserver==='function'){
 // The picker renders the same library previews inside the campaign modal, so observe it too.
 new MutationObserver(libraryObserveCovers).observe(document.querySelector('#main'),{childList:true,subtree:true});
 new MutationObserver(libraryObserveCovers).observe(document.querySelector('#modal'),{childList:true,subtree:true});
 libraryObserveCovers();
}
