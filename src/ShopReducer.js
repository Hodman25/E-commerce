export const initialState = JSON.parse(localStorage.getItem("cart_Items")) || {
    products: [],
    total: 0
};

const ShopReducer = (state, action)=>{

const { type, payload } = action

switch (type){

    case 'ADD-TO-CART':
        return {
            ...state,
            products: payload.products
        };
        case 'UPDATE-PRODUCT-QUANTITY':
            return {
                ...state,
                products: payload.products
            };

            case 'REMOVE-FROM-CART':
                return {
                    ...state,
                    products: payload.products
                };

                case 'CALCULATE-TOTAL-PRICE':
                    return {
                        ...state,
                        total: payload.total
                    };

                    case 'CLEAR-CART':
                        return initialState;

                        default:
                            throw new Error("unknown reducer action")

                        

}

};

export default ShopReducer;