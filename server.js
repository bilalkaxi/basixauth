const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const prisma = require("./prismaClient");

const app = express();

//middleware
app.use(cors());
app.use(express.json());
app.get('/', (req, res) => {
    res.json({ message: "Try post method instead" })
})

//SIGN UP
app.post('/signup', async (req, res) => {
    const { email, password } = req.body;

    console.log(email, password);

    const hashedPass = await bcrypt.hash(password, 10);
    try {
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPass,
            },
        });
        res.json(user);
    } catch (error) {
        res.status(400).json({ Error: "User already Exists" });
    }
});
//SIGN IN
app.post('/signin', async (req, res) => {
    const { email, password } = req.body;

    console.log(email, password);

    const user = await prisma.user.findUnique({
        where: { email }
    });

    if (!user) { return res.status(400).json({ Error: "Invalid " }); }

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) { return res.status(400).json({ Error: "Invalid " }); }

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET);

    res.json({ token });
})

app.listen(3000, () => {
    console.log("Server running")
})