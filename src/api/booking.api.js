import { BASE_URL } from '../config/config.js';

export async function createBooking(bookingData) {
    return await fetch(`${BASE_URL}/booking`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(bookingData)
    });
}