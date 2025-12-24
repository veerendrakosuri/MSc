const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

let students = [];
let mentors = [];

/* STUDENT SIGNUP */
app.post("/student/signup", (req, res) => {
    students.push(req.body);
    res.send("Student Registered Successfully ✅");
});

/* MENTOR SIGNUP */
app.post("/mentor/signup", (req, res) => {
    mentors.push(req.body);
    res.send("Mentor Registered Successfully ✅");
});

/* STUDENT LOGIN */
app.post("/student/login", (req, res) => {
    const user = students.find(u =>
        u.email === req.body.email &&
        u.password === req.body.password
    );

    res.send(user ? "Student Login Successful 🎉" : "Invalid Credentials ❌");
});

/* MENTOR LOGIN */
app.post("/mentor/login", (req, res) => {
    const user = mentors.find(u =>
        u.email === req.body.email &&
        u.password === req.body.password
    );

    res.send(user ? "Mentor Login Successful 🎉" : "Invalid Credentials ❌");
});

app.listen(3000, () =>
    console.log("Server running at http://localhost:3000")
);
