import assert from 'node:assert/strict';
import { test } from 'node:test';
import jwt from 'jsonwebtoken';
import { requireAuth } from '../middleware/auth.js';

process.env.JWT_SECRET = 'test-secret-with-more-than-32-bytes';

function createResponse() {
    return {
        statusCode: null,
        body: null,
        status(statusCode) {
            this.statusCode = statusCode;
            return this;
        },
        json(body) {
            this.body = body;
            return this;
        },
    };
}

function runMiddleware(token) {
    const req = {
        get(name) {
            return name === 'authorization' && token ? `Bearer ${token}` : undefined;
        },
    };
    const res = createResponse();
    let nextCalled = false;

    requireAuth(req, res, () => {
        nextCalled = true;
    });

    return { req, res, nextCalled };
}

test('rejects requests without a bearer token', () => {
    const { res, nextCalled } = runMiddleware(null);

    assert.equal(res.statusCode, 401);
    assert.equal(nextCalled, false);
});

test('attaches the authenticated user id for a valid token', () => {
    const token = jwt.sign({}, process.env.JWT_SECRET, {
        subject: '507f1f77bcf86cd799439011',
        expiresIn: '1m',
    });
    const { req, nextCalled } = runMiddleware(token);

    assert.equal(req.userId, '507f1f77bcf86cd799439011');
    assert.equal(nextCalled, true);
});

test('rejects expired bearer tokens', () => {
    const token = jwt.sign({}, process.env.JWT_SECRET, {
        subject: '507f1f77bcf86cd799439011',
        expiresIn: '-1s',
    });
    const { res, nextCalled } = runMiddleware(token);

    assert.equal(res.statusCode, 401);
    assert.equal(nextCalled, false);
});
