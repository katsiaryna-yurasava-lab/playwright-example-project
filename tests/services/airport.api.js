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
}

module.exports = AirportAPI;