import { createContext, use, useContext, useEffect, useReducer } from 'react'
import shopReducer, { initialState } from './ShopReducer'


export const ShopContext = createContext(initialState);



export const ShopProvider = ({ children })=>{

    const [state, dispatch] = useReducer(shopReducer, initialState)

    useEffect(()=>{

    localStorage.setItem(
        "cart_Items",
        JSON.stringify({
            total: state.total,
            products: state.products
        })
    );

},[state]);

      //calculate total
    const calculateTotalPrice = (products) =>{
        let total = 0
        products.forEach((product) =>{
            total += product.price * product.quantity; 
        });

        dispatch({
            type: "CALCULATE-TOTAL-PRICE",
            payload : {
                total,
            } 
        })
    }

    const addToCart = (product) =>{

        const productIndex = state.products.findIndex((p)=> p.id === product.id)

        let updatedProduct = [...state.products]

        if(productIndex !== -1 ){
           updatedProduct[productIndex] = {
            ...updatedProduct[productIndex],
            quantity: updatedProduct[productIndex].quantity + 1
           } ;
        } else {
            updatedProduct = [
                ...updatedProduct,
                {
                    ...product,
                    quantity: 1, 
                }
            ]
        }
        //TODO calculate function and update state
        calculateTotalPrice(updatedProduct)

        dispatch({
            type: "ADD-TO-CART",
            payload: {
                products: updatedProduct
            },
        })

    }

  
    //updated
    const updateProductQuantity = (product, newQuantity) =>{
   const productIndex = state.products.findIndex((p)=> p.id === product.id)

   let updatedProduct = [...state.products];
   
   if(newQuantity < 0 ){
    updatedProduct = updatedProduct.filter((pr) => pr.id !== product.id)
   }else{
    updatedProduct[productIndex] = {
        ...updatedProduct[productIndex],
        quantity: newQuantity 
    }
   }

   calculateTotalPrice(updatedProduct)
   dispatch({
    type: "UPDATE-PRODUCT-QUANTITY",
    payload: {
        products: updatedProduct, 
    }
   })



    }

//remove one item
const removeFromCart = (product) =>{
 const updatedProduct = state.products.filter((pro) => pro.id !== product.id)


calculateTotalPrice(updatedProduct)
dispatch({
    type: "REMOVE-FROM-CART",
    payload: {
        products: updatedProduct,
    }
})

}

//clear cart
const clearCart = () =>{
    dispatch({
        type: "CLEAR-CART",
        payload: {},
    })
}

const values = {
    products: state.products,
    total: state.total,
    addToCart,
    updateProductQuantity,
    removeFromCart,
    clearCart
}

return <ShopContext.Provider value={values}>{children}</ShopContext.Provider>

}



const useShop =() =>{
const context  = useContext(ShopContext)

if(context === undefined){
    throw new Error('context must be inside shop xonext') 
}

return context

}

export default useShop;