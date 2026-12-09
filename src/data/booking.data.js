import { faker } from '@faker-js/faker';

export function generateBookingData() {
    return {
        firstname: faker.person.firstName(),
        lastname: faker.person.lastName(),
        totalprice: faker.number.int({ min: 100, max: 1000 }),
        depositpaid: faker.datatype.boolean(),
        bookingdates: {
            checkin: '2027-01-01',
            checkout: '2027-01-10'
        },
        additionalneeds: faker.helpers.arrayElement([
            'Breakfast',
            'Lunch',
            'Dinner'
        ])
    };
}