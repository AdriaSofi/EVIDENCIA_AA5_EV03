exports.getProfile = (req, res) => {
  const userId = req.params.id;
  res.status(200).json({ id: userId, nombre: 'Adriana', correo: 'adriana@hope.com' });
};
