import { expect } from 'chai';
import {
    createBooking,
    getBookingById,
    updateBooking,
    deleteBooking
} from '../api/booking.api.js';
import { createToken } from '../api/auth.api.js';
import { generateBookingData } from '../data/booking.data.js';
import { validCredentials } from '../data/auth.data.js';

describe('Booking API', () => {
    let token;
    let bookingId;

    before(async () => {
        const response = await createToken(validCredentials);

        expect(response.status).to.equal(200);

        const body = await response.json();

        expect(body.token).to.be.a('string').and.not.be.empty;

        token = body.token;
    });

    beforeEach(() => {
        bookingId = undefined;
    });

    afterEach(async () => {
        if (bookingId !== undefined) {
            const response = await deleteBooking(bookingId, token);

            expect(response.status).to.equal(201);

            bookingId = undefined;
        } 
    });

    it('should create a booking with valid data', async () => {
        const bookingData = generateBookingData();

        const response = await createBooking(bookingData);

        expect(response.status).to.equal(200);
        expect(response.headers.get('content-type')).to.include('application/json');

        const body = await response.json();

        expect(body.bookingid).to.be.a('number');
        expect(Number.isInteger(body.bookingid)).to.be.true;
        expect(body.bookingid).to.be.greaterThan(0);

        bookingId = body.bookingid;

        expect(body.booking).to.be.an('object');
        expect(body.booking).to.deep.equal(bookingData);
    });

    describe('Existing Booking', () => {
        let bookingData;

        beforeEach(async () => {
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

        it('should update a booking with valid data', async () => {
            const updatedBookingData = {
                ...generateBookingData(),
                depositpaid: !bookingData.depositpaid
            };

            const response = await updateBooking(
                bookingId,
                updatedBookingData,
                token
            );

            expect(response.status).to.equal(200);
            expect(response.headers.get('content-type')).to.include('application/json');

            const body = await response.json();

            expect(body).to.be.an('object');
            expect(body).to.deep.equal(updatedBookingData);

            const getResponse = await getBookingById(bookingId);

            expect(getResponse.status).to.equal(200);
            expect(getResponse.headers.get('content-type')).to.include('application/json');

            const updatedBody = await getResponse.json();

            expect(updatedBody).to.deep.equal(updatedBookingData);
        });

        it('should delete an existing booking', async () => {
            const response = await deleteBooking(bookingId, token);

            expect(response.status).to.equal(201);

            bookingId = undefined;

            expect(response.headers.get('content-type')).to.include('text/plain');

            const body = await response.text();

            expect(body).to.equal('Created');
        });

        it('should return 404 for a deleted booking', async () => {
            const deletedBookingId = bookingId;

            const deleteResponse = await deleteBooking(bookingId, token);

            expect(deleteResponse.status).to.equal(201);

            bookingId = undefined;

            const response = await getBookingById(deletedBookingId);

            expect(response.status).to.equal(404);
            expect(response.headers.get('content-type')).to.include('text/plain');

            const body = await response.text();

            expect(body).to.equal('Not Found');
        });
    });
});