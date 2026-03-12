import CartItem from "./cartitem";


export default function Cart({cart}){
    return (<div>
        <h1>
            cart
        </h1>
        {cart.map(item => (
        <CartItem key={item.id} item={item} updateQuantity={updateQuantity} />
      ))}
    </div>
    );
}