import Image from "next/image";
import Link from "next/link";
import { getLastPost } from "@/lib/api";
import PostList from "@/components/PostList"

export default async function Home() {
  const posts = await getLastPost()
  return (
    <>
      <div className="main-heading">
        <h1>Welcome to next js</h1>
        <p className="subtitle">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sint laborum, a ex excepturi unde inventore aut iure officiis veniam. Sit.</p>
      </div>

      <PostList posts={posts} />
    </>
  );
}