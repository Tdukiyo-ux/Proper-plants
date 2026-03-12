import { useState } from "react";
import { PLANTS } from "./data";
import PlantList from "./components/plants/plantlist";
import Cart from "./components/cart/cart";

export default function App() {
const [cart, setCart] = useState([])

//array.find(callbackFn(element, index, array))
function addToCart(plant) {
  const alreadyInCart = cart.find(item => item.id === plant.id)

  if(alreadyInCart) {
    setCart(cart.map(item => item.id === plant.id
      ? {...item, quantity: item.quantity + 1}
      : item
    ));
  } else {
    setCart([...cart, {plant, quantity: 1}])
  }
}
// condition ? valueIfTrue : valueIfFalse
function updateQuantity(id, amount){
  setCart(
    cart
    .map(item => item.id === id ? {...item, quantity: item.quantity + amount} : item)
  );
}

return (
  <div>
    <h1>Proper PLants</h1>
    <PlantList plants={PLANTS} addToCart={addToCart} />
    <Cart cart={cart} updateQuantity={updateQuantity} />
  </div>
);

}


