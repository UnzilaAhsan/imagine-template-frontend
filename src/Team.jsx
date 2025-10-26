import './Team.css'

export function imageCard(source, member_name, rank, description) {
    return (
        <>
            <div className="team-card">
                <img src={source} alt="team member" className='team-image' />
                <div className="name">{member_name}</div>
                <div className="rank">{rank}</div>
                <div className="description">{description}</div>
            </div>
        </>
    )
}

export function Testimonials() {
    return (
        <>
            <div className="test">
                <h1>Testimonials</h1>
                <img src="/team3.webp" alt="" className='test-image' />
                <div className="lorem">Lorem ipsum dolor sit amet, consectetur adipisicing elit. In laudantium ipsum placeat architecto laboriosam eius doloribus, harum dolor commodi dolorum et vel quam, veritatis aliquid excepturi autem nulla fugit quod?</div>
                <div className="test-name">John Smith</div>
            </div>
        </>
    )
}
export default function Team() {
    return (
        <>
            <h1>Our Team</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga quos quaerat sapiente nam, id vero.</p>
            <div className="team-grid">
                {imageCard("/team1.webp", "Cloe Marena", "PRESIDENT", "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum excepturi corporis qui doloribus perspiciatis ipsa modi accusantium repellat.")}
                {imageCard("/team2.webp", "John Rooster", "MARKETING", "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum excepturi corporis qui doloribus perspiciatis ipsa modi accusantium repellat.")}
                {imageCard("/team3.webp", "Will Turner", "MARKETING", "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum excepturi corporis qui doloribus perspiciatis ipsa modi accusantium repellat.")}
                {imageCard("/team4.webp", "Nicolas Stainer", "FINANCING", "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum excepturi corporis qui doloribus perspiciatis ipsa modi accusantium repellat.")}
                {imageCard("/team5.webp", "George Brook", "Founder", "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum excepturi corporis qui doloribus perspiciatis ipsa modi accusantium repellat.")}
                {imageCard("/team6.webp", "Emely Hopson", "Marketing", "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum excepturi corporis qui doloribus perspiciatis ipsa modi accusantium repellat.")}
                {Testimonials()}
            </div>
        </>
    )

}