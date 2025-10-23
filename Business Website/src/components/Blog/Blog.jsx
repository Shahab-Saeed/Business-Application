import React from 'react'
import "../Blog/Blog.css"
import blogimg from "../../assets/blog/blog.jpg"

const Blog = () => {
  return (
    <div>
       <section id="Blog" className="blog">
            <div className="hero-content">
              {/* Left: Text */}
               <div className="hero-text">
                <h1>We Promote your </h1>
                <p className="bold">business</p>
                <p className="para">
                  Crafting modern digital experiences with creativity, technology, and
                  passion. Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Unde neque vero corporis?
                </p>
                <div className="btn_wrapper">
                  <div className="btn">Get Started</div>
                </div>
              </div>
      
              {/* Right: Image with banners */}
              <div className="hero-image">
                <img src={blogimg} alt="Hero" />
             
              </div>
            </div>
          </section>
    </div>
  )
}

export default Blog
