const posts = [
  { name: 'Muaddh', content: 'Next js is more powerful than React' },
  { name: 'Ahmed', content: 'React.js is awesome' },
];

const Post = () => {
  const randomPost = posts[Math.floor(Math.random() * posts.length)];

  return (
    <div>
      <p>{randomPost.name}</p>
      <p>{randomPost.content}</p>
    </div>
  );
};

export default Post;
