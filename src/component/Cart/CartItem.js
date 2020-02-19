import React from 'react'

export default function CartItem({item,value}) {
    const {id,title,img,price,total,count} = item;
    const{increment,decrement,removeItem} = value;
    return (
        <div className="row my-2 text-capitalize text-center text-lightblue border-bottom">
            <div className="col-10 mx-auto col-lg-2">
                <img src={img} style={{width: "7rem", height:"7rem"}} className="image-fluid img-thumbnail" alt="product" />
            </div>
            <div className="col-10 mx-auto col-lg-2">
                <span className="d-lg-none">product :</span>
                {title}
            </div>
            <div className="col-10 mx-auto col-lg-2">
                <span className="d-lg-none">product :</span>
                {price}
            </div>
            <div className="col-10 mx-auto col-lg-2 my-2 my-lg-0">
                <div className="d-flex justify-content-center">
                    <div>
                        <span className="btn btn-black mx-1 inc-dec-btn-border" onClick={()=>{decrement(id)}}>-</span>
                        <span className="btn btn-black mx-1 inc-dec-btn-border" >{count}</span>
                        <span className="btn btn-black mx-1 inc-dec-btn-border" onClick={()=>{increment(id)}}>+</span>
                    </div>
                    
                </div>
            </div>
            <div className="col-10 mx-auto col-lg-2">
                <div className="cart-icon" onClick={()=>{removeItem(id)}}>
                    <i className="fas fa-trash" />
                </div>
            </div>
            <div className="col-10 mx-auto col-lg-2">
                <strong >item total : $ {total}</strong>
            </div>
        </div>
    )
}
