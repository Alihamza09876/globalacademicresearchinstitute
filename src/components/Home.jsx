import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from './Sidebar';

const Home = () => {
    return (
        <section className="content">
            <div className="container">
                <div className="row">
                    <div className="col-md-8 pl-0">
                        <div id="demo" className="carousel slide carousel-fade" data-ride="carousel">
                            <ul className="carousel-indicators">
                                <li data-target="#demo" data-slide-to="0" className="active"></li>
                                <li data-target="#demo" data-slide-to="1"></li>
                            </ul>
                            <div className="carousel-inner">
                                <div className="carousel-item active first-item">
                                    <img className="d-block img-fluid" src="/uploads/images/slider/1733234577.png" alt="First slide" />
                                    <div className="carousel-caption img-responsive">
                                        <h3>test</h3>
                                        <p>test 2</p>
                                    </div>
                                </div>
                                <div className="carousel-item first-item">
                                    <img className="d-block img-fluid" src="/uploads/images/slider/1733234683.jpg" alt="First slide" />
                                    <div className="carousel-caption img-responsive">
                                        <h3>treecc</h3>
                                        <p>cccc</p>
                                    </div>
                                </div>
                                <a className="carousel-control-prev" href="#demo" data-slide="prev">
                                    <span className="carousel-control-prev-icon"></span>
                                </a>
                                <a className="carousel-control-next" href="#demo" data-slide="next">
                                    <span className="carousel-control-next-icon"></span>
                                </a>
                            </div>
                        </div>

                        <div className="list-view">
                            <div className="content-info">
                                <p><strong><span>Global Academic Research Institute</span> (GARI) </strong> is International
                                    Scientific Research Conference Organizer in collaboration with International Universities &
                                    Institutions. GARI have brought together leading academic and industry professionals
                                    from different countries to share global knowledge with everyone. We bring diversity
                                    experience and expertise in different academic or scientific disciplines. Business
                                    management, Economics, Health & Medicine, Ayurveda & Traditional Medicine, Education,
                                    Peace & Conflict Management, Sustainability, Engineering & Technology, Social Science,
                                    Law, Election & Democracy, Language & Literature, Distance Learning, Leadership, Sport
                                    Science, Aerospace, Robotics and many more and scientific conference host in Sri Lanka
                                    as well as France, Portugal, India, South Africa, Australia, Netherlands and many
                                    countries in the world.</p>
                            </div>

                            <div className="year-div">
                                <h3>Conferences in 2025</h3>
                                <div className="table-responsive">
                                    <table className="table table-striped schedule-layout1">
                                        <tbody className="menu-list">
                                            {/* Sample rows - should be populated dynamically or fully copied */}
                                            <tr className="menu-item">
                                                <th><div className="schedule-date">10 Dec 2024</div></th>
                                                <td>
                                                    <div className="schedule-title">
                                                        <a href="#" title="Official Website">0th International Conference on Official Website</a>
                                                    </div>
                                                </td>
                                                <td><div className="schedule-ven">Portugal</div></td>
                                            </tr>
                                            <tr className="menu-item">
                                                <th><div className="schedule-date">08 Nov 2025</div></th>
                                                <td>
                                                    <div className="schedule-title">
                                                        <a href="#" title="Library and Information Science">3rd International Conference on Library and Information Science</a>
                                                    </div>
                                                </td>
                                                <td><div className="schedule-ven">United Kingdom</div></td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <div className="link-hr">
                                    <Link to="/2025/upcoming-conferences" title="Click Here to More">Click here to more</Link>
                                </div>
                            </div>
                        </div>

                        <div className="media-sponsor col-md-12">
                            <div className="div-one">
                                <h3>Affiliate Universities / Media Partners / Publishers / Sponsors</h3>
                                <div className="customer-logos slider">
                                    {/* Using simple divs for slider structure, slick.js will init them if class matches */}
                                    <div className="slide"><img src="/uploads/images/partner/partner/1732466097.jpg" className="img-thumbnail img-responsive partner-img" alt="MLTutors" /></div>
                                    <div className="slide"><img src="/uploads/images/partner/partner/1733598106.jpg" className="img-thumbnail img-responsive partner-img" alt="Sabuddhi Literary Circle" /></div>
                                    <div className="slide"><img src="/uploads/images/partner/partner/1734993869.jpg" className="img-thumbnail img-responsive partner-img" alt="Medobal" /></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Sidebar />
                </div>
            </div>
        </section>
    );
};

export default Home;
