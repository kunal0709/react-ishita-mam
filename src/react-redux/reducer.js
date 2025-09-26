   import React from 'react'
import { addtocart, removerfromcart } from './constants';
import initialState from './initalState';
   
   function reducer(state =initialState,action){
     switch(action.type){
        case  addtocart: return{
          ...state ,
         cartCount:state.cartCount+1,
           cartPrice:state.cartPrice+action.payload.price,
          cartProduct:[...state.cartProduct, action.payload.productName,{
            name:action.payload.productName,
            price:action .payload.price
          }],
            
        }
        case removerfromcart    : return{
          ...state,
          cartCount:state.cartCount-1,
          cartPrice:state.cartPrice-action.payload.price,
          cartProduct:state.cartProduct.filter((item)=> item.cartProduct !==action.payload.productName)
        }
         default :return state;
     }
    }
   export default reducer
   