const API_URL = 'http://localhost:8080/api/properties'

// Récupère les données de l'API
export async function getLogements() {
  try {
    const reponse = await fetch(API_URL)

    if (!reponse.ok) {
      throw new Error(`Erreur HTTP ${reponse.status}`)
    }

    const logements = await reponse.json()
    console.info('Chargement de l’API réussi.')
    return logements
  } catch (error) {
    console.error('Échec du chargement de l’API :', error)
    throw error
  }
}