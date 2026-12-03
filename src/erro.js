// Página 404: escolhe o idioma (prefixo da URL, depois a escolha salva, depois o navegador), traduz os textos e
// mostra o endereço digitado dentro do "terminal". Sem JS a página já vem completa em português.
import './styles/base.css';
import './styles/erro.css';

const T = {
  pt: { titulo: 'Página não encontrada', rotulo: 'Erro 404', texto: 'O endereço pode ter mudado, ter sido digitado errado ou nunca ter existido. Como bom QA, já registrei o bug: a correção é voltar ao início.',
    inicio: 'Voltar ao início', projetos: 'Ver projetos', competencias: 'Competências', trajetoria: 'Trajetória', contato: 'Contato', pular: 'Pular para o conteúdo',
    teste: 'a página existe', dica: 'correção sugerida: voltar ao início', paginas: 'Páginas', doc: '404 · Página não encontrada | Matheus Bonotto' },
  en: { titulo: 'Page not found', rotulo: 'Error 404', texto: 'The address may have changed, been mistyped or never existed. As a good QA, I already logged the bug: the fix is to go back home.',
    inicio: 'Back to home', projetos: 'See projects', competencias: 'Skills', trajetoria: 'Career', contato: 'Contact', pular: 'Skip to content',
    teste: 'the page exists', dica: 'suggested fix: go back home', paginas: 'Pages', doc: '404 · Page not found | Matheus Bonotto' },
  es: { titulo: 'Página no encontrada', rotulo: 'Error 404', texto: 'La dirección puede haber cambiado, estar mal escrita o no haber existido nunca. Como buen QA, ya registré el bug: la corrección es volver al inicio.',
    inicio: 'Volver al inicio', projetos: 'Ver proyectos', competencias: 'Competencias', trajetoria: 'Trayectoria', contato: 'Contacto', pular: 'Saltar al contenido',
    teste: 'la página existe', dica: 'corrección sugerida: volver al inicio', paginas: 'Páginas', doc: '404 · Página no encontrada | Matheus Bonotto' },
};

function idioma() {
  const m = location.pathname.match(/^\/(en|es)(\/|$)/);
  if (m) return m[1];
  try { const salvo = localStorage.getItem('idioma'); if (salvo && T[salvo]) return salvo; } catch { /* sem armazenamento */ }
  return (navigator.languages || [navigator.language]).map((l) => String(l).slice(0, 2).toLowerCase()).find((l) => T[l]) || 'pt';
}

const lang = idioma();
const t = T[lang];
const prefixo = lang === 'pt' ? '' : `/${lang}`;
document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
document.documentElement.dataset.lang = lang;
document.title = t.doc;
document.querySelectorAll('[data-i]').forEach((el) => { if (t[el.dataset.i]) el.textContent = t[el.dataset.i]; });
document.querySelectorAll('[data-i-aria]').forEach((el) => el.setAttribute('aria-label', t[el.dataset.iAria]));
document.querySelectorAll('[data-rota]').forEach((a) => { a.setAttribute('href', `${prefixo}${a.dataset.rota}` || '/'); });
const caminho = (location.pathname + location.search).slice(0, 90);
document.querySelectorAll('[data-caminho]').forEach((el) => { el.textContent = caminho; });
document.querySelectorAll('[data-ano]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
