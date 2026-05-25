import './Pedidos.css'
import RedesImg from '../../assets/images/Contactanos.png';
import QrImg from '../../assets/images/qr-code-cafeteria.png';
function Contactanos(){
    return (
        <div>
            <h1>Realiza Tus Pedidos</h1>
          <img src={RedesImg} 
            alt="redes-img" 
            className='redes-img'/>  
            <h2>Via WhatsApp</h2> 
            <h3><dir> +52 764 105 9688 </dir></h3>
            <h3><dir> +52 764 114 8259</dir></h3>
            <h2><dir>O escanea el codigo QR</dir> </h2>
            <img src={QrImg} 
            alt="QR-img"
            className='qr-img' />

            <div>
                <h3>Vicitanos En:</h3>
                <p><li>El Centro del jardin de Canaditas</li> 
                   <li>Horario de 9:00 am - 9:00 pm de lunes a viernes</li> 
                   <li>Sabado y Domingo de 4:00 pm - 11:00 pm</li>
                </p>
            </div>
            <div>
                <h1><dir>¡Te esperamos!</dir></h1>
            </div>

        </div>
    )
}
export default Contactanos;