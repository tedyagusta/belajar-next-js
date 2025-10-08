import PostList from "@/components/PostList"
import { getAllPost } from "@/lib/api"

async function page() {
    const posts = await getAllPost()
  return (
    <>
    <div className="main-heading">
        <h2>All Post</h2>
        <PostList posts={posts} />
    </div>
    </>    
  )
}

export default page
