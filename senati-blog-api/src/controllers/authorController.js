const Author = require('../models/Author');

// Obtener todos los autores
const getAuthors = async (req, res) => {
  try {
    const authors = await Author.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: authors.length,
      data: authors
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Obtener autor por ID
const getAuthorById = async (req, res) => {
  try {
    const author = await Author.findById(req.params.id);

    if (!author) {
      return res.status(404).json({
        success: false,
        message: 'Autor no encontrado'
      });
    }

    res.json({
      success: true,
      data: author
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Crear autor
const createAuthor = async (req, res) => {
  try {
    const { name, email, bio } = req.body;

    const author = await Author.create({
      name,
      email,
      bio
    });

    res.status(201).json({
      success: true,
      message: 'Autor creado correctamente',
      data: author
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Actualizar autor
const updateAuthor = async (req, res) => {
  try {
    const author = await Author.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!author) {
      return res.status(404).json({
        success: false,
        message: 'Autor no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Autor actualizado correctamente',
      data: author
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Eliminar autor
const deleteAuthor = async (req, res) => {
  try {
    const author = await Author.findByIdAndDelete(req.params.id);

    if (!author) {
      return res.status(404).json({
        success: false,
        message: 'Autor no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Autor eliminado correctamente'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getAuthors,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor
};