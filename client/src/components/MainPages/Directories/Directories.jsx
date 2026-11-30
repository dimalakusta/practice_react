
import { Link } from "react-router-dom";

const DirectoryBlock = ({ icon, title, link }) => {
    return (
        <div className="direct_bl">
            <Link to={link}>
            <img src={icon} alt="" />
                {title}
            </Link>
            
        </div>
    )
}

export const Directories = () => {
    return (

            
        
        <div className="directory">
            <h2>Довідники</h2>
            <div className="links">
            <Link className="inactive" to='/main'>Головна</Link>
                <img style={{ width: '10px' }} src="https://cdn3.iconfinder.com/data/icons/arrow-outline-8/32/right_2-512.png" alt="" />
                <a href="#">Довідники</a>
            </div>
            <div className="blocks">
                <DirectoryBlock link={'/directories/countries'} title={"Країни"} icon={"https://cdn3.iconfinder.com/data/icons/internet-and-web-4/78/internt_web_technology-01-512.png"}></DirectoryBlock>

                <DirectoryBlock link={'/directories/cities'} title={"Міста"} icon={"https://cdn2.iconfinder.com/data/icons/boxicons-solid-vol-1/24/bxs-city-512.png"}></DirectoryBlock>
                
                <DirectoryBlock title={"Зупинки"} icon={"https://cdn0.iconfinder.com/data/icons/elasto-online-store/26/00-ELASTOFONT-STORE-READY_map-maker3-512.png"}></DirectoryBlock>
                <DirectoryBlock title={"Валюти"} icon={"https://cdn1.iconfinder.com/data/icons/bootstrap-vol-2/16/currency-dollar-512.png"}></DirectoryBlock>
                <DirectoryBlock title={"Тарифи"} icon={"https://cdn0.iconfinder.com/data/icons/heroicons-ui/24/icon-currency-dollar-512.png"}></DirectoryBlock>
                <DirectoryBlock title={"Тарифи на пальне"} icon={"https://cdn0.iconfinder.com/data/icons/heroicons-ui/24/icon-currency-dollar-512.png"}></DirectoryBlock>
            </div>
        </div>

    )
}