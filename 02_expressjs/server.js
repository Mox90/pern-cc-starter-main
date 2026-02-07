import express from 'express';

const app = express();
const PORT = 3000;

const router = express.Router();

app.use(express.json());

app.use((req, res, next) => {
    const timestamp = new Date().toISOString()

    console.log(`${timestamp} ${req.method} ${req.url}`)

    next()
})

let cars = [
    {id: 1, make: 'Toyota', model: 'Camry', year: 2022, price: 28000},
    {id: 2, make: 'Tesla', model: 'Model S', year: 2023, price: 25000},
    {id: 3, make: 'Ford', model: 'F-150', year: 2021, price: 35000}
]

app.get('/', (req, res) => {
    res.send('Hello from Car API!')
})

router.get('/', (req, res) => {
    res.json(cars)
})

router.post('/', (req, res) => {
    //const car = req.body
    const { make, model, year, price } = req.body
    if(!make || !model || !year || !price){
        return res.status(400).json({error: 'Please provide make, model, year, and price'})
    }
    const car = {
        id: cars.length + 1,
        make,
        model,
        year: Number(year),
        price: Number(price)
    }

    cars.push(car)
    res.status(201).json(car)
})

router.put('/:id', (req, res) => {
    const carId = parseInt(req.params.id)
    const carIndex = cars.findIndex(car => car.id === carId)

    if(carIndex === -1){
        return res.status(404).json({error: 'Car not found'})
    }

    const { make, model, year, price } = req.body

    if (make) cars[carIndex].make = make
    if (model) cars[carIndex].model = model
    if (year ) cars[carIndex].year = Number(year)
    if (price) cars[carIndex].price = Number(price)

    res.json(cars[carIndex])
})

router.delete('/:id', (req, res) => {
    const carId = parseInt(req.params.id)
    const carIndex = cars.findIndex(car => car.id === carId)

    if(carIndex === -1){
        return res.status(404).json({error: 'Car not found'})
    }
    
    const deleted = cars.splice(carIndex, 1)[0]
    res.json({message: 'Car deleted', car: deleted})
})

router.get('/:id', (req, res) => {
    const carId = parseInt(req.params.id)
    const car = cars.find(car => car.id === carId)

    if(!car){
        return res.status(404).json({error: 'Car not found'})
    }

    res.json(car)
})

app.use(`/api/v1/cars`,router)

app.listen(PORT, () => console.log(`Server is running on port http://localhost:${PORT}`))