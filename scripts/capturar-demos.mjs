// Fotografa o Stark Hub, o Condonotto, o EvangeliGO e a Squidev no ar, em desktop (1600x1000) e celular (780x1688).
// Os três primeiros usam o modo demonstração (dados fictícios), nunca uma conta real. Grava em <saida>/<slug>/.
// Uso: node scripts/capturar-demos.mjs <saida> [slug ou slug:papel...]   Depois copie para assets/NN-slug e rode prints-projetos.mjs.
import fs from 'node:fs';
import { chromium } from '@playwright/test';

const [saida, ...filtro] = process.argv.slice(2);
const MODOS = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1600 / 1440 },
  mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};
const irPara = (p, rota) => p.evaluate(r => { history.pushState({}, '', r); dispatchEvent(new PopStateEvent('popstate')); }, rota);

const SITES = {
  'stark-hub': {
    esconder: '', balao: 'Posso ajudar?',
    grupos: { QA: { '01-inicio': '/', '02-meu-trabalho': '/me', '03-daily': '/daily', '04-quality-board': '/quality', '05-plano-de-teste': '/quality/tests' },
      'Gestão': { '06-painel-qualidade': '/dashboards/quality', '07-governanca': '/dashboards/governance', '08-relatorios': '/dashboards/reports', '09-health-check': '/healthcheck', '10-colaboradores': '/team' } },
    entrar: async (p, papel) => {
      await p.goto('https://starkhub-mblabs.web.app/login');
      await p.getByRole('button', { name: papel, exact: true }).click();
      await p.getByRole('button', { name: 'Fechar', exact: true }).last().click({ timeout: 12000 }); // convite do tour
    },
    ir: irPara,
  },
  condonotto: {
    esconder: '.instalar-flutuante,.tour-oferta,.faixa-demo{display:none!important}',
    grupos: { visitante: { '00-landing': '/' },
      morador: { '01-morador-inicio': '/', '02-encomendas': '/encomendas', '03-visitas': '/visitas', '04-areas-comuns': '/areas', '05-minha-casa': '/meu-espaco', '06-assembleias': '/assembleias' },
      portaria: { '07-portaria': '/portaria' }, zelador: { '08-zeladoria': '/zeladoria' },
      sindico: { '09-sindico-visao-geral': '/admin', '10-sindico-ocorrencias': '/admin/ocorrencias', '11-sindico-mapas': '/admin/mapas', '12-sindico-cobrancas': '/admin/financeiro' } },
    preparar: (ctx, papel) => papel === 'visitante' ? null : ctx.addInitScript(p => {
      sessionStorage.setItem('npbio:demo', p); localStorage.setItem('npbio:visao', p);
      localStorage.setItem('npbio:tours', JSON.stringify({ geral: { fim: new Date().toISOString() } }));
      localStorage.setItem('npbio:convite-instalar', String(Date.now()));
    }, papel),
    entrar: async () => {},
    ir: async (p, rota, papel) => {
      await p.goto(`https://${papel === 'visitante' ? '' : 'app.'}condonotto.com.br${rota}`);
      // pedido de portão fictício que abre por cima da tela da equipe
      if (['portaria', 'zelador'].includes(papel)) await p.getByRole('button', { name: 'Abri o portão' }).click({ timeout: 8000 }).catch(() => {});
    },
  },
  evangeligo: {
    esconder: '.a11y-botao,.dica-tour{display:none!important}',
    grupos: { site: { '00-landing': null }, demo: { '01-jornada': '/jornada', '02-trilhas': '/trilhas', '03-aula-mapa': '/trilhas/conhecer-jesus', '04-quiz': '/trilhas/conhecer-jesus/aulas/conhecer-jesus-1/quiz', '05-biblia': '/biblia/jhn/14', '06-praticar': '/praticar', '07-missoes': '/missoes', '08-comunidade': '/comunidade' } },
    preparar: async ctx => {
      await ctx.route(/vlibras/, r => r.abort());
      await ctx.addInitScript(() => { const ler = Storage.prototype.getItem; Storage.prototype.getItem = function (c) { return c.startsWith('evangeligo:tour:concluido:') ? 'true' : ler.call(this, c); }; });
    },
    entrar: async (p, papel) => {
      await p.goto('https://evangeligo.com.br/');
      if (papel === 'site') return;
      await p.getByText('Ver demonstração').first().click();
      await p.getByRole('button', { name: 'Vamos começar' }).click({ timeout: 6000 }).catch(() => {});
    },
    ir: (p, rota) => rota && irPara(p, rota),
  },
  squidev: {
    esconder: '',
    grupos: { site: { '01-inicio': '/', '02-problemas': '/>Reconhece algum destes?', '03-trabalhos': '/#trabalhos', '04-servicos': '/servicos>Do essencial ao completo', '05-projeto-arc': '/>/midia/arc/logo', '06-produto-condonotto': '/produtos/condonotto', '07-sobre': '/sobre', '08-contato': '/contato' } },
    entrar: async () => {},
    ir: async (p, rota) => { // "/pagina>Título" (ou trecho do endereço de uma imagem) rola até a seção
      const [url, titulo] = rota.split('>');
      await p.goto(`https://squidev.com.br${url}`);
      if (!titulo) return;
      await p.waitForTimeout(1500);
      await p.getByRole('heading', { name: titulo }).or(p.locator(`img[src*="${titulo}"]`)).first().evaluate(el => scrollTo({ top: el.getBoundingClientRect().top + scrollY - 160, behavior: 'instant' }));
    },
  },
};

const b = await chromium.launch();
const tarefas = [];
for (const [slug, site] of Object.entries(SITES)) {
  if (filtro.length && !filtro.some(f => f.split(':')[0] === slug)) continue;
  fs.mkdirSync(`${saida}/${slug}`, { recursive: true });
  for (const [disp, opts] of Object.entries(MODOS)) for (const [papel, rotas] of Object.entries(site.grupos).filter(([g]) => !filtro.length || filtro.includes(slug) || filtro.includes(`${slug}:${g}`))) tarefas.push(async () => {
    const ctx = await b.newContext({ ...opts, locale: 'pt-BR', timezoneId: 'America/Sao_Paulo', serviceWorkers: 'block' });
    try {
      await site.preparar?.(ctx, papel);
      const p = await ctx.newPage();
      p.setDefaultTimeout(25000);
      p.setDefaultNavigationTimeout(40000);
      await site.entrar(p, papel);
      for (const [nome, rota] of Object.entries(rotas)) {
        await site.ir(p, rota, papel);
        await p.waitForTimeout(3500);
        if (site.balao) await p.getByText(site.balao).first().evaluate(el => { el.parentElement.style.visibility = 'hidden'; }, null, { timeout: 500 }).catch(() => {});
        if (site.esconder) await p.addStyleTag({ content: site.esconder });
        await p.screenshot({ path: `${saida}/${slug}/${disp}-${nome}.png` });
        fs.writeFileSync(`${saida}/${slug}/${disp}-${nome}.txt`, `${p.url()}\n${await p.evaluate(() => document.body.innerText)}`);
      }
      console.log('ok', slug, disp, papel);
    } catch (e) { console.log('FALHOU', slug, disp, papel, e.message.split('\n')[0]); process.exitCode = 1; }
    await ctx.close();
  });
}
// quatro contextos por vez: rápido sem sobrecarregar a máquina
await Promise.all(Array.from({ length: 4 }, async () => { while (tarefas.length) await tarefas.shift()(); }));
await b.close();
