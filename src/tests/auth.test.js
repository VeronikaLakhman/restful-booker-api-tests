import { expect } from 'chai';
import { createToken } from '../api/auth.api.js';
import { validCredentials } from '../data/auth.data.js';

describe('Authentication API', () => {

    it('should create a token with valid credentials', async () => {
        const response = await createToken(validCredentials);

        expect(response.status).to.equal(200);
        expect(response.headers.get('content-type')).to.include('application/json');

        const body = await response.json();

        expect(body).to.have.property('token');
        expect(body.token).to.be.a('string').and.not.be.empty;
    });

});