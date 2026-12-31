jest.mock("../models/User", () => ({
    findOne: jest.fn()
}));

const request = require("supertest");
const User = require("../models/User");
const app = require("../server");

describe("JobConnect API", () => {

    test("GET / should return the welcome message", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.body).toEqual({
            success: true,
            message: "Welcome to JobConnect API!"
        });
    });

    test("Protected profile route should reject requests without a token", async () => {
        const response = await request(app).get("/api/auth/profile");

        expect(response.statusCode).toBe(401);
    });

    test("Login should reject invalid credentials", async () => {
        User.findOne.mockReturnValue({
            select: jest.fn().mockResolvedValue(null)
        });

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "invaliduser@test.com",
                password: "WrongPassword123"
            });

        expect(response.statusCode).toBe(401);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("Invalid email or password.");
    });

});