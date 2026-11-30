// import { state } from "./data/store.js";
import { getAll } from "./services/serieService.js";
import { afficherSeries, } from "./ui/cards.js";
import { ajouterSerie ,  initialiserGenres,actualiserCatalogue , recherche, filtreGenre,btnReset  } from "./ui/form.js";
import { initialiserLangues, filtreLangue, actualiserCatalogue } from "./ui/filters.js";
const formulaire = document.querySelector('#form-ajout')
let series= [];


async function init () {
    series=await getAll()
    initialiserGenres(series);
    initialiserLangues(series);
    afficherSeries(series) 
}
init();

formulaire.addEventListener('submit', async(e)=>{
    e.preventDefault()
    ajouterSerie(series)
});

recherche.addEventListener('input', () => {
    actualiserCatalogue(series);
});

filtreGenre.addEventListener('change', () => {
    actualiserCatalogue(series);
});
filtreLangue.addEventListener('change', () => {
    actualiserCatalogue(series);
});
btnReset.addEventListener('click', () => {
  recherche.value = '';
  filtreGenre.value = '';
 filtreLangue.value = '';
  actualiserCatalogue(series);
});

