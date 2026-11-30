import React from "react";
import { Link } from "react-router-dom";
 
export const Navigation = () => {
    const [isOpen, setIsOpen] = React.useState(false)
    const changeOpen = () => {
        setIsOpen(!isOpen)

    }
    // console.log("openn" + isOpen)
    return (
        <>

            <nav className="nav_bar">


                <div onClick={changeOpen} className={isOpen ? "hamburger is-active" : "hamburger"} id="hamburger-1">
                    <span className="line"></span>
                    <span className="line"></span>
                    <span className="line"></span>
                </div>


                <div className={isOpen ? "menu unhid" : "menu"} >
                    <Link onClick={changeOpen} to='/main'>Головна</Link>
                    <Link onClick={changeOpen} to='/directories'>Довідник</Link>
                    <Link onClick={changeOpen} to='/directories/countries'>Країни</Link>
                    <Link onClick={changeOpen} to='/directories/cities'>Міста</Link>
                    <Link onClick={changeOpen} to='/sales'>Продажі</Link>
                    <Link onClick={changeOpen} to='/express_sales'>Експрес продаж</Link>
                    <Link onClick={changeOpen} to='/products'>Товари</Link>
                    <Link onClick={changeOpen} to='/chat'>Чат</Link>


                </div>
                <div className={isOpen ? "back_grey unhid" : "back_grey"}></div>


                <div className="nav_wrap">
                    <Link to='/main'><img src="https://cdn3.iconfinder.com/data/icons/glypho-free/64/home-512.png" alt="" />Головна</Link>
                    <Link to='/directories'><img src="https://cdn0.iconfinder.com/data/icons/font-awesome-solid-vol-1/512/compass-512.png" alt="" />Довідник</Link>
                    <Link to='/sales'><img src="https://cdn3.iconfinder.com/data/icons/free-business-chart-pack-filled/2253/pie_chart_piece-512.png" alt="" />Продажі</Link>
                    <Link to='/express_sales'><img src="https://cdn4.iconfinder.com/data/icons/tag-price-sale-label-offer-discount-coupon/512/tag_price_sale_label_offer_discount_coupon_9-2-512.png" alt="" />Експрес продаж</Link>
                    <Link to='/products'><img src="https://cdn4.iconfinder.com/data/icons/business-solid-the-capitalism/64/Product_exchange_money-512.png" alt="" />Товари</Link>
                    <Link to='/chat'><img src="https://cdn0.iconfinder.com/data/icons/picons-social/57/66-wechat-512.png" alt="" />Чат</Link>

                </div>

            </nav >
                

            <div>
                
            </div>

        </>
    )
}


