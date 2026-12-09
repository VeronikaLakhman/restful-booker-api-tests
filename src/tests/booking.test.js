import { expect } from 'chai';
import { createBooking, getBookingById } from '../api/booking.api.js';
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

    describe('Existing Booking', () => {
        let bookingData;
        let bookingId;

        beforeEach(async () => {
            bookingId = undefined;
            bookingData = generateBookingData();

            const response = await createBooking(bookingData);

            expect(response.status).to.equal(200);

            const body = await response.json();

            expect(Number.isInteger(body.bookingid)).to.be.true;
            expect(body.bookingid).to.be.greaterThan(0);

            bookingId = body.bookingid;
        });

        it('should get a booking by ID', async () => {
            const response = await getBookingById(bookingId);

            expect(response.status).to.equal(200);
            expect(response.headers.get('content-type')).to.include('application/json');

            const body = await response.json();

            expect(body).to.be.an('object');
            expect(body).to.deep.equal(bookingData);
        });
    });

});