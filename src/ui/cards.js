
import { suprimerSérie} from  "./form.js"
const compteur = document.querySelector('.afficher span');
const catalogue = document.querySelector('#catalogue');


 export  function creeCard(serie) {
  const article = document.createElement('article');
  article.className = "cards  bg-zinc-900 border border-zinc-800 rounded-xl"
  const img = document.createElement('img');
  img.className = "w-full h-40 object-cover rounded-t-xl"

if (serie.image) {
  img.src = serie.image.medium;
} else {
  img.src = "JS/image/image.png";
}
img.onerror = () => {
  img.src = "JS/image/image.png";
};
  img.alt = serie.name;
  article.appendChild(img)

  const div = document.createElement('div')
  div.className = "card p-4"
  const h3 = document.createElement('h3');
  h3.className = "font-bold"
  h3.textContent = serie.name;
  div.appendChild(h3);

  const divG = document.createElement('div');
  divG.className = "flex gap-2 mt-2";

 (serie.genres || []).forEach((e) => {
    const span = document.createElement('span');
    span.className = "text-xs px-1 bg-zinc-500  text-zinc-300 border-zinc-300 rounded-md";
    span.textContent = e;
    divG.appendChild(span);
  });
  div.appendChild(divG);
    const pLang = document.createElement('p');
  pLang.className = 'text-xs text-zinc-400 mt-2';
  pLang.textContent = `Langue: ${serie.language || 'Non précisée'}`;
  div.appendChild(pLang);


  const p = document.createElement('p')
  p.className = 'text-xs text-zinc-300 mt-2'
 const textePropre = (serie.summary || "Pas de description")
  .replace(/<[^>]*>/g, "");

   p.textContent = textePropre.slice(0, 50) + ".";
  div.appendChild(p);

   const divBtns = document.createElement('div');
  divBtns.className = "flex gap-2 mt-4";

  const btnEdit = document.createElement('button');
  btnEdit.className = "bg-blue-600 text-white text-xs px-3 py-1 rounded";
  btnEdit.textContent = "Modifier";
  btnEdit.dataset.action = "edit";
  btnEdit.setAttribute('aria-label', `Modifier ${serie.name}`);
  btnEdit.dataset.id = serie.id;

  const btnDelete = document.createElement('button');
  btnDelete.className = "bg-red-600 text-white text-xs px-3 py-1 rounded";
  btnDelete.textContent = "Supprimer";
  btnDelete.dataset.action = "delete";
  btnDelete.setAttribute('aria-label', `Supprimer ${serie.name}`);
  btnDelete.dataset.id = serie.id;
  
  btnDelete.addEventListener("click", ()=>
{
    let id=serie.id;
    suprimerSérie(id)

})

  divBtns.appendChild(btnEdit);
  divBtns.appendChild(btnDelete);
  div.appendChild(divBtns);

  article.appendChild(div);

  return article;

}

 export function afficherSeries(liste) {

    catalogue.replaceChildren(); 
    if (liste.length === 0) {
    const p = document.createElement('p');
    p.textContent = 'Aucune série à afficher';
    p.className = 'text-zinc-300 p-4';
    catalogue.appendChild(p);
    if (compteur) 
      compteur.textContent = 0;
    return;
  }
for (let i = 0; i < liste.length; i++) {
  catalogue.appendChild(creeCard(liste[i]));
}
if (compteur) {
    compteur.textContent = liste.length;
}
  
}