import { User } from "../models/user.model.js"
import jwt from "jsonwebtoken"
// user sends data
// if user exists
// error is user exits
// else create user
export const handleRegister = async (req, res) => {
    try {
        const data = req.body

        const user = await User.findOne({
            email: data.email
        })

        if (user) {
            return res.status(400).json({
                message: "User already exists, Please Login"
            })

        }

        const newUser = await User.create(data)

        return res.json({
            message: "Register Success, Please login",
            data: newUser
        })


    } catch (error) {
        return res.status(500).json({
            message: "Server Error"
        })
    }
}

// user gives email, pw
// check user
// give jwt token
export const handleLogin = async (req, res) => {
    try {
        const data = req.body

        const user = await User.findOne({
            email: data.email,
            password: data.password
        })

        if (!user) {
            return res.status(400).json({
                message: "Incorrect email or password"
            })

        }

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
            expiresIn: "7d"
        })

        return res.json({
            message: "Login Success!",
            data: {
                token
            }
        })


    } catch (error) {
        return res.status(500).json({
            message: "Server Error"
        })
    }
}

export const handleGetMe = (req, res) => {
    const user = req.user

    res.json({
        message: "Hi!",
        data: user
    })
}