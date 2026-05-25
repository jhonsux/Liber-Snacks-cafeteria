import './SodaItaliana.css';
import { Link } from 'react-router-dom';
import sodaImg from '../../assets/images/sodas.jpeg';
import sodaImg2 from '../../assets/images/sodas2.png';

function SodaItaliana() {

  return (

    <div>

      <h1><dir>Soda Italiana</dir></h1>
        <img src={sodaImg2} 
        alt="soda-head" 
        className='soda-head' 
        />

      <h2><dir>Menú De Sabores</dir></h2>
      <img
         src={sodaImg}
         alt="Soda Italiana"
         className="soda-image"
      />
      <div className='title-row'>
        <h2>Contáctanos</h2>
        <Link 
        to="/Contactanos"
        className='pedido-button'>Pedidos</Link>        
      </div>

    </div>

  );

}

export default SodaItaliana;