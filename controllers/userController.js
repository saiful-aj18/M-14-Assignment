const getUser = (req, res) => {
  res.json({
    name: "Saiful Islam",
    email: "saiful.islam@example.com",
    age: 23,
    role: "Student"
  });
};

module.exports = getUser;