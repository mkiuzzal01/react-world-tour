import { useState } from 'react';
import './Country.css'

const Country = ({country,visitedCountriesHandlar}) => {
    const {name,flags,population,area,cca3} = country

    const [Visited,setVisite] = useState(false);

    // const clickHandelar = ()=>{
    //     setVisite(!Visited);
    // }

    // this is element its dynamically rendering
    return (
        <div className="country">
        </div>
    );
};

export default Country;