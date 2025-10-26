import './About.css'

export default function About() {
    return (
        <>
            <h1>About Us</h1>
            <div className="about-main">
                <img src="/about-us.svg" alt="" className='about-us-image' />
                <div className="our-mission">
                    <h2>Our Mission</h2>
                    <p>Eos cumque optio dolores excepturi rerum temporibus magni recusandae eveniet, <br /> totam omnis consectetur maxime quibusdam expedita dolorem dolor <br />nobis dicta labore quaerat esse magnam unde, aperiam delectus! At maiores, itaque. <br /> <br />Laborum enim quasi at modi <br />Ad at tempore <br />Labore quaerat esse</p>
                    <div className="btn">Learn More</div>
                </div>
            </div>
        </>
    )
}