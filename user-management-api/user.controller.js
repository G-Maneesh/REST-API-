const userData = require('./user.data');

const validateUser = (user) => {
    if (!user.name || typeof user.name !== 'string' || user.name.length < 2) {
        return "Name is required and must be at least 2 characters long.";
    }
    if (!user.email || typeof user.email !== 'string' || !user.email.includes('@')) {
        return "A valid email is required.";
    }
    return null;
}

exports.getAllUsers = (req, res) => {
    try {
        const users = userData.getAll();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve users due to a server error.' });
    }
};

exports.getUserById = (req, res) => {
    const { id } = req.params;
    const user = userData.getById(id);

    if (user) {
        res.status(200).json(user);
    } else {
        res.status(404).json({ error: `User with ID ${id} not found.` });
    }
};

exports.createUser = (req, res) => {
    const newUser = req.body;
    const validationError = validateUser(newUser);

    if (validationError) {
        return res.status(400).json({ error: validationError });
    }

    try {
        const createdUser = userData.create(newUser);
        res.status(201).json(createdUser);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create user due to a server error.' });
    }
};

exports.updateUser = (req, res) => {
    const { id } = req.params;
    const updatedFields = req.body;

    if (updatedFields.name || updatedFields.email) {
        const tempUser = { ...userData.getById(id), ...updatedFields };
        const validationError = validateUser(tempUser);
        if (validationError) {
             return res.status(400).json({ error: validationError });
        }
    }

    const updatedUser = userData.update(id, updatedFields);

    if (updatedUser) {
        res.status(200).json(updatedUser);
    } else {
        res.status(404).json({ error: `User with ID ${id} not found.` });
    }
};

exports.deleteUser = (req, res) => {
    const { id } = req.params;

    const success = userData.remove(id);

    if (success) {
        res.status(204).send();
    } else {
        res.status(404).json({ error: `User with ID ${id} not found.` });
    }
};
