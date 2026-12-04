// Gère la section "À propos" de la page d'accueil
import { useSousMenu } from './Sous_Menu'

//importation images
import PetitVector from '../style/assets/icons/petit_vecteur.png'

const sections = [
  {
    titre: 'Fiabilité',
    contenu: 'Les annonces postées sur Kasa garantissent une fiabilité totale. Les photos sont conformes aux logements, et toutes les informations sont régulièrement vérifiées par nos équipes.',
  },
  {
    titre: 'Respect',
    contenu: 'La bienveillance fait partie des valeurs fondatrices de Kasa. Tout comportement discriminatoire ou de perturbation du voisinage entraînera une exclusion de notre plateforme.',
  },
  {
    titre: 'Service',
    contenu: 'La qualité du service est au cœur de notre engagement chez Kasa. Nous veillons à ce que chaque interaction, que ce soit avec nos hôtes ou nos locataires, soit empreinte de respect et de bienveillance.',
  },
  {
    titre: 'Sécurité',
    contenu: "La sécurité est la priorité de Kasa. Aussi bien pour nos hôtes que pour les voyageurs, chaque logement correspond aux critères de sécurité établis par nos services. En laissant une note aussi bien à l'hôte qu'au locataire, cela permet à nos équipes de vérifier que les standards sont bien respectés. Nous organisons également des ateliers sur la sécurité domestique pour nos hôtes.",
  },
]

function Propos_Section() {
  // Utilise le hook personnalisé pour gérer l'état des sous-menus Ouvert/ Basculer et Fermer et les classes CSS associées.
  const { menuOuvert, basculerMenu, classeMenu } = useSousMenu()

  return (
    <section className='Propos_Section'>
      {sections.map((section, index) => {
        const idContenu = `propos-contenu-${index}`
        // Contient un sous-menu rouge qui affiche un titre et un bouton pour afficher / masquer le contenue associé.
        return (
          <div className="Deroulement" key={section.titre}>
            <div className="MenuRouge">
              <p>{section.titre}</p>
              <button
                type="button"
                aria-label={`Afficher ou masquer ${section.titre}`}
                aria-expanded={menuOuvert(index)}
                aria-controls={idContenu}
                onClick={() => basculerMenu(index)}
              >
                <img src={PetitVector} alt="" />
              </button>
            </div>
            <div
              id={idContenu}
              className={`Description ${classeMenu(index)}`}
              aria-hidden={!menuOuvert(index)}
            >
              <div className="DescriptionContenu">
                <p>{section.contenu}</p>
              </div>
            </div>
          </div>
        )
      })}
    </section>
  )
}

export default Propos_Section