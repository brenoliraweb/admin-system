import { User } from "../models/User.js";

export const getUsers = async (req, res) => {
    const users = await User.findAll({
        attributes: { exclude: ["password"]}
    });

    return res.status(200).json({
        success: true,
        statusCode: 200,
        message: 'Usuários listados com sucesso.',
        users: users
    });
};

export const deleteUser = async (req, res) => {
    const { id } = req.params;

    const user = await User.findByPk(id);

    if (!user) {
        return res.status(404).json({
            success: false,
            statusCode: 404,
            message: 'Usuário não encontrado ou não existe.'
        });
    };

    await user.destroy();

    return res.status(200).json({
        success: true,
        statusCode: 200,
        message: 'Usuário deletado com suceseso.'
    });
};