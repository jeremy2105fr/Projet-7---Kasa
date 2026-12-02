// Importation des composant
import Header from '../components/Header.jsx'
import LogementSection from '../components/Logement_Section.jsx'
import Footer from '../components/Footer.jsx'

function LogementPage() {
  return (
    <>
      <Header alignment="carousel" />
      <LogementSection />
      <Footer />
    </>
  )
}

export default LogementPage