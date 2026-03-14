import React, { useState } from 'react';
import "./Country.css";

const Country = ({countryData, handleVisitedCountries}) => {
    const [countryName, countryFlagPng, countryFlagAlt, countryPopulation, countriesArea] = [countryData?.name?.common, countryData?.flags?.flags?.png, countryData?.flags?.flags?.alt, countryData?.population?.population, countryData?.area?.area];

    
    const [visited, setVisited] = useState(false);

    const handleVisited = () => {
        // if (visited) {
        // setVisited(false)
        // }
        // else {
        //     setVisited(true)
        // }


        // setVisited(visited ? false : true)

        setVisited(!visited);
        handleVisitedCountries(countryData);
    }
    
    return (
        <div className={`countryCard ${visited && 'countryCard-visited'}`}>
            <img src={countryFlagPng} alt={countryFlagAlt} />
            <h3>Name: {countryName}</h3>
            <p>Population: {countryPopulation}</p>
            <p>Area: {countriesArea} {countryData.area.area > 300000 ? "Big Country" : "Small Country"}</p>
            <button onClick={handleVisited}>{visited ? "Visited":"Not Visited"}</button>
        </div>
    );
};

export default Country;