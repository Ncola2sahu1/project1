const axios = require("axios");

async function getRoute(start, destination) {

    try {

        const geo1 = await axios.get(

            `https://api.openrouteservice.org/geocode/search?api_key=${process.env.ORS_API_KEY}&text=${encodeURIComponent(start)}`

        );

        const geo2 = await axios.get(

            `https://api.openrouteservice.org/geocode/search?api_key=${process.env.ORS_API_KEY}&text=${encodeURIComponent(destination)}`

        );

        const startCoords = geo1.data.features[0].geometry.coordinates;

        const endCoords = geo2.data.features[0].geometry.coordinates;

        const route = await axios.post(

            "https://api.openrouteservice.org/v2/directions/driving-car",

            {

                coordinates: [

                    startCoords,

                    endCoords

                ]

            },

            {

                headers: {

                    Authorization: process.env.ORS_API_KEY,

                    "Content-Type": "application/json"

                }

            }

        );

        const summary = route.data.routes[0].summary;

        return {

            distance: (summary.distance / 1000).toFixed(1),

            duration: Math.round(summary.duration / 60)

        };

    }

    catch (err) {

        console.log(err.response?.data || err.message);

        throw new Error("Unable to fetch route.");

    }

}

module.exports = {

    getRoute

};