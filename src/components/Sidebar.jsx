import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
    return (
        <div className="col-md-4">
            <div className="r-bar">
                <h4>News and Notice <a href="#">All News </a></h4>
                <div className="col-md-12">
                    <div className="card">
                        <div className="card-block">
                            <div className="row">
                                <div className="col-xs-12">
                                    <ul className="news-ul">
                                        {/* News items would go here */}
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="card-footer"></div>
                    </div>
                </div>
            </div>

            <div className="r-bar academics-bar">
                <h4>Academics Partner <Link to="/academic-partners">View All </Link></h4>
                <section className="academics-logos slider">
                    <div className="slide">
                        <Link to="#" title="MLTutors">
                            <img className="img-thumbnail img-responsive academic-img" src="/uploads/images/afacademics/afacademics/1732465604.jpg" alt="MLTutors" />
                        </Link>
                    </div>
                    {/* More slides... */}
                </section>
            </div>

            <div className="r-bar">
                <h4>Guidlines</h4>
                <div className="list-group">
                    <Link to="/abstract-guideline" className="list-group-item list-group-item-action" title="Read more"><i className="far fa-arrow-alt-circle-right"></i> Abstract Guideline</Link>
                    <Link to="/fullpaper-guideline" className="list-group-item list-group-item-action" title="Read more"><i className="far fa-arrow-alt-circle-right"></i> Full Paper Guideline</Link>
                    <a href="#" className="list-group-item list-group-item-action" title="Read more"><i className="far fa-arrow-alt-circle-right"></i> Presentation Guideline</a>
                </div>
            </div>

            <div className="r-bar">
                <h4>Conferences</h4>
                <div className="list-group">
                    <a href="#" className="list-group-item list-group-item-action" title="Read more"><i className="far fa-arrow-alt-circle-right"></i>Upcoming Conferences</a>
                    <Link to="/past-conferences" className="list-group-item list-group-item-action" title="Read more"><i className="far fa-arrow-alt-circle-right"></i>Past Conferences</Link>
                    <Link to="/advisory-team" className="list-group-item list-group-item-action" title="Read more"><i className="far fa-arrow-alt-circle-right"></i>Advisory Team</Link>
                    <a href="#" className="list-group-item list-group-item-action" title="Read more"><i className="far fa-arrow-alt-circle-right"></i>Testimonials</a>
                </div>
            </div>

            <div className="r-bar">
                <h4>Journal & Publications <Link to="/journal-partners">See All</Link></h4>
                <div className="journal-desc">
                    <p>All accepted abstracts will be published in the proceedings with ISBN & ISSN. Full length manuscripts will be published in GARI International Journal of Multidisciplinary Research – (ISSN 2659-2196) Peer-review & 04 Issues per annually, <Link to="/journal-partners">More</Link></p>
                </div>
                <div className="spe-cor">
                    <div id="slider-1" className="carousel carousel-by-item slide" data-ride="carousel">
                        <div className="carousel-inner" role="listbox">
                            <div className="carousel-item active">
                                <div className="col-12 p-0">
                                    <img className="d-block img-fluid img-responsive img-pub" src="/uploads/images/journals/journals/1732464167.html" alt="First slide" />
                                    {/* Note: the src ends in .html in original? That seems wrong for an image unless it's a generated image or mistake. I'll keep it as is from original but it's suspicious. Actually waiting, 1732464167.html might be a mistake in original or it serves an image with correct headers. */}
                                </div>
                            </div>
                            {/* More carousel items */}
                        </div>
                        <a className="carousel-control-prev" href="#slider-1" role="button" data-slide="prev">
                            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                            <span className="sr-only">Previous</span>
                        </a>
                        <a className="carousel-control-next" href="#slider-1" role="button" data-slide="next">
                            <span className="carousel-control-next-icon" aria-hidden="true"></span>
                            <span className="sr-only">Next</span>
                        </a>
                    </div>
                </div>
            </div>

            <div className="r-bar">
                <h4>Social Media / Testimonials</h4>
                <div id="socialSlider" className="carousel slide social-slide" data-ride="carousel">
                    <div className="carousel-inner">
                        <div className="carousel-item active slide-item">
                            {/* LinkedIn Badge Script is problematic in React usually if just dropped in. */}
                            <div className="LI-profile-badge" data-version="v1" data-size="large" data-locale="en_US" data-type="horizontal" data-theme="light" data-vanity="sampath-abeywickrama-gari">
                                <a className="LI-simple-link" href='https://lk.linkedin.com/in/sampath-abeywickrama-gari?trk=profile-badge' target="_blank">GARI Conference</a>
                            </div>
                        </div>
                        <div className="carousel-item slide-item">
                            {/* iframe */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
