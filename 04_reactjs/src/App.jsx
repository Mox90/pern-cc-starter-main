import Car from "./components/Car.jsx";
import {useEffect, useState} from "react";

const App = () => {
    const[cars, setCars] = useState([])

    useEffect(() => {
        fetch('api/v1/cars')
            .then(res => res.json())
            .then(cars => setCars(cars))
            .catch(err => console.log(err))
    },[])

    return (
        <main>
            <h1>Car App</h1>

            <ul>
                {cars.map(car => <Car key={car.id} {...car}/>)}
            </ul>
        </main>
    )
}

export default App
