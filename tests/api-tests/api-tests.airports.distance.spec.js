const {test, expect} = require('@playwright/test');
const AirportAPI = require('../services/airport.api.js');
const airportsData = require('../fixtures/airports.json');

test.describe('API Tests', () => {
    let airportAPI;
    let response;
    let responseData;

    test.beforeAll(async ({request}) => {
        airportAPI = new AirportAPI(request);
        console.log('GET request to the /airports endpoint');
        response = await airportAPI.getAllAirportsDistance('KIX', 'NRT');

        console.log('Verify that the status code is 200');
        expect(response.status()).toBe(200);
        responseData = await response.json();
        console.log(responseData);
    });

    test.describe('Airports API', () => {
        test('Scenario 1: Verify Airport Count', async () => {
            console.log('Verify that the calculated distance is greater than 400 km');
            expect(responseData?.data?.attributes?.kilometers, 'Distance should be > 400')
                .toBeGreaterThan(400);
        });
    });

});

