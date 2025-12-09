
const ARTICLES_URL = 'articles.json';

async function fetchArticles(){
  try{
    const r = await fetch(ARTICLES_URL);
    return await r.json();
  }catch(e){
    console.error('Failed to load articles', e);
    return {articles:[]};
  }
}

function el(htmlStr){ const tpl = document.createElement('template'); tpl.innerHTML = htmlStr.trim(); return tpl.content.firstChild; }

function renderHome(data){
  const featured = document.getElementById('featured');
  const list = document.getElementById('list');
  const aside = document.getElementById('asideList');
  featured.innerHTML = '';
  list.innerHTML = '';
  aside.innerHTML = '';
  const top = data.articles.slice(0,1);
  top.forEach(a=>{
    featured.appendChild(el(`<div class="main-card"><div class="kicker">${a.category.toUpperCase()}</div><h2>${a.title}</h2><p>${a.excerpt}</p><p><a href="article.html?id=${a.id}">Citește mai mult →</a></p></div>`));
  });
  data.articles.slice(1,7).forEach(a=>{
    list.appendChild(el(`<div class="article-card"><div><h3>${a.title}</h3><div class="kicker">${a.date} • ${a.category}</div><p>${a.excerpt}</p><p><a href="article.html?id=${a.id}">Citește →</a></p></div></div>`));
  });
  data.articles.slice(7,12).forEach(a=>{
    aside.appendChild(el(`<div class="side-card"><h4>${a.title}</h4><div class="kicker">${a.date}</div></div>`));
  });
  const breaking = document.getElementById('breakingText');
  breaking.textContent = data.breaking || 'Nu există breaking news în acest moment.';
}

function renderCategory(data, cat){
  const container = document.getElementById('categoryList');
  container.innerHTML = '';
  data.articles.filter(a=>a.category===cat).forEach(a=>{
    container.appendChild(el(`<div class="article-card"><div><h3>${a.title}</h3><div class="kicker">${a.date}</div><p>${a.excerpt}</p><p><a href="article.html?id=${a.id}">Citește →</a></p></div></div>`));
  });
}

function renderArticle(data, id){
  const art = data.articles.find(x=>String(x.id)===String(id));
  if(!art){ document.getElementById('article').innerHTML='<p>Articol negăsit.</p>'; return; }
  document.getElementById('article').innerHTML = `<div class="main-card"><div class="kicker">${art.category} • ${art.date}</div><h1>${art.title}</h1><p>${art.content}</p></div>`;
}

function init(){
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const path = location.pathname.split('/').pop();
  fetchArticles().then(data=>{
    if(path==='index.html' || path===''|| path==='/' ){
      renderHome(data);
    } else if(path==='article.html'){
      renderArticle(data, id);
    } else if(path==='category.html'){
      const cat = params.get('cat') || 'actualitate';
      renderCategory(data, cat);
      document.getElementById('categoryTitle').textContent = cat.toUpperCase();
    }
    // ticker
    document.getElementById('breakingText').textContent = data.breaking || document.getElementById('breakingText').textContent;
  });
  // dark mode toggle
  const toggle = document.getElementById('darkToggle');
  toggle && toggle.addEventListener('click',()=>{
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('zamfir-dark', document.documentElement.classList.contains('dark')?'1':'0');
  });
  // restore theme
  if(localStorage.getItem('zamfir-dark')==='1') document.documentElement.classList.add('dark');
}
window.addEventListener('DOMContentLoaded', init);
