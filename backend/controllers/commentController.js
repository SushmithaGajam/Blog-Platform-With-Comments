const Comment = require("../models/Comment");

const getComments = async (req,res) => {

  const comments = await Comment.find({
    postId:req.params.postId
  });

  res.json(comments);
};

const addComment = async (req,res) => {

  const comment = await Comment.create({
    postId:req.params.postId,
    userId:req.user,
    comment:req.body.comment
  });

  res.status(201).json(comment);
};

module.exports = {
  getComments,
  addComment
};