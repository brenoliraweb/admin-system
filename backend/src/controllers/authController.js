import { User } from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        const userExists = await User.findOne({ where: { email } });

        if (userExists) {
            return res.status(400).json({
                success: false,
                statusCode: 400,
                message: 'Usuário já cadastrado.'
            });
        };

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        return res.status(201).json({
            success: true,
            statusCode: 201,
            message: 'Usuário cadastrado com sucesso.',
            data: user
        });

    } catch (error) {
        return next(error);
    };
};

export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ where: { email } });

        if (!user) {
            return res.status(404).json({
                success: false,
                statusCode: 404,
                message: 'Usuário não encontrado ou não existe.'
            });
        }

        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                statusCode: 401,
                message: 'Senha inválida.'
            });
        }

        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '12h' }
        );

        return res.status(200).json({
            success: true,
            statusCode: 200,
            message: 'Login realizado com sucesso.',
            data: {
                name: user.name,
                email: user.email,
                role: user.role,
                token: token
            }
        });
        
    } catch (error) {
        return next(error); 
    };
};