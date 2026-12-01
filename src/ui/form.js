import { create , remove, update } from "../services/serieService.js";
import { afficherSeries } from "./cards.js";

// let idModifier = null;
const erreurNom = document.querySelector('#err-nom')
const erreurGenre = document.querySelector('#err-genre')



 export const recherche=document.querySelector('#rech')
 export const filtreGenre=document.querySelector('#gen')
 export const btnReset = document.querySelector('#reset')
const Language = document.querySelector("#language"); 



const formulaire = document.querySelector('#form-ajout')

function extraireGenres(liste) {
  const genresUniques = [];
  liste.forEach((serie)=>{
    (serie.genres).forEach((genre)=>{
      if (!genresUniques.includes(genre)){
        genresUniques.push(genre)
      }
    })
  })
  return genresUniques;
}
export function initialiserGenres(series) {
    const genres = extraireGenres(series);
    remplirGenres(genres);
}

//  export function actualiserCatalogue(series) {
//   const textR = recherche.value.trim().toLowerCase();
//   const genreChoisi = filtreGenre.value;

//   const resultats = series.filter((serie) => {
//     const nom = (serie.name || "").toLowerCase();
//     const genres = serie.genres || [];
//     const Nom = nom.includes(textR);
//     const Genre = genreChoisi === "" || genres.includes(genreChoisi);
//     return Nom && Genre;
//   });

//   afficherSeries(resultats);
// }

function remplirGenres(genres) {
    if (!filtreGenre) return;
    filtreGenre.innerHTML = '';

    const optTous = document.createElement('option');
    optTous.value = '';
    optTous.textContent = 'Tous les genres';
    filtreGenre.appendChild(optTous);

    genres.forEach((g) => {
        const opt = document.createElement('option');
        opt.value = g;
        opt.textContent = g;
        filtreGenre.appendChild(opt);
    });
}

function validerFormulaire(titre, genre) {
    erreurNom.textContent = "";
    erreurGenre.textContent = "";
    let Valide = true;

    if (titre === "") {
        erreurNom.textContent = "Le titre est obligatoire";
        Valide = false;
    }
    if (genre === "") {
        erreurGenre.textContent = "Le genre est obligatoire";

        Valide = false;
    }
    return Valide;

    // TODO : afficher les erreurs des champs concernés.
    // TODO : retourner true si les trois valeurs sont valides, sinon false.

}
const Nom = document.querySelector('#nom');
const Genre = document.querySelector('#genre');
const Desc = document.querySelector('#desc');

export function ajouterSerie(series ) {
    const nom = Nom.value.trim();
    const genre = Genre.value.trim();
    const desc = Desc.value.trim();
    const langue = Language.value.trim();

    if (validerFormulaire(nom, genre) === false) {
        return;
    }
    const nouvelleSerie = {
        name: nom,
        language: langue,
        genres: [genre],
        status: "Non renseigné",
        image: null,
        summary: desc
    };

    series.push(nouvelleSerie)
    create(nouvelleSerie)

    formulaire.reset();
    const genres = extraireGenres(series);
    remplirGenres(genres);
    alert('Série ajoutée avec succès')
    actualiserCatalogue(series);


    // TODO : lire titre, langue et genre depuis le formulaire.
    // TODO : si la validation échoue, arrêter avec return.
    // TODO : créer cet objet avec les valeurs récupérées :
    // { name: titre, language: langue, genres: [genre],
    //   status: "Non renseigné", image: null }
    // TODO : push(), reset(), confirmation, actualiserCatalogue().
}

// function modification(){
//     let Edit=null;

// }

// export function remplirFormulaire(serie) {

//     idSerieAModifier = serie.id;

//     Nom.value = serie.name || "";
//     Genre.value = (serie.genres || [])[0] || "";

//     Desc.value = (serie.summary || "")
//         .replace(/<[^>]*>/g, "");

// }
// export async function modifierSerie(series) {

//     const nom = Nom.value.trim();
//     const genre = Genre.value.trim();
//     const desc = Desc.value.trim();

//     if (!validerFormulaire(nom, genre)) {
//         return;
//     }

//     const index = series.findIndex(
//         serie => String(serie.id) === String(idModifier)
//     );

//     if (index === -1) return;

//     const serieModifiee = {
//         ...series[index],
//         name: nom,
//         genres: [genre],
//         summary: desc
//     };

//     try {

//         const resultat = await update(idModifier, serieModifiee);

//         series[index] = resultat && typeof resultat === "object"
//             ? { ...serieModifiee, ...resultat }
//             : serieModifiee;

//         idModifier = null;

//         formulaire.reset();

//         initialiserGenres(series);
//         actualiserCatalogue(series);

//         alert("Série modifiée avec succès");

//     } catch (error) {
//         console.error("Erreur modification :", error);
//         alert("Erreur lors de la modification");
//     }
// }

//  export async function suprimerSérie(id) {
//     try {
//         const response = await remove(id)
//         console.log(response.data)
//         console.log(response.status)


//         séries =séries.filter(série =>série.id !=id)
//         afficherSeries(séries)
//         console.log(séries);


//     } catch (error) {
//        console.log(error)
//     }

// }
export async function suprimerSérie(id, series) {
    try {
        await remove(id);

        series = series.filter(
            serie => serie.id != id
        );

        afficherSeries(series);

        alert("Série supprimée avec succès");
        

    } catch (error) {
        console.log(error);
    }
}
