import Nav from '@/app/Nav'
import client from '@/app/cfclient'
import React from 'react'

async function page({ params }) {
    const id = params.blog
    const entry = await client.getEntries({
        content_type: 'blogPost', // Replace 'post' with your content type ID
        'fields.id': id,
    })
        // .then((entry) => console.log(entry.items))
        .catch(console.error)
    console.log((entry.items[0].fields));
    return (
        <>
            <Nav />
            <div className="flex-col mt-40 px-4 sm:px-6 md:px-12 lg:px-32">
  {/* Breadcrumb */}
  <div className="text-xs sm:text-sm font-semibold">
    Home / Blogs /{" "}
    <span className="font-normal">{entry.items[0].fields.title}</span>
  </div>

  {/* Title + Image */}
  <div className="flex flex-col lg:flex-row mt-6 lg:mt-10">
    {/* Left column (title + meta) */}
    <div className="flex w-full flex-col lg:mr-6">
      <div className="my-2 text-xl sm:text-2xl md:text-3xl lg:text-4xl line-clamp-2 font-semibold">
        {entry.items[0].fields.title}
      </div>
      <hr />
      <div className="flex justify-between my-3 text-xs sm:text-sm">
        <div>{entry.items[0].fields.date}</div>
        <div>5 min read</div>
      </div>
    </div>

    {/* Right column (image) */}
    <img
      className="bg-gray-200 w-full lg:w-1/2 h-48 sm:h-60 object-cover mt-4 lg:mt-0"
      src={entry.items[0].fields.img.fields.file.url}
      alt={entry.items[0].fields.title}
    />
  </div>

  {/* Body content */}
  <div className="w-full my-8 sm:my-10 text-base sm:text-lg md:text-xl leading-relaxed">
    {entry.items[0].fields.body.content.map((content, index) => (
      <p key={index} className="mb-4">
        {content.content[0].value}
      </p>
    ))}
  </div>
</div>

        </>)
}

export default page