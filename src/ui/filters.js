export const filtreLangue = document.querySelector('#language');

function extraireLangues(liste) {
    const languesUniques = [];

    liste.forEach((serie) => {
        const langue = serie.language;

        if (langue && !languesUniques.includes(langue)) {
            languesUniques.push(langue);
        }
    });

    return languesUniques;
}

export function initialiserLangues(series) {
    const langues = extraireLangues(series);
    remplirLangues(langues);
}

function remplirLangues(langues) {
    if (!filtreLangue) return;

    filtreLangue.innerHTML = '';

    const optToutes = document.createElement('option');
    optToutes.value = '';
    optToutes.textContent = 'Toutes les langues';

    filtreLangue.appendChild(optToutes);

    langues.forEach((langue) => {
        const opt = document.createElement('option');

        opt.value = langue;
        opt.textContent = langue;

        filtreLangue.appendChild(opt);
    });
}




export function actualiserCatalogue(series) {

    const textR = recherche.value.trim().toLowerCase();
    const genreChoisi = filtreGenre.value;
    const langueChoisie = filtreLangue.value;

    const resultats = series.filter((serie) => {

        const nom = (serie.name || "").toLowerCase();

        const genres = serie.genres || [];

        const langue = (serie.language || "").toLowerCase();

        const Nom = nom.includes(textR);

        const Genre = genreChoisi === "" ||
            genres.includes(genreChoisi);

        const Langue = langueChoisie === "" ||
            langue === langueChoisie.toLowerCase();

        return Nom && Genre && Langue;
    });

    afficherSeries(resultats);
}