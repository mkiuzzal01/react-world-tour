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

useEffect(()=>{
        fetch('https://restcountries.com/v3.1/all')
        .then(response=>response.json())
        .then(data => setCountries(data))
},[])

    return (
        // display data with element
        <div>
            <h4>Countries: {Countries.length}</h4>
            <h4>Visited-Country: {visitedCountries.length}</h4>
        </div>
    );
};

export default Countries;