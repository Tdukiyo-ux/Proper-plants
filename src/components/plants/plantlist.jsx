import PlantCard from "./plantcard";

export default function PLantList({ plants, addToCart}){
    return (
        <div>
            <h2>Plants</h2>
            <div>
                {plants.map(plant => (
                    <PlantCard key={plant.id} plant={plant} addToCart={addToCart} />
                ))}
            </div>
        </div>
    )
}

