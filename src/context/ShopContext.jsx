import { createContext, useContext, useEffect, useMemo, useState } from 'react';
const ShopContext = createContext(null);
export function ShopProvider({children}) {
 const [cart,setCart]=useState(()=>JSON.parse(localStorage.getItem('anaj-cart')||'[]'));
 const [wishlist,setWishlist]=useState(()=>JSON.parse(localStorage.getItem('anaj-wishlist')||'[]'));
 useEffect(()=>localStorage.setItem('anaj-cart',JSON.stringify(cart)),[cart]);
 useEffect(()=>localStorage.setItem('anaj-wishlist',JSON.stringify(wishlist)),[wishlist]);
 const add=(product,size,color,quantity=1)=>setCart(items=>{const key=`${product.id}-${size}-${color}`;const old=items.find(i=>i.key===key);return old?items.map(i=>i.key===key?{...i,quantity:i.quantity+quantity}:i):[...items,{key,product,size,color,quantity}]});
 const change=(key,delta)=>setCart(items=>items.map(i=>i.key===key?{...i,quantity:Math.max(1,i.quantity+delta)}:i));
 const remove=key=>setCart(items=>items.filter(i=>i.key!==key));
 const toggle=id=>setWishlist(list=>list.includes(id)?list.filter(x=>x!==id):[...list,id]);
 const count=cart.reduce((n,i)=>n+i.quantity,0),subtotal=cart.reduce((n,i)=>n+i.product.price*i.quantity,0);
 const value=useMemo(()=>({cart,wishlist,add,change,remove,toggle,count,subtotal}),[cart,wishlist,count,subtotal]);
 return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}
export const useShop=()=>useContext(ShopContext);
