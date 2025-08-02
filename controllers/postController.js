exports.createPost = (req, res) => {
  const { contenido, autor } = req.body;
  res.status(201).json({ mensaje: 'Publicación creada', contenido, autor });
};

exports.getPosts = (req, res) => {
  res.status(200).json([
    { id: 1, autor: 'Adriana', contenido: 'Dios es fiel' },
    { id: 2, autor: 'Sofia', contenido: '¡Nueva publicación!' }
  ]);
};
