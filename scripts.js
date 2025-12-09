async function loadArticles(){
    const res = await fetch('articles.json');
    const data = await res.json();
    data.articles.forEach(a=>{
        const div = document.createElement('div');
        div.className='card';
        div.innerHTML = `<h2>${a.title}</h2><p>${a.content}</p>`;
        document.getElementById(a.category+'-container').appendChild(div);
    });
}
loadArticles();