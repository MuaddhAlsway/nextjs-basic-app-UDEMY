import Post from "./Post"
import classes from './Post.module.css'
const PostList = () => {
  return (
    <ul className={classes.list}    >
        <Post author='Muaadh' body='ME'></Post>
         <Post author='TESTING' body='I'></Post>
    </ul>
  )
}
export default PostList