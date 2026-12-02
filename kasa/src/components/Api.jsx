// Gère les appels à l'API pour récupérer les données des logements

const API_URL = 'http://localhost:8080/api/properties'

// Récupère les données de l'API
export async function getLogements() {
  try {
    const reponse = await fetch(API_URL)

    if (!reponse.ok) {
      throw new Error(`Erreur HTTP ${reponse.status}`)
    }
     // Affiche un message si le chargement de l'API est réussi ou non
    const logements = await reponse.json()
    console.info('Chargement de l’API réussi.')
    return logements
  } catch (error) {
    console.error('Échec du chargement de l’API :', error)
    throw error
  }
}

// Récupère un seul logement à partir de son identifiant.
export async function getLogement(id) {
  try {
    const reponse = await fetch(`${API_URL}/${encodeURIComponent(id)}`)

    if (!reponse.ok) {
      if (reponse.status === 404) {
        throw new Error('Logement introuvable.')
      }

      throw new Error(`Erreur HTTP ${reponse.status}`)
    }
 // Affiche un message si le chargement de l'API est réussi ou non
    return await reponse.json()
  } catch (error) {
    if (!(error instanceof Error && error.message === 'Logement introuvable.')) {
      console.error('Échec du chargement du logement :', error)
    }
    throw error
  }
}