document.addEventListener("submit", async function (evt) {

evt.preventDefault();

let showName = document.getElementById('query').value;

const response = await fetch(`https://api.tvmaze.com/search/shows?q=${showName}`);
let jsonData = await response.json();
let showData = jsonData[0].show;
console.log(showData);

let div = document.getElementById('response');
div.innerHTML = '';

let h2 = document.createElement('h2');
h2.innerText = showData.name;

let a = document.createElement('a');
a.href = showData.url;
a.innerText = "link to more info!"
a.target = "_blank";

let img = document.createElement('img');
img.src = showData.image?.medium;
img.alt = showData.name;

let divSummary = document.createElement('div');
divSummary.innerHTML = showData.summary;

let article = document.createElement('article');
article.appendChild(h2);
article.appendChild(a);
article.appendChild(document.createElement('br'));
article.appendChild(img);
article.appendChild(divSummary);

div.appendChild(article);

})