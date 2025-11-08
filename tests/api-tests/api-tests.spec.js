const { test, expect } = require('@playwright/test');
const AirportAPI = require('../services/airport.api.js');
const airportsData = require('../fixtures/airports.json');

test.describe('API Tests', () => {
  let airportAPI;

  test.beforeEach(async ({ request }) => {
    airportAPI = new AirportAPI(request);
  });

  test.describe('Airlines API', () => {
    test('should get all airlines', async () => {
      const response = await airportAPI.getAllAirlines();
      
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(Array.isArray(body)).toBe(true);
      expect(body.length).toBeGreaterThan(0);
    });

    test('should get airline by ID', async () => {
      const response = await airportAPI.getAirlineById(1);
      
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body).toHaveProperty('id');
      expect(body).toHaveProperty('name');
    });

    test('should return 404 for non-existent airline', async () => {
      const response = await airportAPI.getAirlineById(99999);
      
      expect(response.status()).toBe(404);
    });
  });

  test.describe('Passengers API', () => {
    test('should get all passengers with pagination', async () => {
      const response = await airportAPI.getAllPassengers(0, 10);
      
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body).toHaveProperty('data');
      expect(Array.isArray(body.data)).toBe(true);
    });

    test('should create a new passenger', async () => {
      const passengerData = {
        name: 'John Doe',
        trips: 250,
        airline: 1
      };

      const response = await airportAPI.createPassenger(passengerData);
      
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body).toHaveProperty('_id');
      expect(body.name).toBe(passengerData.name);
    });

    test('should get passenger by ID', async () => {
      // First create a passenger to get an ID
      const passengerData = {
        name: 'Jane Smith',
        trips: 150,
        airline: 2
      };

      const createResponse = await airportAPI.createPassenger(passengerData);
      const createBody = await createResponse.json();
      const id = createBody._id;
      
      const response = await airportAPI.getPassengerById(id);
      
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body).toHaveProperty('_id', id);
      expect(body.name).toBe(passengerData.name);
    });

    test('should update passenger', async () => {
      // First create a passenger
      const passengerData = {
        name: 'Bob Johnson',
        trips: 100,
        airline: 3
      };

      const createResponse = await airportAPI.createPassenger(passengerData);
      const createBody = await createResponse.json();
      const id = createBody._id;
      
      const updatedData = {
        name: 'Bob Johnson Updated',
        trips: 200,
        airline: 3
      };

      const response = await airportAPI.updatePassenger(id, updatedData);
      
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body.name).toBe(updatedData.name);
    });

    test('should delete passenger', async () => {
      // First create a passenger
      const passengerData = {
        name: 'Delete Me',
        trips: 50,
        airline: 1
      };

      const createResponse = await airportAPI.createPassenger(passengerData);
      const createBody = await createResponse.json();
      const id = createBody._id;

      const deleteResponse = await airportAPI.deletePassenger(id);
      
      expect(deleteResponse.status()).toBe(200);

      // Verify passenger is deleted
      const getResponse = await airportAPI.getPassengerById(id);
      expect(getResponse.status()).toBe(404);
    });

    test('should return 404 for non-existent passenger', async () => {
      const response = await airportAPI.getPassengerById('507f1f77bcf86cd799439011');
      
      expect(response.status()).toBe(404);
    });
  });

  test.describe('Fixtures Integration', () => {
    test('should use airports fixture data', () => {
      expect(airportsData.airports).toBeInstanceOf(Array);
      expect(airportsData.airports.length).toBeGreaterThan(0);
      expect(airportsData.airports[0]).toHaveProperty('code');
      expect(airportsData.airports[0]).toHaveProperty('name');
    });
  });
});

