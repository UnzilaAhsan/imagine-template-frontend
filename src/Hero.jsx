import './Hero.css'

export default function HeroSection() {
    return (
        <>
            <div className="hero-container width-alignment">
                <div className="hero-text">
                    <h1>Make Your Business More Profitable</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam assumenda ea quo cupiditate facere deleniti fuga officia.</p>
                    <button className="hero-btn">Get Started</button>
                </div>
                <img className="hero-img" src="/image1.svg" alt="" />
            </div>
        </>
    )
}
