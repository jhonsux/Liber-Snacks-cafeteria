import './Header.css';
import { Link } from 'react-router-dom';
import logo from '../assets/images/logo.jpg';


function Header() {
  return (
    <header>
      <nav className="nav">
         <img src={logo} alt="Logo" className="logo"
    />
        <div className="menu">
          <Link to="/">Menú</Link>
          <Link to="/Desayunos">Desayunos</Link>
          <Link to="/SodaItaliana">Soda Italiana</Link>
          <Link to="/Bolis">Bolis</Link>
          <Link to="/ViernesBanderillas">Banderillas</Link>
          <Link to="/Contactanos">Pedidos</Link>
          
        </div>
      </nav>
    </header>
  );
}

export default Header;