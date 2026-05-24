import BanderillaImg from '../../assets/images/banderillas.jpeg';
import './Banderillas.css';
import { Link } from 'react-router-dom';
function ViernesBanderillas(){
    return(
        <div>
            <h1>Promo De Banderillas</h1>
            <img src={BanderillaImg}
            alt="banderillas-img" 
            className='banderillas-img'/>
            
        <div className='title-banderillas'>
        <h2>Apartalas Aquí</h2>
        <Link 
        to="/Contactanos"
        className='banderillas-button'>Pedidos</Link>        
        </div>
        </div>
    )
}
export default ViernesBanderillas;