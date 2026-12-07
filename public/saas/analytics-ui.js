/* Original Analytics layout; received engagement is read from collected work snapshots. */
const na={days:7,scope:'current',data:null,loaded:false,loading:false,error:'',sequence:0,accountPage:1,collecting:false,collectionMessage:''};
function naNum(value){return typeof value==='number'&&Number.isFinite(value)?whole(value):'—';}
function naPercent(value){return typeof value==='number'&&Number.isFinite(value)?value.toFixed(1)+'%':'—';}
async function naLoad(force=false){if(na.loading||(!force&&na.loaded))return;const sequence=++na.sequence;na.loading=true;na.error='';
 try{const data=await saasApi('/api/content-analytics?'+new URLSearchParams({days:String(na.days),scope:na.scope}));if(sequence===na.sequence){na.data=data;na.loaded=true;}}
 catch(e){if(sequence===na.sequence){na.error=e.message;na.data=null;na.loaded=true;}}
 finally{if(sequence===na.sequence){na.loading=false;if(page==='analytics')render();}}
}
function naReload(){na.sequence++;na.loading=false;na.loaded=false;na.data=null;na.accountPage=1;naLoad(true);render();}
function naCampaign(){const c=state.campaigns.find(c=>c.status==='Active');if(!c)return '';return `<a href="#campaign/${encodeURIComponent(c.id)}" class="growth-overview-link"><span class="growth-link-icon">${icon('spark')}</span><span><strong>${esc(c.plan.name)} · Campaign</strong><small>${c.scopeSlots?.length||0} planned deliverables · ${esc(c.startDate)} – ${esc(c.endDate)}</small></span><span class="growth-link-cta">Open campaign ${icon('arrow')}</span></a>`;}
function naPaths(rows,max){const segments=[];let segment=[];rows.forEach((r,i)=>{if(typeof r.interactions!=='number'){if(segment.length)segments.push(segment);segment=[];return;}segment.push([52+i*930/Math.max(1,rows.length-1),195-r.interactions*160/max,r]);});if(segment.length)segments.push(segment);return segments;}
function naChart(){const rows=na.data?.daily,previous=na.data?.previousDaily;
 if(!rows?.length||![...rows,...(previous||[])].some(r=>r.works>0))return `<div class="na-content-empty">${icon('chart')}<strong>${na.loading?'Loading received engagement…':na.error?esc(na.error):'No collected works published in this period.'}</strong><p>Choose another date range to inspect the available work snapshots.</p></div>`;
 const max=Math.max(1,...[...rows,...(previous||[])].map(r=>r.interactions||0)),current=naPaths(rows,max),prior=naPaths(previous||[],max),line=points=>points.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' '),total=rows.reduce((n,r)=>n+(r.interactions||0),0);
 const tickIndices=[...new Set(Array.from({length:Math.min(7,rows.length)},(_,i)=>Math.round(i*(rows.length-1)/Math.max(1,Math.min(7,rows.length)-1))))];
 return `<div class="chart-summary na-content-chart-summary"><div class="chart-number">${naNum(total)}<small>Recorded interactions · works published in this period</small></div><div class="legend"><span><i></i>This publish period</span><span><i class="gray"></i>Previous publish period</span></div></div><div class="na-content-plot"><svg viewBox="0 0 1010 240" role="img" aria-label="Received interactions grouped by work publication date"><defs><linearGradient id="na-engagement-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#cce7d8" stop-opacity=".6"/><stop offset="100%" stop-color="#f5faf7" stop-opacity=".1"/></linearGradient></defs>${[0,1,2,3].map(i=>{const y=195-i*160/3;return `<path d="M52 ${y}H982" stroke="#e4ebe6" stroke-dasharray="3 4"/><text x="4" y="${y+4}">${naNum(Math.ceil(max*i/3))}</text>`;}).join('')}${current.map(points=>`<path d="${line(points)} L${points.at(-1)[0]} 195 L${points[0][0]} 195Z" fill="url(#na-engagement-fill)"/>`).join('')}${prior.map(points=>`<path d="${line(points)}" fill="none" stroke="#c1d6c9" stroke-width="2" stroke-dasharray="4 5"/>`).join('')}${current.map(points=>`<path d="${line(points)}" fill="none" stroke="#4c9475" stroke-width="2.4" stroke-linejoin="round"/>${points.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#4c9475"><title>${esc(p[2].date)} · ${naNum(p[2].interactions)} received interactions · ${p[2].works} collected works</title></circle>`).join('')}`).join('')}${tickIndices.map((i,j)=>`<text x="${52+i*930/Math.max(1,rows.length-1)}" y="229" text-anchor="${j===0?'start':j===tickIndices.length-1?'end':'middle'}">${esc(rows[i].date.slice(5))}</text>`).join('')}</svg></div>`;
}
function naAccountTable(){const accounts=na.data?.accounts||[],rows=accounts.slice((na.accountPage-1)*25,na.accountPage*25);
 if(!rows.length)return `<div class="empty"><p>${na.loading?'Loading account statistics…':na.error?'Account statistics are unavailable.':'No accounts in this scope.'}</p></div>`;
 return `<div class="table-wrap"><table class="channel-table na-content-table"><thead><tr><th>Account</th><th>Followers</th><th>Received interactions</th><th>Works</th><th>Published posts</th><th>Video views</th><th>Status</th><th>Details</th></tr></thead><tbody>${rows.map(a=>`<tr><td><div class="channel-name">${platform(a.platform)}<span><strong>${esc(a.platform)}</strong><small>@${esc(a.username)}</small></span></div></td><td>${naNum(a.followers)}</td><td><strong class="na-account-engagement" title="${esc('Likes: '+naNum(a.likes)+'\nComments: '+naNum(a.comments)+'\nShares: '+naNum(a.shares))}">${naNum(a.interactions)}</strong><small>${a.trackedWorks} collected works</small></td><td>${naNum(a.workCount)}</td><td>${naNum(a.publishedCount)}</td><td>${naNum(a.videoViews)}</td><td><span class="saas-badge">${esc({active:'Active',dormant:'Dormant',banned:'Banned'}[a.status]||a.status)}</span></td><td>${btn('','matrix-account-detail','arrow','icon-button',`data-id="${a.id}" aria-label="${esc('Details for @'+a.username)}"`)}</td></tr>`).join('')}</tbody></table></div><div class="table-footer"><span>${accounts.length} accounts · Page ${na.accountPage}</span><div class="actions">${na.accountPage>1?btn('Previous','na-page','left','small',`data-page="${na.accountPage-1}"`):''}${na.accountPage*25<accounts.length?btn('Next','na-page','arrow','small',`data-page="${na.accountPage+1}"`):''}</div></div>`;
}
analytics=function(){const s=na.data?.summary;
 return heading('Performance overview','Understand your audience and the content that connects.',`<select class="control" id="na-period" aria-label="Work publication period">${[7,30,90].map(n=>`<option value="${n}" ${na.days===n?'selected':''}>Last ${n} days</option>`).join('')}</select>${btn('Export report','na-export','upload')}`)+naCampaign()+
 `${na.error?`<div class="saas-meta warning">${esc(na.error)} ${btn('Retry','na-refresh','refresh','small')}</div>`:''}<section class="stats na-content-stats">${stat('Total impressions',naNum(s?.videoViews),'Sum of collected video playback counts','eye')}${stat('Total interactions',naNum(s?.interactions),'Received likes + comments + shares','users')}${stat('Avg. engagement',naPercent(s?.engagementRate),s?`${s.rateSamples} works with complete interaction and view counts`:'Received interactions ÷ work views','heart')}${stat('Top channel',esc(s?.topChannel||'—'),s?.topChannel?naNum(s.topChannelInteractions)+' received interactions':'By recorded received interactions','chart')}</section>
 <section class="panel na-content-reach"><div class="panel-header"><div><h2>Daily received engagement</h2><p>Collected work snapshots · grouped by publication date · Hong Kong time</p></div>${btn('Refresh','na-refresh','refresh','small')}</div>${naChart()}<p class="na-content-footnote">Likes + comments + shares received by works published on each date, as of their latest collection. This is cumulative engagement by publication cohort, not newly received engagement on that day.</p></section>
 <section class="panel na-content-accounts"><div class="panel-header"><div><h2>Performance by account</h2><p>Followers, received engagement and publishing records</p></div><span class="small muted">Lifetime recorded totals</span></div>${naAccountTable()}</section>
 <p class="na-content-footnote">${s?`${s.trackedWorks} collected works · ${s.incompleteWorks} with incomplete interaction metrics · ${s.undatedWorks} without a publication date (excluded from the chart). `:''}Missing metrics show —. Video views sum collected videos only; received engagement includes collected videos and posts. Works uses the Matrix account snapshot; Published posts counts Matrix publication records. Account totals are lifetime values; the date filter applies to the chart. ${na.data?'Read '+esc(na.data.asOf.replace('T',' '))+' HKT.':''}</p>`;
};
actions['na-refresh']=()=>{na.loaded=false;naLoad(true);render();};
actions['na-collect']=async()=>{
 if(na.collecting)return;
 const update=message=>{na.collectionMessage=message;if(page==='analytics')render();};
 na.collecting=true;
 update('Collecting the latest 10 works per recent publishing account…');
 try{
  const {tasks,failed}=await saasApi('/api/content-analytics/collection',{method:'POST',body:JSON.stringify({days:na.days})});
  if(!tasks.length){
   update(failed.length?failed.length+' accounts could not start Web collection. '+failed[0].message:'No eligible accounts have publishing tasks in this period.');
   return;
  }
  const pending=new Set(tasks),end=Date.now()+10*60*1000;
  let succeeded=0,partial=0,unsuccessful=failed.length;
  while(pending.size&&Date.now()<end){
   update('Collecting engagement data · '+(tasks.length-pending.size)+' of '+tasks.length+' tasks finished.');
   await new Promise(resolve=>setTimeout(resolve,5000));
   const ids=[...pending];
   for(let i=0;i<ids.length;i+=20){
    const results=await saasApi('/api/content-analytics/collection?'+new URLSearchParams({ids:ids.slice(i,i+20).join(',')}));
    for(const result of results){
     if(!['succeeded','partial','failed','cancelled'].includes(result.status))continue;
     pending.delete(result.id);
     if(result.status==='succeeded')succeeded++;
     else if(result.status==='partial')partial++;
     else unsuccessful++;
    }
   }
  }
  const summary=[succeeded+' completed',partial?partial+' partial':'',unsuccessful?unsuccessful+' unsuccessful':'',pending.size?pending.size+' still running in Matrix':''].filter(Boolean).join(' · ');
  update(summary);
  na.sequence++;na.loading=false;await naLoad(true);
 }catch(error){update(error.message);}
 finally{na.collecting=false;if(page==='analytics')render();}
};
actions['na-page']=e=>{na.accountPage=Number(e.dataset.page);render();};
document.addEventListener('change',e=>{if(e.target.id==='na-period'){na.days=Number(e.target.value);naReload();}});
actions['na-export']=()=>{if(!na.data){toast('Load the source data before exporting.');return;}const cell=value=>{let text=String(value??'');if(/^[=+@\-\t\r]/.test(text))text="'"+text;return '"'+text.replaceAll('"','""')+'"';};const rows=[['platform','account','followers','received_interactions','likes','comments','shares','works_snapshot','matrix_publications','video_views','last_collected_at'],...na.data.accounts.map(a=>[a.platform,a.username,a.followers,a.interactions,a.likes,a.comments,a.shares,a.workCount,a.publishedCount,a.videoViews,a.collectedAt])];const blob=new Blob(['\ufeff'+rows.map(row=>row.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='matrix-account-performance.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
const naOriginalRender=render;
render=function(){naOriginalRender();if(page==='analytics')queueMicrotask(()=>naLoad());};
if(page==='analytics')render();
