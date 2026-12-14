
const express = require("express");

const app = express();

app.use(express.json());

// Temporary Users Database
let users = [
    { id: 1, name: "Shubham", email: "shubham@gmail.com" },
    { id: 2, name: "Rahul", email: "rahul@gmail.com" }
];

// HOME ROUTE
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to User Management REST API!"
    });
});

// GET ALL USERS
app.get("/api/users", (req, res) => {
    res.status(200).json({
        success: true,
        data: users
    });
});

// GET USER BY ID
app.get("/api/users/:id", (req, res) => {

    const user = users.find(
        u => u.id === parseInt(req.params.id)
    );

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    res.status(200).json({
        success: true,
        data: user
    });
});


// CREATE NEW USER (POST)
app.post("/api/users", (req, res) => {

    const { name, email } = req.body;

    // Validation
    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: "Name and Email are required"
        });
    }

    // Check Duplicate Email
    const existingUser = users.find(
        user => user.email === email
    );

    if (existingUser) {
        return res.status(409).json({
            success: false,
            message: "Email already exists"
        });
    }

    // Create New User
    const newUser = {
        id: users.length > 0
            ? Math.max(...users.map(user => user.id)) + 1
            : 1,
        name,
        email
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        message: "User created successfully",
        data: newUser
    });

});


// UPDATE USER (PUT)
app.put("/api/users/:id", (req, res) => {

    const userId = parseInt(req.params.id);

    const { name, email } = req.body;

    // Find User
    const user = users.find(u => u.id === userId);

    // Check User Exists
    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    // Validate Input
    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: "Name and Email are required"
        });
    }

    // Check Duplicate Email
    const existingUser = users.find(
        u => u.email === email && u.id !== userId
    );

    if (existingUser) {
        return res.status(409).json({
            success: false,
            message: "Email already exists"
        });
    }

    // Update User
    user.name = name;
    user.email = email;

    res.status(200).json({
        success: true,
        message: "User updated successfully",
        data: user
    });

});


// DELETE USER (DELETE)
app.delete("/api/users/:id", (req, res) => {

    const userId = parseInt(req.params.id);

    // Find User Index
    const userIndex = users.findIndex(
        user => user.id === userId
    );

    // Check User Exists
    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    // Delete User
    const deletedUser = users.splice(userIndex, 1);

    res.status(200).json({
        success: true,
        message: "User deleted successfully",
        data: deletedUser[0]
    });

});

// START SERVER
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
