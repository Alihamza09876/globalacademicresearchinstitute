import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer>
            <div className="footer-head">
                <div className="container">
                    <div className="row">
                        <div className="col-sm-9">
                            <div className="row">
                                <div className="col-sm-4 pl-0">
                                    <Link to="/">
                                        <img src="/assets/images/front/logos/gariconference.png" className="img-thumbnail" title="GARI Logo" alt="GARI Logo" />
                                    </Link>
                                    <p>
                                        We established on 2010 as independent service provider then wider range of experience
                                        GARI became a powerful arm of scientific research conference organizer in the industry.
                                        Sri Lanka has more-than 2500 years long history of culture and Education, that exposure
                                        we share with world today.
                                    </p>
                                </div>

                                <div className="col-sm-4 pl-0">
                                    <div className="row">
                                        <div className="col-sm-6 d-inline-block">
                                            <h6>Help Desk</h6>
                                            <ul className="list-inline">
                                                <li><Link to="/faq" title="">FAQ</Link></li>
                                                <li><a href="https://www.garitour.com/" target="_blank" title="">Visit Sri Lanka</a></li>
                                                <li><a href="#" title="">Testimonials</a></li>
                                                <li><a href="#" title="">GARI Publications</a></li>
                                                <li><a href="#" title="">Research Library</a></li>
                                                <li><a href="#" title="">Blog</a></li>
                                            </ul>
                                        </div>

                                        <div className="col-sm-6 d-inline-block">
                                            <h6>Guidlines</h6>
                                            <ul className="list-inline">
                                                <li><a href="#" title="">Abstract</a></li>
                                                <li><a href="#" title="">Full Paper</a></li>
                                                <li><a href="#" title="">Publication</a></li>
                                                <li><a href="#" title="">Presentation</a></li>
                                                <li><a href="#" title="">Research Library</a></li>
                                                <li><a href="#" title="">Journl</a></li>
                                            </ul>
                                        </div>
                                        <div className="col-sm-12 d-inline-block">
                                            <h6>Payment Method</h6>
                                            <div className="display-td">
                                                <img className="img-responsive pull-right" src="/images/payment.png" alt="Payment Methods" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-sm-4">
                                    <h6>Contact Us</h6>
                                    <address>
                                        <strong>Global Academic Research Institute</strong><br />
                                        87/23 A, Kohilakotuwa Rd,Neelammahara,<br />
                                        Maharagama, Colombo<br />
                                        Sri Lanka
                                    </address>

                                    <address>
                                        <strong>Email : </strong>
                                        <a href="mailto:helpdesk@gariteam.com">helpdesk@gariteam.com</a>
                                    </address>
                                    <address>
                                        <strong>Call Us : </strong>
                                        <a title="(+94)773940838" href="tel:(+94)773940838">(+94) 77 394 0838</a>
                                    </address>

                                    <div className="social-icon">
                                        <a target="_blank" href="https://www.facebook.com/Global-Academic-Research-Institute-1202701649759659/" title="Facebook">
                                            <i className="fab fa-facebook"></i>
                                        </a>
                                        <a target="_blank" href="https://twitter.com/GARIConferences" title="twitter">
                                            <i className="fab fa-twitter"></i>
                                        </a>
                                        <a target="_blank" href="https://www.youtube.com/channel/UCVwRdjO4cWe5ms_ipCM0hdQ" title="youtube">
                                            <i className="fab fa-youtube"></i>
                                        </a>
                                        <a target="_blank" href="https://www.linkedin.com/company-beta/7930738/" title="linkedin">
                                            <i className="fab fa-linkedin"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-sm-3 pr-0 footer-newsletter">
                            <h6>GARI News Subscribe</h6>
                            <p>Subscribe to receive email notifications whenever new talks are published.</p>
                            <div className="form-group">
                                <label className="newsletter-signup-email">
                                    Your email address
                                </label>
                                <input className="form-control" size="16" />
                                <input className="button btn" value="Subscribe" type="submit" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer-services">
                <div className="container">
                    <div className="row">
                        <div className="col-sm-6 px-0">
                            <ul className="list-inline">
                                <li className="list-inline-item"><Link to="/privacy-policy" title="">Privacy Policy</Link></li>
                                <li className="list-inline-item"><Link to="/terms-and-conditions" title="">Terms & Condition</Link></li>
                                <li className="list-inline-item"><a href="#" title="">Cancellation & Refund Policy</a></li>
                            </ul>
                        </div>

                        <div className="col-sm-6 px-0">
                            <p className="pull-right">© Copyright 2015 GARI Conference. All Rights Reserved - Executed by <a target="_blank" href="#" title="GARI Team">GARI Team</a></p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
