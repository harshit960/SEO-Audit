import Link from 'next/link'
import React from 'react'
import { fetchPosts } from '../blogs/cfservices';
import { getImg } from '../blogs/page';
import dayjs from 'dayjs'
async function Blog() {

    const posts: any = await fetchPosts();



    return (
        <>

            <div className="flex flex-col items-center justify-center mt-16 sm:mt-24 lg:mt-32">
  {/* Section title */}
  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center">
    Our Latest Blogs
  </div>

  {/* Blog cards container */}
  <div className="flex flex-col sm:flex-row flex-wrap mt-6 sm:mt-10 mx-2 sm:mx-5 justify-center">
    {posts.slice(0, 3).map(async (post: any) => (
      <Link href={`/blogs/${post.fields.id}`} key={post.fields.id}>
        <div className="flex flex-col m-3 sm:m-5 w-72 sm:w-80 h-auto sm:h-96 rounded shadow-lg shadow-[#c9d2fc] overflow-hidden bg-white">
          {/* Blog image */}
          <img
            src={await getImg(post)}
            alt={post.fields.title}
            className="w-full h-44 sm:h-60 object-cover"
          />

          {/* Blog title */}
          <div className="text-lg sm:text-xl m-3 line-clamp-2">
            {post.fields.title}
          </div>

          <div className="border-b mx-3 mt-2" />

          {/* Date / Meta */}
          <div className="flex justify-between items-center px-3 py-2 text-xs sm:text-sm">
            <div>
              {post.fields.date &&
                dayjs(post.fields.date.toString()).format("D MMMM YYYY")}
            </div>
            {/* <div className="text-sm">Author</div> */}
          </div>
        </div>
      </Link>
    ))}
  </div>

  {/* View All button */}
  <Link
    href="/blogs"
    className="bg-[#2D2D2D] rounded px-6 sm:px-8 py-2 sm:py-3 mt-6 sm:mt-8 font-semibold text-white hover:bg-[#009379] duration-200"
  >
    View All
  </Link>
</div>

        </>
    )
}

export default Blog