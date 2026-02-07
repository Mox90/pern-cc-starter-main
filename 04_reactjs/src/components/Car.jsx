import React from 'react'

const Car = ({make, model, year, price}) => {
    return (
        <li>
            <p>{make}</p>
            <p>{model}</p>
            <p>{year}</p>
            <p>{price}</p>
        </li>

    )
}
export default Car
