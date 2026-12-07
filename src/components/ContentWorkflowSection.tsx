import { useEffect, useRef, useState } from 'react';
import { CalendarDays, ChartNoAxesCombined, Clapperboard, Expand, MessagesSquare, Play, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const media = '/assets/workflow/';
const workspace = 'https://growinplay.xyz/saas/';
const steps = [
  {
    icon: Clapperboard, label: ['选模板', 'Choose a template'],
    title: ['从 300 多个视频模板里选一个起点', 'Start with one of 300+ video templates'],
    body: ['按美妆、餐饮、开箱或 UGC 筛选，先看样片，再换成自己的商品图。以瓶装茶特写为例：保留水纹、叶片和镜头节奏，把画面里的茶瓶换成你的产品。',
      'Filter by beauty, food, unboxing or UGC. Preview a clip, then supply your product image. The bottled tea template keeps the ripples, foliage and camera rhythm while replacing the bottle.'],
    image: 'templates.webp', alt: ['视频模板库中的商品样片和分类筛选', 'Product previews and category filters in the template library'],
    link: '#chat/video-templates', action: ['浏览模板库', 'Browse video templates'],
  },
  {
    icon: MessagesSquare, label: ['对话制作', 'Create in chat'],
    title: ['在同一段对话里，从参考素材做到成片', 'Take a reference all the way to video in one chat'],
    body: ['把图片或参考视频放进项目对话，告诉 Agent 要保留哪些镜头、替换什么人物或场景。图中先完成角色图，再生成 13 秒视频；两次任务的状态、结果和素材库入口都留在这段对话里。',
      'Attach an image or reference clip and tell the agent which shots to keep and what to change. In this chat, a character image was followed by a 13-second video. Both task results link back to the media library.'],
    image: 'agent.webp', alt: ['项目对话内已完成的角色图和 13 秒视频任务', 'Completed character image and 13-second video in a project chat'],
    link: '#chat', action: ['打开 Agent 对话', 'Open Campaigns agent'],
  },
  {
    icon: CalendarDays, label: ['排期发布', 'Schedule a post'],
    title: ['在发布日历里核对每一条排期', 'Check each post in the publishing calendar'],
    body: ['点开一条排期，核对发布账号、当地时间与时区、文案和素材。图中的 TikTok 任务排在 7 月 7 日 14:00（UTC+8），状态为「已完成」；打开执行记录即可查看任务详情。',
      'Open a scheduled post to check its account, time zone, caption and assets. The TikTok task shown here was scheduled for July 7 at 14:00 (UTC+8) and is marked Completed. Its execution record is linked at the bottom.'],
    image: 'publishing-detail.png', alt: ['发布日历中的 TikTok 排期详情，列出账号、时间、状态、文案和配图', 'TikTok schedule details showing the account, time, status, caption and image'],
    link: '#publishing', action: ['打开发布日历', 'Open publishing calendar'],
  },
  {
    icon: ChartNoAxesCombined, label: ['数据复盘', 'Review results'],
    title: ['从运营总览复盘一周的执行情况', 'Review the week in your workspace overview'],
    body: ['在每日活动监测中按时间和渠道筛选。图中 12 月 1–7 日共创建 9 份素材、成功执行 5 次；总览显示 16/16 个账号活跃、4 个活动进行中。结合每日执行趋势和待发布队列，安排下一轮工作。',
      'Filter the daily activity monitor by date and channel. In the December 1–7 snapshot, the team created 9 assets and recorded 5 successful executions. The overview shows 16 of 16 accounts active and 4 active campaigns. Use the daily trend and publishing queue to plan the next week.'],
    image: 'activity-overview.png', alt: ['运营总览中的账号、活动、发布队列和近七天成功执行趋势', 'Workspace overview with active accounts, campaigns, publishing queue and daily successful executions'],
    link: '#overview', action: ['打开运营总览', 'Open workspace overview'],
  },
];

const clips = [
  { id: 'fashion', category: 'people', title: ['人物故事', 'Character story'], detail: ['用穿搭、动作和街景交代角色。', 'Introduce a character through wardrobe, movement and setting.'] },
  { id: 'interior', category: 'spaces', title: ['室内漫游', 'Interior walkthrough'], detail: ['让镜头带观众看清房间的采光与陈设。', 'Guide the eye through the light and furnishings of a room.'] },
  { id: 'portrait', category: 'people', title: ['一致的人设', 'A consistent persona'], detail: ['围绕同一人物，用道具和构图变化画面。', 'Keep the character recognizable as props and framing change.'] },
  { id: 'garden', category: 'spaces', title: ['花园场景', 'Garden in motion'], detail: ['沿花径推进，让静态景观有游览的节奏。', 'Follow a garden path and turn a landscape into a visit.'] },
  { id: 'creative', category: 'creative', title: ['一份素材，多种表达', 'One asset, many edits'], detail: ['用文字、镜头和剪辑节奏重组素材。', 'Rework footage through type, framing and the pace of the edit.'] },
];
const filters = [
  { id: 'all', label: ['全部', 'All'] }, { id: 'people', label: ['人物', 'People'] },
  { id: 'spaces', label: ['空间', 'Spaces'] }, { id: 'creative', label: ['创意', 'Creative'] },
];

type Preview = { kind: 'video' | 'image'; file: string; title: string };

export function ContentWorkflowSection() {
  const { lang, t } = useLanguage();
  const i = lang === 'zh' ? 0 : 1;
  const [stage, setStage] = useState(0);
  const [filter, setFilter] = useState('all');
  const [preview, setPreview] = useState<Preview | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const step = steps[stage];
  useEffect(() => {
    if (preview && !dialog.current?.open) dialog.current?.showModal();
  }, [preview]);

  useEffect(() => {
    if (!preview) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && dialog.current?.open) {
        e.preventDefault();
        dialog.current.close();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [preview]);

  return (
    <section id="workflow" className="scroll-mt-16 border-b border-white/10 bg-[#0c0a14] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.16em] text-violet-300">{t('内容工作流', 'CONTENT WORKFLOW')}</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{t('从选模板、做视频，到发布和复盘', 'From the first template to the next video brief')}</h2>
        </header>
        <div role="group" aria-label={t('查看工作环节', 'Explore the workflow')} className="mt-8 grid grid-cols-2 gap-2 md:grid-cols-4">
          {steps.map(({ icon: Icon, label }, n) => (
            <button key={label[1]} type="button" aria-pressed={stage === n} onClick={() => setStage(n)}
              className={`flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border px-2 py-2 text-sm font-semibold ${stage === n ? 'border-violet-400/60 bg-violet-400/15 text-violet-100' : 'border-white/10 bg-white/[0.02] text-white/70 hover:border-violet-300/40'}`}>
              <Icon className="size-4 shrink-0" aria-hidden="true" />{label[i]}
            </button>
          ))}
        </div>
        <div className="mt-3 grid overflow-hidden rounded-2xl border border-violet-300/20 bg-[#181321] lg:grid-cols-[2fr_3fr]">
          <div className="flex flex-col items-start justify-center p-6 sm:p-9">
            <h3 className="text-2xl font-semibold tracking-tight">{step.title[i]}</h3>
            <p className="mt-4 text-base leading-relaxed text-violet-100/75">{step.body[i]}</p>
            <a className="mt-6 rounded-lg bg-violet-300 px-4 py-2.5 text-sm font-semibold text-violet-950 hover:bg-violet-200" href={workspace + step.link} target="_blank" rel="noopener noreferrer">{step.action[i]}</a>
          </div>
          <button type="button" aria-label={t('放大界面截图', 'Enlarge screenshot')} onClick={() => setPreview({kind:'image',file:step.image,title:step.alt[i]})}
            className="relative m-3 mt-0 cursor-zoom-in overflow-hidden rounded-xl border border-white/10 bg-[#f4f7f6] lg:mt-3">
            <img key={step.image} loading="lazy" src={media+step.image} alt={step.alt[i]} className={`aspect-video w-full object-contain ${step.image === 'publishing-detail.png' ? 'scale-[1.3]' : ''}`} />
            <Expand className="absolute right-2 bottom-2 size-8 rounded-md bg-black/70 p-1.5 text-white" aria-hidden="true"/>
          </button>
        </div>
        <div className="mt-14 text-center">
          <h3 className="text-2xl font-semibold sm:text-3xl">{t('看看这套流程做出的成片', 'Watch videos made with this workflow')}</h3>
          <p className="mt-2 text-white/65">{t('从人物故事到空间漫游，选一条看看模板如何变成具体的镜头。', 'From character stories to room tours, see how a creative direction translates into shots.')}</p>
          <button type="button" onClick={() => setPreview({kind:'video',file:'studio-demo.mp4',title:t('内容制作演示','Creation demo')})} className="mt-3 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-violet-300 hover:text-violet-200">
            <Play className="size-4"/>{t('观看制作演示','Watch the creation demo')}
          </button>
        </div>
        <div role="group" aria-label={t('作品分类','Filter examples')} className="my-5 flex flex-wrap justify-center gap-2">
          {filters.map(f => <button key={f.id} aria-pressed={filter===f.id} onClick={()=>setFilter(f.id)} type="button" className={`cursor-pointer rounded-full border px-4 py-2 text-sm ${filter===f.id?'border-violet-400/60 bg-violet-400/15 text-white':'border-white/15 text-white/65 hover:text-white'}`}>{f.label[i]}</button>)}
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {clips.filter(c=>filter==='all'||c.category===filter).map(c=>(
            <button key={c.id} type="button" onClick={()=>setPreview({kind:'video',file:c.id+'.mp4',title:c.title[i]})} className="group w-full overflow-hidden rounded-xl border border-white/10 bg-[#181420] text-left hover:border-violet-300/60 sm:w-[calc(50%-0.375rem)] md:w-[calc(33.333%-0.5rem)] xl:w-[calc(20%-0.6rem)]">
              <span className="relative block overflow-hidden"><img loading="lazy" src={media+c.id+'.jpg'} alt="" className="aspect-[4/3] w-full object-cover"/>
                <Play aria-hidden="true" className="absolute right-3 bottom-3 size-9 rounded-full bg-black/75 fill-white p-2.5"/></span>
              <span className="block p-4"><strong className="block text-base">{c.title[i]}</strong><span className="mt-1 block text-sm leading-relaxed text-white/65">{c.detail[i]}</span></span>
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} aria-labelledby="workflow-preview-title" onCancel={e=>{e.preventDefault();dialog.current?.close()}} onClose={()=>setPreview(null)} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}} className="fixed inset-0 m-auto w-fit max-w-[94vw] rounded-xl bg-[#17131e] text-white backdrop:bg-black/85">
        {preview && <div className="p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-6"><h3 id="workflow-preview-title" className="text-base font-semibold">{preview.title}</h3><button type="button" autoFocus onClick={()=>dialog.current?.close()} aria-label={t('关闭','Close')} className="cursor-pointer rounded p-1 hover:bg-white/10"><X className="size-5"/></button></div>
          {preview.kind==='video' ? <video key={preview.file} src={media+preview.file} controls playsInline autoPlay className="mx-auto max-h-[74dvh] max-w-full rounded bg-black" /> : <img key={preview.file} src={media+preview.file} alt={preview.title} className="min-h-[240px] max-h-[78dvh] max-w-full rounded bg-white/5 object-contain" />}
        </div>}
      </dialog>
    </section>
  );
}
