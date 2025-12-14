import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header>
            <div className="h-top">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-sm-5 top-contact">
                            <ul className="nav">
                                <li>
                                    <a title="(+94)773940838" href="tel:(+94)773940838">
                                        <i className="fab fa-viber"></i>
                                        <i className="fab fa-whatsapp"></i>(+94) 773 940 838
                                    </a>
                                </li>
                                <li>
                                    <a href="mailto:helpdesk@gariteam.com" title="helpdesk@gariteam.com">helpdesk@gariteam.com</a>
                                </li>
                            </ul>
                        </div>

                        <div className="col-sm-7">
                            <div className="social-icon float-right">
                                <ul className="nav fa-pull-left">
                                    <li><a target="_blank" href="https://www.facebook.com/Global-Academic-Research-Institute-1202701649759659/" title="Facebook"><i className="fab fa-facebook"></i></a></li>
                                    <li><a target="_blank" href="https://twitter.com/GARIConferences" title="twitter"><i className="fab fa-twitter"></i></a></li>
                                    <li><a target="_blank" href="https://www.youtube.com/channel/UCVwRdjO4cWe5ms_ipCM0hdQ" title="Youtube"><i className="fab fa-youtube"></i></a></li>
                                    <li><a target="_blank" href="https://www.linkedin.com/company-beta/7930738/" title="linkedin"><i className="fab fa-linkedin"></i></a></li>
                                    <li><Link to="/" title="Home"><i className="fa fa-home"></i></Link></li>
                                    <li className="search-li">
                                        <div className="input-group">
                                            <input type="text" className="form-control" placeholder="Search for..." />
                                            <span className="input-group-btn">
                                                <button className="btn btn-secondary" type="button"><i className="fas fa-search"></i></button>
                                            </span>
                                        </div>
                                    </li>
                                </ul>
                            </div>

                            <div className="user-login float-right">
                                <ul className="nav fa-pull-left">
                                    <li><Link to="/register" title="Register"><i className="fas fa-user"></i> Register Member</Link></li>
                                    <li><Link to="/login" title="Login"><i className="fas fa-sign-in-alt"></i> Signin</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <nav className="navbar navbar-expand-md navbar-dark">
                <div className="container-fluid">
                    <h1>
                        <Link to="/" className="navbar-brand" title="GARI Conference">
                            <img className="img-thumbnail" src="/assets/images/front/logos/gariconference.png" alt="GARI Conference" />
                        </Link>
                    </h1>
                    <button type="button" className="navbar-toggler collapsed" data-toggle="collapse" data-target="#main-nav">
                        <span className="menu-icon-bar"></span>
                        <span className="menu-icon-bar"></span>
                        <span className="menu-icon-bar"></span>
                    </button>

                    <div id="main-nav" className="collapse navbar-collapse">
                        <ul className="navbar-nav ml-auto">
                            <li><Link to="/" className="nav-item nav-link" title="Home">Home</Link></li>
                            <li className="dropdown">
                                <a href="#" className="nav-item nav-link" data-toggle="dropdown">Conference <i className="fas fa-caret-down" title="Services"></i></a>
                                <div className="dropdown-menu">
                                    <Link className="dropdown-item" to="/2025/upcoming-conferences" title="Action">Upcoming on 2025</Link>
                                    <Link className="dropdown-item" to="/2026/upcoming-conferences" title="Action">Upcoming on 2026</Link>
                                    <Link className="dropdown-item" to="/2027/upcoming-conferences" title="Action">Upcoming on 2027</Link>
                                </div>
                            </li>

                            <li className="dropdown">
                                <a href="#" className="nav-item nav-link" data-toggle="dropdown" title="Speakers">Speakers <i className="fas fa-caret-down"></i></a>
                                <div className="dropdown-menu">
                                    <Link to="/speakers" className="dropdown-item" title="Co-chair and Keynote - Upcoming">Co-chairs and Keynote Speakers</Link>
                                    <Link to="/presenters" className="dropdown-item" title="Presenters - Upcoming">Presenters - Upcoming</Link>
                                    <Link to="/scientific-committee" className="dropdown-item" title="Scientific Committee - Upcoming">Scientific Committee</Link>
                                </div>
                            </li>

                            <li className="dropdown">
                                <a href="#" className="nav-item nav-link" data-toggle="dropdown" title="About">About <i className="fas fa-caret-down"></i></a>
                                <div className="dropdown-menu">
                                    <Link to="/about" className="dropdown-item" title="About GARI">About GARI</Link>
                                    <Link to="/advisory-team" className="dropdown-item" title="Advisory Team">Advisory Team</Link>
                                    <Link to="/publications" className="dropdown-item" title="GARI Publications">GARI Publications</Link>
                                    <Link to="/journal-partners" className="dropdown-item" title="Journal Partners">Journal Partners</Link>
                                    <Link to="/academic-partners" className="dropdown-item" title="Academic Partners">Academic Partners</Link>
                                    <Link to="/ambassadors" className="dropdown-item" title="Country Ambassador">Country Ambassador</Link>
                                    <Link to="/organizers" className="dropdown-item" title="Organizing Teams">Organizing Teams</Link>
                                    <Link to="/csr-project" className="dropdown-item" title="CSR Project">CSR Project</Link>
                                </div>
                            </li>

                            <li className="dropdown">
                                <a href="#" className="nav-item nav-link" data-toggle="dropdown" title="Registration">Registration <i className="fas fa-caret-down"></i></a>
                                <div className="dropdown-menu">
                                    <Link to="/presenter-apply" className="dropdown-item" title="Presenter / Participant">Presenter / Participant</Link>
                                    <Link to="/apply" className="dropdown-item" title="Co-Chair / Keynote">Co-Chair / Keynote</Link>
                                    <Link to="/academics-partner" className="dropdown-item" title="Academics Partner">Academics Partner</Link>
                                    <Link to="/apply" className="dropdown-item" title="Scientific Reviewer">Scientific Reviewer</Link>
                                    <Link to="/journal-editorial-board" className="dropdown-item" title="Apply for Journal Editorial Board">Apply for Journal Editorial Board</Link>
                                    <Link to="/media-partner" className="dropdown-item" title="Media Partner Apply">Media Partner Apply</Link>
                                    <Link to="/ambassadors-apply" className="dropdown-item" title="Country Ambassador">Country Ambassador</Link>
                                    <Link to="/sponsor" className="dropdown-item" title="Sponsor Apply">Sponsor Apply</Link>
                                    <Link to="/present-language" className="dropdown-item" title="Present Language">Present Your Language</Link>
                                </div>
                            </li>

                            <li className="dropdown">
                                <a href="#" className="nav-item nav-link" data-toggle="dropdown" title="Research Library">Research Library <i className="fas fa-caret-down"></i></a>
                                <div className="dropdown-menu">
                                    <Link to="/research-library" className="dropdown-item" title="Library"> Library</Link>
                                    <Link to="/proceedings" className="dropdown-item" title="Past Proceedings">Past Proceedings</Link>
                                    <a href="#" className="dropdown-item" title="Paper Submition"> Paper Submition</a>
                                    <Link to="/abstract-guideline" className="dropdown-item" title="Abstract Guideline">Abstract Guideline</Link>
                                    <Link to="/fullpaper-guideline" className="dropdown-item" title="Full Paper Guideline">Full Paper Guideline</Link>
                                    <a href="#" className="dropdown-item" title="Presentation Guideline">Presentation Guideline</a>
                                    <a href="#" className="dropdown-item" title="Journal Manuscript">Journal Manuscript</a>
                                </div>
                            </li>

                            <li className="dropdown">
                                <a href="#" className="nav-item nav-link" data-toggle="dropdown">History<i className="fas fa-caret-down" title="History"></i></a>
                                <div className="dropdown-menu">
                                    <Link to="/past-conferences" className="dropdown-item" title="Past Conferences">Past Conferences</Link>
                                    <Link to="/past-speakers" className="dropdown-item" title="Past Co-chairs and Keynote Speakers">Co-chairs and Keynote Speakers</Link>
                                    <Link to="/past-presenters" className="dropdown-item" title="Past Presenters">Past Presenters</Link>
                                    <Link to="/awards" className="dropdown-item" title="Past Award Winners">Past Award Winners</Link>
                                    <Link to="/past-scientific-committee" className="dropdown-item" title="Past Scientific Committee">Past Scientific Committee</Link>
                                    <a href="#" className="dropdown-item" title="Video Gallery">Video Gallery</a>
                                    <a href="#" className="dropdown-item" title="Image Gallery">Image Gallery</a>
                                </div>
                            </li>

                            <li className="dropdown">
                                <a href="#" className="nav-item nav-link" data-toggle="dropdown">Contact <i className="fas fa-caret-down"></i></a>
                                <div className="dropdown-menu meg-menu">
                                    <div className="row">
                                        <div className="col-md-6">
                                            <Link to="/contact-us" className="dropdown-item" title="Contact">Contact Us</Link>
                                            <Link to="/apply-visa" className="dropdown-item" title="Visa Apply">Visa Apply</Link>
                                            <Link to="/conference-accommodations" className="dropdown-item" title="Accommodation">Accommodation</Link>
                                            <Link to="/conference-tour" className="dropdown-item" title="Conference Tour">Conference Tour</Link>
                                            <a href="https://www.garitour.com/" target="_blank" className="dropdown-item" title="Visit Sri Lanka">Visit Sri Lanka</a>
                                        </div>
                                        <div className="col-md-6">
                                            <Link to="/conference-venue" className="dropdown-item" title="Venue">Venue</Link>
                                            <a href="#" className="dropdown-item" title="Alumini">Alumini</a>
                                            <Link to="/faq" className="dropdown-item" title="FAQ">FAQ</Link>
                                            <a href="#" className="dropdown-item" title="Sponsors">Sponsors</a>
                                            <a href="#" className="dropdown-item" title="Donation">Donation</a>
                                        </div>
                                    </div>
                                </div>
                            </li>

                            <li><Link className="nav-item nav-link" to="/login" title="Login">Login</Link></li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;
