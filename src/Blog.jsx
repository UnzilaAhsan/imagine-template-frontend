import './Blog.css'

export function BlogCard(source, blog_name, date, description) {
    return (
        <>
            <div className="blog-card">
                <img src={source} alt="" className='blog-image' />
                <h3 style={{ textAlign: 'left' }}>Make Your Business More Profitable</h3>
                <div className="row">
                    <div className="blog-name">{blog_name}</div>
                    <div className="date">{date}</div>
                    <div className="news">News</div>
                </div>
                <div className="desc">{description}</div>
                <div className="continue-reading">Continue reading...</div>
            </div>
        </>
    )
}
export default function Blog() {
    return (
        <>
            <div className="blog-content width-alignment">
                {BlogCard("/blog1.webp", "Ham Brook", "Jan 18, 2019", "Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus eligendi nobis ea maiores sapiente veritatis reprehenderit suscipit quaerat rerum voluptatibus a eius.")}
                {BlogCard("/blog2.webp", "James Phelps", "Jan 18, 2019", "Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus eligendi nobis ea maiores sapiente veritatis reprehenderit suscipit quaerat rerum voluptatibus a eius.")}
                {BlogCard("/blog3.webp", "James Phelps", "Jan 18, 2019", "Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus eligendi nobis ea maiores sapiente veritatis reprehenderit suscipit quaerat rerum voluptatibus a eius.")}
            </div>
        </>
    )
}