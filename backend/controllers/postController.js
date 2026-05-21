const Post = require("../models/Post");

const getPosts = async (req,res) => {

  const posts = await Post.find();

  res.json(posts);
};

const createPost = async (req,res) => {

  const { title,content } = req.body;

  const post = await Post.create({
    title,
    content,
    userId:req.user
  });

  res.status(201).json(post);
};

const updatePost = async (req,res) => {

  const post = await Post.findById(req.params.id);

  if(post) {

    post.title = req.body.title || post.title;

    post.content = req.body.content || post.content;

    const updatedPost = await post.save();

    res.json(updatedPost);

  } else {

    res.status(404).json({
      message:"Post not found"
    });

  }
};

const deletePost = async (req,res) => {

  const post = await Post.findById(req.params.id);

  if(post) {

    await post.deleteOne();

    res.json({
      message:"Post deleted"
    });

  } else {

    res.status(404).json({
      message:"Post not found"
    });

  }
};

module.exports = {
  getPosts,
  createPost,
  updatePost,
  deletePost
};