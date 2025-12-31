exports.getDashboard = (req, res) => {
  const data = {
    users: 10,
    products: 5,
    sales: 20
  };
  res.json(data);
};
