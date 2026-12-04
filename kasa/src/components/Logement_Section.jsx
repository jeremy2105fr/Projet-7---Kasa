// Affiche la page logement en fonction de l'ID du logement sélectionné et récupère les données depuis l'API
import { useEffect, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { useSousMenu } from './Sous_Menu'
import { getLogement } from './Api.jsx'

// Importation d'images et d'icônes
import Vector from '../style/assets/icons/Vector.png'
import PetitVector from '../style/assets/icons/petit_vecteur.png'
import EtoileActive from '../style/assets/icons/star-active.svg'
import EtoileInactif from '../style/assets/icons/star-inactif.svg'


function Logement_Section() {
  const { id } = useParams()
  const { menuOuvert, basculerMenu, classeMenu } = useSousMenu()
  const [logement, setLogement] = useState(null)
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')
  const [redirection404, setRedirection404] = useState(false)
  const [imageIndex, setImageIndex] = useState(0)

  useEffect(() => {
    let actif = true

    // Fonction asynchrone pour charger les données du logement depuis l'API
    async function chargerLogement() {
      try {
        const donnees = await getLogement(id)
        if (actif) {
          setLogement(donnees)
          setImageIndex(0)
        }
      } catch (error) {
        if (actif) {
          if (error instanceof Error && error.message === 'Logement introuvable.') {
            setRedirection404(true)
          } else {
            setErreur(error instanceof Error ? error.message : 'Erreur lors du chargement du logement.')
          }
        }
      } finally {
        if (actif) {
          setChargement(false)
        }
      }
    }
 // Appelle la fonction pour charger les données du logement
    chargerLogement()

    return () => {
      actif = false
    }
  }, [id])

  if (redirection404) {
    return <Navigate to="/404" replace />
  }

  if (chargement) {
    return <section className="LogementSection"><p>Chargement du logement...</p></section>
  }

  if (erreur || !logement) {
    return (
      <section className="LogementSection">
        <p role="alert">{erreur || 'Logement introuvable.'}</p>
      </section>
    )
  }

  // Gestion du carrousel d'images
  const images = logement.pictures?.length ? logement.pictures : [logement.cover]
  const imagePrecedente = () => {
    setImageIndex((indexActuel) => (indexActuel - 1 + images.length) % images.length)
  }
  const imageSuivante = () => {
    setImageIndex((indexActuel) => (indexActuel + 1) % images.length)
  }

  return (
    <section className="LogementSection">
      {/* Carrousel d'images */}
      <div id="Caroussel">
        <div id="FondCaroussel">
          <img src={images[imageIndex]} alt={`${logement.title} - image ${imageIndex + 1}`} />
        </div>

        {images.length > 1 && (
          // Gestion des flèches de navigation et du compteur d'images
          <div className="MenuFleche">
            <button id="FlecheGauche" type="button" aria-label="Image précédente" onClick={imagePrecedente}>
              <img src={Vector} alt="" />
            </button>
            <button id="FlecheDroite" type="button" aria-label="Image suivante" onClick={imageSuivante}>
              <img src={Vector} alt="" />
            </button>
            <span className="CompteurImage" aria-live="polite">
              {imageIndex + 1}/{images.length}
            </span>
          </div>
        )}
      </div>
      
      {/* Informations sur le logement */}
      <div className="LogementDescription">
        <div className="LogementInfoConteneur">
          <div className="Logement">
            <div id="NomLogement">
              <p className="Localisation1">{logement.title}</p>
              <p className="Localisation2">{logement.title}</p>
              <p id="LocalisationBref">{logement.location}</p>
            </div>

            <div id="InfosLogement">
              <div id="Tags">
                {logement.tags.map((tag) => (
                  <div className="TagBox" key={tag}>
                    <p>{tag}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

         {/* Informations sur l'hôte et la note du logement */}
          <div id="InfoNote">
            <div className="BoiteEtoile" role="img" aria-label={`Note : ${logement.rating} sur 5`}>
              {[1, 2, 3, 4, 5].map((etoile) => (
                <div className="etoile" key={etoile}>
                  <img
                    src={etoile <= Number(logement.rating) ? EtoileActive : EtoileInactif}
                    alt=""
                  />
                </div>
              ))}
            </div>

            <div className="Equipe">
              <div className="Personnel">
                <p>{logement.host.name}</p>
              </div>
              <img
                className="ImageProfil"
                src={logement.host.picture}
                alt={`Portrait de ${logement.host.name}`}
              />
            </div>
          </div>
        </div>
        
        {/* Description et équipements du logement */}
        <div className="MenuInfos">
          <div className="Menus Deroulement">
            <div className="MenuRouge">
              <p>Description</p>
              <button
                type="button"
                aria-label="Afficher ou masquer la description"
                aria-expanded={menuOuvert('description')}
                aria-controls="description-logement"
                onClick={() => basculerMenu('description')}
              >
                <img src={PetitVector} alt="" />
              </button>
            </div>
            <div
              id="description-logement"
              className={`Description ${classeMenu('description')}`}
              aria-hidden={!menuOuvert('description')}
            >
              <div className="DescriptionContenu">
                <p>{logement.description}</p>
              </div>
            </div>
          </div>

          <div className="Descriptif-Equipement Deroulement">
            <div className="MenuRouge">
              <p>Équipements</p>
              <button
                type="button"
                aria-label="Afficher ou masquer les équipements"
                aria-expanded={menuOuvert('equipements')}
                aria-controls="equipements-logement"
                onClick={() => basculerMenu('equipements')}
              >
                <img src={PetitVector} alt="" />
              </button>
            </div>
            <div
              id="equipements-logement"
              className={`Description ${classeMenu('equipements')}`}
              aria-hidden={!menuOuvert('equipements')}
            >
              <div className="DescriptionContenu">
                <ul>
                  {logement.equipments.map((equipement) => (
                    <li key={equipement}>{equipement}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Logement_Section
