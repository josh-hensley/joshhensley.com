interface ProjectProps {
    img: string,
    title: string,
    roles: string[],
    company: string,
    ticketUrl?: string,
    year: number,
    current?: boolean,
    index?: number
}

const projects: ProjectProps[] = [
    {
        img: './src/assets/img/noises-off-promo.png',
        title: 'Noises Off',
        roles: ['Lighting Design', 'Tech Director'],
        company: "Theatre Frisco",
        ticketUrl: 'https://www.theatrefrisco.com/',
        year: 2024,
        current: true
    },
    {
        img: './src/assets/img/hound.jpg',
        title: 'The Hound of the Baskervilles',
        roles: ['Lighting Design'],
        company: "Theatre Frisco",
        ticketUrl: 'https://www.rcttheatre.com/',
        year: 2024,
        current: true
    },
    {
        img: './src/assets/img/39-steps.png',
        title: 'The 39 Steps',
        roles: ['Director'],
        company: "Garland Civic Theatre",
        year: 2018
    },
    {
        img: './src/assets/img/pussy-riot.png',
        title: 'Pussy Riot! Or Everything is P.R.',
        roles: ['Lighting Design', 'Scenic Design'],
        company: "IMPRINT Theatreworks",
        year: 2021
    },
    {
        img: './src/assets/img/godspell.jpg',
        title: 'Godspell',
        roles: ['Lighting Design'],
        company: "Repertory Company Theatre",
        year: 2021
    }
]



const Project = (props: ProjectProps) => {
    const { img, title, roles, company, year, ticketUrl, current, index } = props
    return (
        current ? (
            <div className="col m-4 md-12 text-center">
                <img className="img-fluid mb-3 mb-lg-0 rounded" src={img} alt="..." />
                <h4 className="text-center text-black-50">{title}</h4>
                <p className="text-black-50 mb-0 text-center">{roles.join(', ')}<br />{company}, {year}<br />{ticketUrl && (<a href={ticketUrl}>Buy Tickets!</a>)}</p>
            </div>
        ) : 
        index && index % 2 == 0 ?
        (
                    <div className="row gx-0 mb-5 mb-lg-0 justify-content-center">
                        <div className="col-lg-6">
                            <div className="bg-black text-center h-100 project">
                                <div className="d-flex h-100">
                                    <div className="project-text w-100 my-auto text-center text-lg-left">
                                        <h4 className="text-white">{title}</h4>
                                        <p className="mb-0 text-white-50">{roles.join(', ')}<br />{company}, {year}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6"><img className="img-fluid" src={img} alt="..." /></div>
                    </div>
                ) : (
                    <div className="row gx-0 mb-5 mb-lg-0 justify-content-center">
                        <div className="col-lg-6"><img className="img-fluid" src={img} alt="..." /></div>
                        <div className="col-lg-6">
                            <div className="bg-black text-center h-100 project">
                                <div className="d-flex h-100">
                                    <div className="project-text w-100 my-auto text-center text-lg-left">
                                        <h4 className="text-white">{title}</h4>
                                        <p className="mb-0 text-white-50">{roles.join(', ')}<br />{company}, {year}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))
}


const Projects = () => {
    return (
        <section className="projects-section bg-light" id="projects">
            <div className="container px-4 px-lg-5">
                <div className="container px-4 px-lg-5">
                    <div className="row gx-0 mb-4 mb-lg-5 align-items-center">
                        <h2 className="text-center text-black-50">Current Projects</h2>
                    </div>
                </div>
                {projects.map((project, i) => {
                    project.index = i;
                    return (
                        <div key={i}>
                            <Project {...project} />
                        </div>
                    )
                })}
                <div className="text-center m-4">
                    <a className="btn btn-primary" href="gallery.html">View Gallery</a>
                </div>
            </div>
        </section>
    )
}

export default Projects