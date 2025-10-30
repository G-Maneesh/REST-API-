const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'users.json');

const readUsersFromFile = () => {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

const writeUsersToFile = (users) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2), 'utf8');
};

exports.getAll = () => {
    return readUsersFromFile();
};

exports.getById = (id) => {
    const users = readUsersFromFile();
    return users.find(user => user.id === id);
};

exports.create = (newUser) => {
    const users = readUsersFromFile();
    const newId = Date.now().toString(); 
    const userWithId = { id: newId, ...newUser };
    users.push(userWithId);
    writeUsersToFile(users);
    return userWithId;
};

exports.update = (id, updatedFields) => {
    let users = readUsersFromFile();
    const index = users.findIndex(user => user.id === id);

    if (index !== -1) {
        users[index] = { ...users[index], ...updatedFields, id: id };
        writeUsersToFile(users);
        return users[index];
    }
    return null;
};

exports.remove = (id) => {
    let users = readUsersFromFile();
    const initialLength = users.length;
    const updatedUsers = users.filter(user => user.id !== id);

    if (updatedUsers.length < initialLength) {
        writeUsersToFile(updatedUsers);
        return true;
    }
    return false;
};
