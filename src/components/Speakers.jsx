import React from 'react';
import { Link } from 'react-router-dom';

const speakersData = [
    {
        name: "Dr Soonleh Ling",
        title: "Co-chair",
        company: "York St John University",
        image: "/uploads/images/speaker/speakers/1732465020.jpg",
        link: "#" // In real app, would link to detail page
    },
    {
        name: "Saniya Sadaf Khan",
        title: "Co-Chair, GARI, Organizing Committee,",
        company: "MD/Mph, Specialization - Neurosurgery, New York Medical College, affiliated with Weschester Medical Hospital, New York, USA",
        image: "/uploads/images/speaker/speakers/1734963924.jpg",
        link: "#"
    },
    {
        name: "Dr. Mudassir Azeez Khan",
        title: "Chairperson",
        company: "Professor & IHIP Nodal Officer HOD, Department of Community Medicine, Mysore Medical College and Research Institute, India",
        image: "/uploads/images/speaker/speakers/1733615263.jpg",
        link: "#"
    },
    {
        name: "Dr Rahim Hirani",
        title: "Keynote Speaker",
        company: "MD/PhD Candidate, New York Medical College, Affiliated with Westchester Medical Hospital, USA",
        image: "/uploads/images/speaker/speakers/1734963599.jpg",
        link: "#"
    },
    {
        name: "Mr. John Nesan",
        title: "Keynote Speaker",
        company: "Administrator, Hudson Healthcare Services, New Jersey, USA",
        image: "/uploads/images/speaker/speakers/1734963558.jpg",
        link: "#"
    },
    // Add more speakers here as needed
];

const Speakers = () => {
    return (
        <section className="content">
            <div className="b-c">
                <div className="container">
                    <div className="row">
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                                <li className="breadcrumb-item active" aria-current="page">Co-chairs and Keynote Speakers</li>
                            </ol>
                        </nav>
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="row">
                    <div className="col-md-12 pl-0">
                        <div className="content-section col-md-12 p-0">
                            <h5 className="sub-title">Co-chairs and Keynote Speakers</h5>

                            <div className="row m-0">
                                {speakersData.map((speaker, index) => (
                                    <div className="col-md-3 col-xs-2" key={index}>
                                        <article className="speaker">
                                            <div className="speaker-photo">
                                                <Link to={speaker.link}>
                                                    <img src={speaker.image} className="rounded-circle" alt={speaker.name} title={speaker.name} />
                                                </Link>
                                            </div>
                                            <div className="r-div">
                                                <Link to={speaker.link} title="more info">
                                                    <h5>{speaker.name}</h5>
                                                    <p className="speaker-title"> {speaker.title} </p>
                                                    <p className="speaker-company"> {speaker.company} </p>
                                                </Link>
                                            </div>
                                        </article>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Speakers;
