const {test, expect} = require('@playwright/test');
const AirportAPI = require('../services/airport.api.js');
const airportsData = require('../fixtures/airports.json');

test.describe('API Tests', () => {
    let airportAPI;

    /*
    describe('Sauce demo API tests: /airports', () => {
  describe('Sauce demo API tests: /airports/distance', () => {
      it('Scenario 3: Verify Distance Between Airports', () => {
          cy.log('Send a POST request to the endpoint /airports/distance with parameters for the airports KIX and NRT')
          getDistanceBetweenAirports({from: 'KIX', to: 'NRT'}).then(response => {
              cy.log('Verify that the calculated distance between these airports is greater than 400 km')
              expect(response.body.data.attributes.kilometers).to.be.greaterThan(400)
          })
      })
  })
     */

    test.beforeAll(async ({request}) => {
        airportAPI = new AirportAPI(request);
    });

    test.describe('Airports API', () => {
        test('Scenario 1: Verify Airport Count', async () => {

            console.log('GET request to the /airports endpoint');
            const response = await airportAPI.getAllAirports();

            console.log('Verify that the status code is 200');
            expect(response.status()).toBe(200);
            const responseData = await response.json();

            console.log('Verify that response contains array with airports');
            expect(Array.isArray(responseData.data)).toBeTruthy();
            expect(responseData.data.length).toBeGreaterThan(0);

            const EXPECTED_AIRPORT_NUMBER = 30;
            console.log(`Verify that the response contains exactly ${EXPECTED_AIRPORT_NUMBER} airports.`)
            expect(responseData.data.length).toBe(EXPECTED_AIRPORT_NUMBER);
        });

        test('Scenario 2: Verify Specific Airports', async () => {
            console.log('GET request to the /airports endpoint');
            const response = await airportAPI.getAllAirports();

            expect(response.status()).toBe(200);
            const responseData = await response.json();

            console.log('Collect airport names from the response data');
            const names = responseData.data
                .map(item => item?.attributes?.name)
                .filter(Boolean);

            console.log(names);

            console.log('Ensure that there are airport names returned from the response');
            expect(names.length, 'attributes.name should exist for items').toBeGreaterThan(0);

            for (const expectedName of airportsData) {
                console.log(`Verify that the response includes the following airports: ${expectedName}`);
                expect(
                    names.includes(expectedName),
                    `Expected airport "${expectedName}" to be present in response`
                ).toBeTruthy();
            }

        });
    });

});

