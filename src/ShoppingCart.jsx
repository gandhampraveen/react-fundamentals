import {useState} from "react";
export const ShoppingCart=()=>{
    return(
        <div>
            <ProductCard/>
            <CartSummary/>
        </div>
    )
}
export const ProductCard=()=>{
    const[quantity,setQuantity]=useState(0);
    return(
        <div>
            <h3>react course</h3>
            <p>Quantity: {quantity}</p>
            <p>quantity: {quantity}</p>
            <button onClick={()=>setQuantity(quantity+1)}>Add to Cart</button>
        </div>
    )
}
export const CartSummary=()=>{
    return(
        <div>
            <h3>cartsummary</h3>
            <p>total items: 0</p>
            <p>total price: $0</p>
        </div>
    )
};