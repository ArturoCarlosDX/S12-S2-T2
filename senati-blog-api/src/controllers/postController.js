const Post = require('../models/Post');
const Author = require('../models/Author');

// Obtener todos los posts
const getPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('author', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: posts.length,
      data: posts
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Obtener post por ID
const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'name email bio');

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Artículo no encontrado'
      });
    }

    res.json({
      success: true,
      data: post
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Obtener posts por autor
const getPostsByAuthor = async (req, res) => {
  try {
    const posts = await Post.find({
      author: req.params.authorId
    }).populate('author', 'name email');

    res.json({
      success: true,
      count: posts.length,
      data: posts
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Crear post
const createPost = async (req, res) => {
  try {
    const { title, content, author, tags } = req.body;

    const authorExists = await Author.findById(author);

    if (!authorExists) {
      return res.status(404).json({
        success: false,
        message: 'Autor no encontrado'
      });
    }

    const post = await Post.create({
      title,
      content,
      author,
      tags
    });

    const populatedPost = await Post.findById(post._id)
      .populate('author', 'name email');

    res.status(201).json({
      success: true,
      message: 'Artículo creado correctamente',
      data: populatedPost
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Actualizar post
const updatePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    ).populate('author', 'name email');

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Artículo no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Artículo actualizado correctamente',
      data: post
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Eliminar post
const deletePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Artículo no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Artículo eliminado correctamente'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getPosts,
  getPostById,
  getPostsByAuthor,
  createPost,
  updatePost,
  deletePost
};