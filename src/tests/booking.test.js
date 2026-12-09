import { expect } from 'chai';
import { createBooking } from '../api/booking.api.js';
import { generateBookingData } from '../data/booking.data.js';

describe('Booking API', () => {

    it('should create a booking with valid data', async () => {
        const bookingData = generateBookingData();

        const response = await createBooking(bookingData);

        expect(response.status).to.equal(200);
        expect(response.headers.get('content-type')).to.include('application/json');

        const body = await response.json();

        expect(body.bookingid).to.be.a('number');
        expect(Number.isInteger(body.bookingid)).to.be.true;
        expect(body.bookingid).to.be.greaterThan(0);

        expect(body.booking).to.be.an('object');
        expect(body.booking).to.deep.equal(bookingData);
    });

});