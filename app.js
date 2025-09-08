require('dotenv').config()
const express = require('express')
const path = require('path')
const app = express()
// TODO: import the getCityInfo and getJobs functions from util.js

const { getCityInfo, getJobs } = require('./util');

// TODO: Statically serve the public folder

app.use(express.static(path.join(__dirname, 'public')));

// TODO: declare the GET route /api/city/:city
// This endpoint should call getCityInfo and getJobs and return
// the result as JSON.
// The returned JSON object should have two keys:
// cityInfo (with value of the getCityInfo function)
// jobs (with value of the getJobs function)
// If no city info or jobs are found,
// the endpoint should return a 404 status

app.get('/api/city/:city', async (req, res) => {
    const city = req.params.city;

    try {
        const [cityInfo, jobs] = await Promise.all([
            getCityInfo(city),
            getJobs(city)
        ]);

        const hasCityInfo = !!cityInfo;
        const hasJobs = Array.isArray(jobs) && jobs.length > 0;

        if (!hasCityInfo && !hasJobs) {
            return res.status(404).json({ error: 'City info or jobs not found'});
        }

        res.status(200).json({
            cityInfo: hasCityInfo ? cityInfo : false,
            jobs: hasJobs ? jobs : false
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error'});
    }
});

module.exports = app
