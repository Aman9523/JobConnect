jest.mock("../models/User", () => ({
    findOne: jest.fn(),
    create: jest.fn()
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

    test("Registration should reject missing required fields", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                email: "newuser@test.com"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "Name, email and password are required."
        );
    });

    test("Registration should reject an invalid role", async () => {
        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "Test User",
                email: "testuser@example.com",
                password: "TestPassword123",
                role: "admin"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("Invalid registration role.");
    });

    test("Login should reject missing credentials", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "testuser@example.com"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe(
            "Email and password are required."
        );
    });

    test("Login should succeed with valid credentials", async () => {
        const mockUser = {
            _id: "507f1f77bcf86cd799439011",
            name: "Test User",
            email: "testuser@example.com",
            role: "candidate",
            comparePassword: jest.fn().mockResolvedValue(true)
        };

        User.findOne.mockReturnValue({
            select: jest.fn().mockResolvedValue(mockUser)
        });

        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "testuser@example.com",
                password: "TestPassword123"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Login successful!");
        expect(response.body.token).toBeDefined();
        expect(response.body.user.email).toBe("testuser@example.com");
    });

    test("Registration should succeed with valid details", async () => {
        const mockUser = {
            _id: "507f1f77bcf86cd799439012",
            name: "New Test User",
            email: "newuser@test.com",
            role: "candidate"
        };

        User.findOne.mockResolvedValue(null);
        User.create.mockResolvedValue(mockUser);

        const response = await request(app)
            .post("/api/auth/register")
            .send({
                name: "New Test User",
                email: "newuser@test.com",
                password: "TestPassword123",
                role: "candidate"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Registration successful!");
        expect(response.body.token).toBeDefined();
        expect(response.body.user.email).toBe("newuser@test.com");
    });

});