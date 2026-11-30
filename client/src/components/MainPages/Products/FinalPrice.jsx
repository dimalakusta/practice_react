import React, { useEffect } from "react";
import { eventEmmiter } from "../../../EventEmitter";

const DeleteButton = ({ onClick }) => {
    return <div style={{cursor:'pointer'}} onClick={onClick}><img style={{ width: 25,cursor:'pointer' }} src="https://cdn3.iconfinder.com/data/icons/user-interface-169/32/cross-512.png" alt="" /></div>;
};
const EditButton = ({ onClick }) => {
    return <div  onClick={onClick}><img style={{ width: 25,cursor:'pointer'}}  src="https://cdn4.iconfinder.com/data/icons/basic-user-interface-elements/700/edit-change-pencil-512.png" alt="" /></div>;
};

export const FinalPrice = () => {
    const [products, setProducts] = React.useState([]);
    const [indEdit, setIndEdit] = React.useState(null);

    const componentDidMount = () => {
        eventEmmiter.on('Product', (data) => {
            console.log(data); 
            if (data.index >= 0) {
                console.log('editFinalPrice');

                setProducts((prev) => {
                    const newProducts = prev.slice();
                    newProducts[data.index] = {
                        productName: data.product.productName,
                        quantity: data.product.quantity,
                        price: data.product.price,
                    };
                    return newProducts;
                });
                setIndEdit(null)
            } else {
                setProducts((prev) => [
                    ...prev,
                    {
                        productName: data.product.productName,
                        quantity: data.product.quantity,
                        price: data.product.price,
                    },
                ]);
            }
        });
    };

    useEffect(() => {
        componentDidMount();
    }, []);

    const handleDelete = (index) => {
        const newArray = products.filter((item, i) => i !== index);

        setProducts(newArray);
    };

    const handleEdit = (index) => {
        const editProduct = products[index];
        setIndEdit(index)
        // console.log(editProduct);
        eventEmmiter.dispatch('editProduct', { product: editProduct, index: index });
    };

    return (
        <div className="final_price_bl">
            <div className="head_tit_block">
                <p>Назва</p>
                <p>Ціна</p>
                <p>Кількість</p>
               
            </div>

            <div className="main_products">
                {products.map((product, index) => (
                    <div key={index} className="product_list">
                        <span>{product.productName}</span>
                        <span>{product.price}</span>
                        <span>
                            {product.quantity}
                        </span>
                        <span style={{display:"grid", gridTemplateColumns:'repeat(2, 1fr)'}} >
                            {
                                indEdit !== index ? <DeleteButton onClick={() => handleDelete(index)} /> :<DeleteButton/>
                            }
                            {/* <DeleteButton onClick={() => handleDelete(index)} /> */}
                            <EditButton onClick={() => handleEdit(index)} />
                        </span>
                    </div>
                ))}
            </div>

            <div className="final_price">
                <span>Загальна вартість: </span>
                <span>{products.reduce((acc, curr) => acc + curr.quantity * curr.price, 0)}</span>
            </div>
        </div>
    );
};