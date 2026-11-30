import { Link } from "react-router-dom";



export const SalesExpress = () => {
    return (
        
        
        <div className="directory">
            <h2>Експрес продаж</h2>
            <div className="links">
            <Link className="inactive" to='/main'>Головна</Link>
                <img style={{ width: '10px' }} src="https://cdn3.iconfinder.com/data/icons/arrow-outline-8/32/right_2-512.png" alt="" />
                <a href="#">Експрес продаж</a>
            </div>
            <div className="blocks">
               
            </div>
        </div>
       
    )
}