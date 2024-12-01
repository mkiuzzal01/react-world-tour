import { useEffect } from "react";
import { useState } from "react";
import Country from "../Country";
import './Countries.css'


const Countries = () => {
    const [Countries,setCountries] = useState([])
    const [visitedCountries,setVisitedCountries] = useState([]);

    const visitedCountriesHandlar = country =>{
        const newCountries = [...visitedCountries,country];
        setVisitedCountries(newCountries);
    }

    return <div></div>;
};

export default Countries;