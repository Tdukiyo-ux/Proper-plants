export default function PlantCard({ plant, addToCart}) {
    return (
        <div>
            <div>{plant.image}</div>
            <h3>{plant.name}</h3>
            <button onClick={() => addToCart(plant)}>Add To Cart</button>
        </div>
    )
}
// App → PlantList → PlantCard