// Gère la section principale de la page d'accueil et amène aux pages des logements
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getLogements } from './Api.jsx'

function Home_Section() {
  // Ces états gardent les annonces reçues et indiquent l'état du chargement à l'écran.
  const [logements, setLogements] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')

  // Au montage du composant, récupère les infos des logements depuis l'API.
  useEffect(() => {
    async function chargerLogements() {
      try {
        const donnees = await getLogements()
        // Mettre à jour l'état et déclenche le rendu des cartes.
        setLogements(donnees)
      } catch (error) {
        setErreur(error instanceof Error ? error.message : 'Erreur lors du chargement des logements.')
      } finally {
        // Cet état est mis à jour en cas de succès comme en cas d'erreur.
        setChargement(false)
      }
    }

    chargerLogements()
  }, [])

  // Charge les cartes des logements ou affiche un message d'erreur selon l'état du chargement.
  return (
    <section className='HomeSection'>
      {chargement && <p>Chargement des logements...</p>}
      {erreur && <p role="alert">Impossible de charger les logements : {erreur}</p>}
      {!chargement && !erreur && logements.length === 0 && <p>Aucun logement trouvé.</p>}
      {/* Une carte est créée pour chaque annonce renvoyée par l'API. */}
      {!chargement && !erreur && logements.map((logement) => (
        // L'identifiant permet à React de reconnaître chaque carte.
        <article className="BoiteLocation" key={logement.id}>
          <Link className="Location_link" to={`/logement/${logement.id}`}>
            <img src={logement.cover} alt="" />
            <span>{logement.title}</span>
          </Link>
        </article>
      ))}
    </section>
  )
}

export default Home_Section