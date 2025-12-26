const data = [
    { id: 1, name: "shiva" },
    { id: 2, name: "pardhu" }
];

export const getUsers = (req, res) => {

    res.json(data);
}