import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from './Sidebar';

const About = () => {
    return (
        <section className="content">
            <div className="b-c">
                <div className="container">
                    <div className="row">
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                                <li className="breadcrumb-item active" aria-current="page">About Us</li>
                            </ol>
                        </nav>
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="row">
                    <div className="col-md-8 pl-0">
                        <div className="content-section col-md-12 pl-0">
                            <img src="/images/about/slider2.jpg" alt="" className="img-fluid col-12 p-0 img-about" />
                            <h5 className="sub-title">About GARI</h5>
                            <p>Global Academic Research Institute (GARI) is international scientific research conference
                                organizer in collaboration with international universities & institutions. GARI have brought
                                together leading academic and industry professionals from different countries to share
                                global knowledge with everyone. We bring diversity experience and expertise in different
                                academic or scientific disciplines. Business management, Economics, Health & Medicine,
                                Ayurveda & Traditional medicine, Education, Peace & conflict management, Sustainability,
                                Engineering & technology, Social science, law, election & democracy, language & literature,
                                distance learning, leadership, sport science, aerospace, robotics and many more and
                                scientific conference host in Sri Lanka as well as USA, Thailand, Portugal, India, China and
                                many countries in the world. </p>
                            <p>We established on 2010 as independent service provider then wider range of experience GARI
                                became a powerful arm of scientific research conference organizer in the industry. Sri Lanka
                                has more-than 2500 years long history of culture and Education, that exposure we share with
                                world today. Our symbolic hospitality for participant became via our tradition. So every
                                single scientist treated with the greatest care and attention.</p>
                        </div>
                    </div>

                    <Sidebar />
                </div>
            </div>
        </section>
    );
};

export default About;
