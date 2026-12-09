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

export async function getBookingById(bookingId) {
    return await fetch(`${BASE_URL}/booking/${bookingId}`, {
        method: 'GET',
        headers: {
            'Accept': 'application/json'
        }
    });
}

export async function updateBooking(bookingId, bookingData, token) {
    return await fetch(`${BASE_URL}/booking/${bookingId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'Cookie': `token=${token}`
        },
        body: JSON.stringify(bookingData)
    });
}

export async function deleteBooking(bookingId, token) {
    return await fetch(`${BASE_URL}/booking/${bookingId}`, {
        method: 'DELETE',
        headers: {
            'Cookie': `token=${token}`
        }
    });
}