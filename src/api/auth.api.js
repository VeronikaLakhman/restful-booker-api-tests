import { BASE_URL } from '../config/config.js';

export async function createToken(credentials) {
    return await fetch(`${BASE_URL}/auth`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(credentials)
    });
}