const assert = require('assert');
const { expect } = require('chai');

const servr = 'https://reqres.in';
const key   = 'reqres-free-v1';
const type  = 'application/json';
const jobs  = ['healer', 'adventurer', 'marksman', 'mage', 'dark mage', 'hero', 'npc', 'range', 'sniper', 'melee', 'long sword','priest'];       

describe('GET - Get Users', () => {
    it('Get user by page number should return success code and return correct desired data', async () => {
        // preprocessing
        let min = 1;
        let max = 5;
        let page = Math.floor(Math.random() * (max - min + 1)) + min;

        // request
        const response = await fetch(`${servr}/api/users?page=${page}`, {
            method: 'GET',
            headers: {
                'x-api-key': key,
                'Content-Type': type,
            },
        });
        const data = await response.json();

        // assert, response status should be 200
        assert.strictEqual(response.status, 200);
        assert.strictEqual(data.page, page);
    });
});

describe('POST - Create User', () => {
    it('Create user should return success code and return correct data', async () => {
        // preprocessing
        let job  = jobs[Math.floor( Math.random() * jobs.length )];

        // request
        const response = await fetch(`${servr}/api/users`, {
            method: 'POST',
            headers: {
                'x-api-key': key,
                'Content-Type': type,
            },
            body: JSON.stringify({
                name: 'euphi',
                job: job,
            }),
        });
        const data = await response.json();

        // assert, response should be 201
        expect(response.status).to.equal(201);
        expect(data.job).to.include(jobs.find((element) => element == data.job));
    });
});

describe('PATCH - Update User', () => {
    it('Update user should return success code and return correct data', async () => {
        // preprocessing
        let min = 1;
        let max = 10;
        let user = Math.floor(Math.random() * (max - min + 1)) + min;
        let job  = jobs[Math.floor( Math.random() * jobs.length )];

        // request
        const response = await fetch(`${servr}/api/users/${user}`, {
            method: 'PATCH',
            headers: {
                'x-api-key': key,
                'Content-Type': type,
            },
            body: JSON.stringify({
                name: 'euphi',
                job: job,
            }),
        });
        const data = await response.json();

        // assert, response should be 200
        assert.strictEqual(response.status, 200);
        assert.strictEqual(data.job, jobs.find((element) => element == data.job));
    });
});

describe('DELETE - Delete User', () => {
    it('Delete user should return success code', async () => {
        // preprocessing
        let min = 1;
        let max = 5;
        let user = Math.floor(Math.random() * (max - min + 1)) + min;

        // request
        const response = await fetch(`${servr}/api/users/${user}`, {
            method: 'DELETE',
            headers: {
                'x-api-key': key,
                'Content-Type': type,
            },
        });

        // assert, response status should be 204
        expect(response.status).to.equal(204);
    });
});