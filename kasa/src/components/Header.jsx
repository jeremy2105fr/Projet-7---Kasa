// Gère la partie header
import { Link } from 'react-router-dom'

//importation images
import Logo from '../style/assets/logos/logo.png'

function Header({ alignment = 'banner' }) {
  
  return (
    <>
      <header className={`header--${alignment}`}>
        <div className='KasaLogo'>
          <img src={Logo} alt="Logo Kasa" />
        </div>
        
      <nav>
          <Link className='navbar_link' to="/">Accueil</Link>
          <Link className='navbar_link' to="/a-propos">À propos</Link>
      </nav>
      </header>
    </>
  )
}

export default Header