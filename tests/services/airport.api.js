const {request} = require('@playwright/test');

class AirportAPI {
    constructor(requestContext) {
        this.requestContext = requestContext;
        this.baseUrl = 'https://airportgap.com/api';
    }

    async getAllAirports() {
        return await this.requestContext.get(`${this.baseUrl}/airports`);
    }

    async getAllAirportsDistance(from, to) {
        return await this.requestContext.post(`${this.baseUrl}/airports/distance`, {
            data: {from: from, to: to}
        });
    }

    async getAirlineById(id) {
        return await this.requestContext.get(`${this.baseUrl}/airlines/${id}`);
    }

    async getAllPassengers(page = 0, size = 10) {
        const params = new URLSearchParams({page: page.toString(), size: size.toString()});
        return await this.requestContext.get(`${this.baseUrl}/passenger?${params.toString()}`);
    }

    async getPassengerById(id) {
        return await this.requestContext.get(`${this.baseUrl}/passenger/${id}`);
    }

    async createPassenger(passengerData) {
        return await this.requestContext.post(`${this.baseUrl}/passenger`, {
            data: passengerData
        });
    }

    async updatePassenger(id, passengerData) {
        return await this.requestContext.put(`${this.baseUrl}/passenger/${id}`, {
            data: passengerData
        });
    }

    async deletePassenger(id) {
        return await this.requestContext.delete(`${this.baseUrl}/passenger/${id}`);
    }
}

module.exports = AirportAPI;


