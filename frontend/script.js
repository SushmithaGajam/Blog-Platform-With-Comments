const API = "http://localhost:5000/api/posts";

const COMMENT_API = "http://localhost:5000/api/comments";

const token = localStorage.getItem("token");

const postsDiv = document.getElementById("posts");

async function fetchPosts() {

  const response = await fetch(API);

  const posts = await response.json();

  postsDiv.innerHTML = "";

  posts.forEach(post => {

    postsDiv.innerHTML += `
      <div class="post">

        <h2>${post.title}</h2>

        <p>${post.content}</p>

        <input type="text" id="comment-${post._id}" placeholder="Add comment">

        <button onclick="addComment('${post._id}')">
          Comment
        </button>

        <div id="comments-${post._id}"></div>

      </div>
    `;

    fetchComments(post._id);

  });
}

async function createPost() {

  const title = document.getElementById("title").value;

  const content = document.getElementById("content").value;

  await fetch(API,{
    method:"POST",
    headers:{
      "Content-Type":"application/json",
      Authorization:`Bearer ${token}`
    },
    body:JSON.stringify({
      title,
      content
    })
  });

  fetchPosts();
}

async function fetchComments(postId) {

  const response = await fetch(`${COMMENT_API}/${postId}`);

  const comments = await response.json();

  const commentsDiv = document.getElementById(`comments-${postId}`);

  commentsDiv.innerHTML = "";

  comments.forEach(comment => {

    commentsDiv.innerHTML += `
      <p>💬 ${comment.comment}</p>
    `;
  });
}

async function addComment(postId) {

  const comment = document.getElementById(`comment-${postId}`).value;

  await fetch(`${COMMENT_API}/${postId}`,{
    method:"POST",
    headers:{
      "Content-Type":"application/json",
      Authorization:`Bearer ${token}`
    },
    body:JSON.stringify({
      comment
    })
  });

  fetchComments(postId);
}

fetchPosts();