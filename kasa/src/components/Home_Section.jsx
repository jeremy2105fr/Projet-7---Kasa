import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getLogements } from './Api.jsx'

function Home_Section() {
  const [logements, setLogements] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    async function chargerLogements() {
      try {
        const donnees = await getLogements()
        setLogements(donnees)
      } catch (error) {
        setErreur(error instanceof Error ? error.message : 'Erreur lors du chargement des logements.')
      } finally {
        setChargement(false)
      }
    }

    chargerLogements()
  }, [])

  return (
    <section className='HomeSection'>
      {chargement && <p>Chargement des logements...</p>}
      {erreur && <p role="alert">Impossible de charger les logements : {erreur}</p>}
      {!chargement && !erreur && logements.length === 0 && <p>Aucun logement trouvé.</p>}
      {!chargement && !erreur && logements.map((logement) => (
        <article className="BoiteLocation" key={logement.id}>
          <Link className="Location_link" to="/logement">
            <img src={logement.cover} alt="" />
            <span>{logement.title}</span>
          </Link>
        </article>
      ))}
    </section>
  )
}

export default Home_Section