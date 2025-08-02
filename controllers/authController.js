exports.register = (req, res) => {
  const { nombre, correo, contraseña } = req.body;
  res.status(201).json({ mensaje: 'Usuario registrado' });
};

exports.login = (req, res) => {
  const { correo, contraseña } = req.body;
  res.status(200).json({ mensaje: 'Inicio de sesión exitoso' });
};
