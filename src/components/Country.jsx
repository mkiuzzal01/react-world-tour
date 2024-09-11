import { useState } from 'react';
import './Country.css'

const Country = ({country,visitedCountriesHandlar}) => {
    const {name,flags,population,area,cca3} = country

    return <div className="country"></div>;
};

export default Country;