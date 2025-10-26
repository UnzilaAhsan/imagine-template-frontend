import './Body.css'

export function Details(fullName, position, paragraph, source) {
    return (
        <>
            <div className="section">
                <div className="name">
                    <img src={source} alt="" />
                    <div className="column">
                        <div className="full-name">{fullName}</div>
                        <div className="position">{position}</div>
                    </div>
                </div>
                <p>{paragraph}</p>
            </div>
        </>
    )
}
export function LeftSection() {
    return (
        <>
            <div className="main width-alignment">
                <img src="/left_image.svg" alt="" />
                <div className="text">
                    <h1>Communicate And Gather Feedback</h1>
                    <div className="body">Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem neque nisi architecto autem molestias corrupti officia veniam.</div>

                    {Details("Grey Simpson", "Co-Founder, XYZ Inc.", "“Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus vitae ipsa asperiores inventore aperiam iure?”", "/person1.webp")}

                </div>
            </div>
        </>
    )
}

export function RightSection() {
    return (
        <>
            <div className="main width-alignment">
                <div className="text">
                    <h1>Communicate And Gather Feedback</h1>
                    <div className="body">Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem neque nisi architecto autem molestias corrupti officia veniam.</div>

                    {Details("Kimberly Gush", "Co-Founder, XYZ Inc.", "“Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus vitae ipsa asperiores inventore aperiam iure?”", "/person2.webp")}

                </div>
                <img src="/right_image.svg" alt="" />
            </div>
        </>
    )
}

export default function Body() {
    return (
        <>
            <LeftSection />
            <RightSection />
            <LeftSection />
            <RightSection />
        </>
    );
}
