import './Desayunos.css';
import { Link } from 'react-router-dom';
import desayunoImg from '../../assets/images/desyuno1.png';
import desayunoImg2 from '../../assets/images/desayunos.jpeg';
function Desayunos(){
 return(
   <div>
      <h1><dir>Desayunos</dir></h1>
      <img src={desayunoImg} 
      alt="desayuno-img" 
      className="fod-image"
      />
      <h2><dir>Menú Desayunos</dir></h2>
      <img src={desayunoImg2} 
      alt="desayuno-menu" 
      className="desayuno-image"
      />
      <div className='title-desayuno'>
        <h2>Contáctanos</h2>
        <Link 
        to="/Contactanos"
        className='desayuno-button'>Pedidos</Link>        
      </div>
   </div>
 );
    
}
export default Desayunos;