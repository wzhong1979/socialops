import { applyStaticTranslations } from './i18n.js';
import {
  initConsultModal,
  initFaqAccordion,
  initLangToggle,
  initPager,
  initReveal,
  initScrollLoop,
  initShortcuts,
  initThemePanel,
  initTooltip
} from './ui.js';
import {
  initCaseBars,
  renderDumbbell,
  renderIndustryTable,
  renderMatrix,
  renderStackBar,
  renderWorkflowTimeline
} from './charts-part1.js';
import {
  initExpansionBars,
  renderClientTable,
  renderColumns,
  renderHeatmap,
  renderLikert,
  renderScatter,
  renderWaffle
} from './charts-part2.js';
import {
  initCaseGalleryShowcase,
  initConsoleShowcase,
  initWorkflowReelShowcase
} from './showcases.js';

function boot() {
  applyStaticTranslations();

  const tt = initTooltip();
  initLangToggle(tt);
  const pager = initPager();
  const themePanel = initThemePanel(pager, tt);
  const consultModal = initConsultModal(tt);
  initFaqAccordion();

  const matrixApi = renderMatrix(tt);
  const stackApi = renderStackBar(tt);
  renderIndustryTable((indKey) => matrixApi.highlightIndustry(indKey));
  const dumbbellApi = renderDumbbell(tt);
  const caseBarsApi = initCaseBars(tt);
  const workflowApi = renderWorkflowTimeline(tt);
  const columnsApi = renderColumns(tt);
  renderHeatmap(tt);
  renderWaffle(tt);
  const likertApi = renderLikert(tt);
  renderScatter(tt);
  const expansionApi = initExpansionBars(tt);
  renderClientTable();

  initConsoleShowcase(tt);
  initCaseGalleryShowcase(consultModal);
  initWorkflowReelShowcase(consultModal);

  initReveal({
    s01: () => matrixApi.reveal(),
    s02: () => stackApi.reveal(),
    s03: () => dumbbellApi.reveal(),
    s04: () => caseBarsApi.reveal(),
    s06: () => columnsApi.reveal(),
    s08: () => likertApi.reveal(),
    s10: () => expansionApi.reveal()
  });

  initScrollLoop(workflowApi.onScroll);
  initShortcuts(pager, themePanel, consultModal, tt);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
