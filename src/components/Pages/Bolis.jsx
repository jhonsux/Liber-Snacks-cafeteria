import bolisImg from '../../assets/images/bolis1.jpg';
import bolisImg1 from '../../assets/images/bolis.jpeg';
import { Link } from 'react-router-dom';
import './Bolis.css'
function Bolis(){
    return (
        <div>
            <h1><dir>Bolis</dir></h1>
            <img 
            src={bolisImg}
            alt="bolis-img" 
            className='bolis-head'
            />
            <h2><dir>Sabores Disponibles</dir></h2>
            <img src={bolisImg1}
            alt="bolis-menu" 
            className='bolis-menu'/>
            <div className='title-bolis'>
        <h2>Contáctanos</h2>
        <Link 
        to="/Contactanos"
        className='bolis-button'>Pedidos</Link>        
      </div>
        </div>
    )
}
export default Bolis;