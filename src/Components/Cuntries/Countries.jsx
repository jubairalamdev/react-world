import React, { use, useState } from 'react';
import Country from '../Country/Country';
import "./Countries.css"

const Countries = ({ countriesPromise }) => {
    const [visitedCountries, setVisitedCountries] = useState([]);

    const handleVisitedCountries = (country) => {
        console.log("did something", country);
        const newVisitedCountry = [...visitedCountries, country];
        setVisitedCountries(newVisitedCountry);
    }

    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
    // console.log(countries);
    
    return (
        <div>
            <h1>In the Countries: {countries.length}</h1>
            <h2>Total Countries Visited: {visitedCountries.length}</h2>
            <ol>
                {
                    visitedCountries.map(country => <li 
                        key={country.cca3.cca3}
                    >{country.name.common}</li>)
                }
            </ol>
            <div className='countryContainer'>
                {
                    countries.map(country => <Country
                        key={country.cca3.cca3}
                        countryData={country}
                        handleVisitedCountries={handleVisitedCountries}
                    ></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;