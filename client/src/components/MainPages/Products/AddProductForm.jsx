import React, { useEffect, useState } from "react";

import { eventEmmiter } from "../../../EventEmitter";

const InvalidMessage = () => {
  return (
    <span id="email_error" className="invalid">This field is required.</span>
  )
}

export const AddProductForm = () => {


  const [indexEditProduct, setIndexEditProduct] = useState(null)
  const [product, setProduct] = useState({ productName: '', quantity: '', price: '' });
  const [ErrorInvalidMessage, setErrorInvalidMessage] = useState(null)




  const handleAddProduct = () => {



    if (product.productName === '' || product.quantity === '' || product.price === '') {
      setErrorInvalidMessage(true)
      return
    }

    
    if (indexEditProduct !== null) {
      eventEmmiter.dispatch("Product", { product: product, index: indexEditProduct })
    } else {
      eventEmmiter.dispatch("Product", { product: product })
    }

    // eventEmmiter.dispatch("Product", {product: product})

    setProduct({ productName: '', quantity: '', price: '' });

    setIndexEditProduct(null)


  };


  const editProduct = () => {
    eventEmmiter.on("editProduct", (data) => {
      setIndexEditProduct(data.index)

      setProduct({ productName: data.product.productName, quantity: data.product.quantity, price: data.product.price });

    })
  }
  useEffect(() => {
    editProduct()
  }, [])

  return (
    <div className="form-bl" >
      <div className="form-group">
        <div className="form-label-group">
          <label className="form-label" htmlFor="product_name">Назва товару</label>
        </div>
        <div className="form-control-wrap">
          <input className="form-control" id="product_name" placeholder="Введіть назву товару" type="text" value={product.productName}
            onChange={(e) => setProduct((prev) => ({ ...prev, productName: e.target.value }))} />
          {ErrorInvalidMessage && product.productName === '' ? <InvalidMessage /> : <></>}

          {/* <input value={productName} onChange={handleProductNameChange} type="text" className="form-control" required="" id="product_name" placeholder="Введіть назву товару" /> */}
        </div>
      </div>

      <div className="form-group">
        <div className="form-label-group">
          <label className="form-label" htmlFor="price">Ціна</label>
        </div>
        <div className="form-control-wrap">
          <input className="form-control" type="number" id="price" placeholder="Введіть ціну товару" value={product.price}
            onChange={(e) => setProduct((prev) => ({ ...prev, price: e.target.value }))} />
          {ErrorInvalidMessage && product.price === '' ? <InvalidMessage /> : <></>}

        </div>
      </div>

      <div className="form-group">
        <div className="form-label-group">
          <label className="form-label" htmlFor="quantity">Кількість</label>
        </div>
        <div className="form-control-wrap">
          <input className="form-control" type="number" id="quantity" placeholder="Введіть кількість" value={product.quantity}
            onChange={(e) => setProduct((prev) => ({ ...prev, quantity: e.target.value }))} />
          {ErrorInvalidMessage && product.quantity === '' ? <InvalidMessage /> : <></>}

        </div>
      </div>

      <div className="form-group">

        <button type="submit" className="btn-block" onClick={handleAddProduct} >{indexEditProduct !== null ? 'Редагувати товар' : 'Добавити товар'}</button>
      </div>
    </div>
  )
}