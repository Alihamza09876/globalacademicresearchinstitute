import React from 'react';
import { Link } from 'react-router-dom';

const ContactUs = () => {
    return (
        <section className="content">
            <div className="b-c">
                <div className="container">
                    <div className="row">
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                                <li className="breadcrumb-item active" aria-current="page">Contact Us</li>
                            </ol>
                        </nav>
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="row">
                    <div className="col-md-12 pl-0">
                        <div className="year-div">
                            <div className="container">
                                <div className="row">
                                    <div className="col-12 contact-us">
                                        <div className="row pt-3 pb-3 mb-4">
                                            <div className="col-lg-4 col-4 pl-0">
                                                <h6>ADDRESS :</h6>
                                                <address>
                                                    <strong>Global Academic Research Institute</strong> <br />
                                                    87/23 A<br />
                                                    Kohilakotuwa Rd,Neelammahara,<br />
                                                    Maharagama, Colombo<br />
                                                    Sri Lanka
                                                </address>
                                                <p className="m-0"><i className="fa fa-envelope" aria-hidden="true"></i>
                                                    <a href="mailto:helpdesk@gariteam.com" className="text-dark">helpdesk@gariteam.com</a>
                                                </p>
                                                <p className="m-0"><i className="fa fa-phone-square" aria-hidden="true"></i>
                                                    <a title="(+94) 812 849 268" href="tel:(+94)812849268" className="text-dark">(+94)812 849 268</a>
                                                </p>
                                                <p className="m-0"><i className="fa fa-phone-square" aria-hidden="true"></i>
                                                    <a title="(+94)77 394 0838" href="tel:(+94)773940838" className="text-dark">(+94)77 394 0838</a>
                                                </p>
                                                <div className="social-icon">
                                                    <a target="_blank" href="https://www.facebook.com/Global-Academic-Research-Institute-1202701649759659/" title="Facebook">
                                                        <i className="fab fa-facebook"></i> </a>
                                                    <a target="_blank" href="https://twitter.com/GARIConferences" title="twitter"><i className="fab fa-twitter"></i> </a>
                                                    <a target="_blank" href="https://www.youtube.com/channel/UCVwRdjO4cWe5ms_ipCM0hdQ" title="youtube"><i className="fab fa-youtube"></i></a>
                                                    <a target="_blank" href="https://www.linkedin.com/company-beta/7930738/" title="linkedin"><i className="fab fa-linkedin"></i> </a>
                                                    <a href="#"> <i className="fab fa-google-plus"></i></a>
                                                </div>

                                                <div className="map-div">
                                                    <iframe src="https://snazzymaps.com/embed/56871" width="100%" height="300px" style={{ border: 'none' }}></iframe>
                                                </div>

                                            </div>
                                            <div className="col-lg-8 col-8 contct-form">
                                                <h6 className="">Get In touch</h6>
                                                <p>We would love to hear from you! We appreciate that sometimes you cant
                                                    always find what you are looking for. Or it may be that no matter
                                                    how good a web site is, it still doesnt answer a specific question
                                                    or clarify a particular issue. Whatever it is you need to talk to us
                                                    about, please fill out this form and we will get in touch with you
                                                    within 48 hours (excluding weekends and bank holidays). </p>

                                                <form action="https://globalacademicresearchinstitute.com/contact-us" method="POST">
                                                    <input type="hidden" name="_token" value="dummy_token" autoComplete="off" />
                                                    <div className="form-group">
                                                        <label htmlFor="subject">What Kind of Question Do You Need Help With?</label>
                                                        <select className="form-control custom-select my-1 mr-sm-2" name="subject" id="subject">
                                                            <option value="General Inquiry">General Inquiry</option>
                                                            <option value="About Conference">About Conference</option>
                                                            <option value="About Research Library">About Research Library</option>
                                                            <option value="Accommodation, Airport Transport, PostConference Tour">Accommodation, Airport Transport, PostConference Tour</option>
                                                            <option value="Journal Publication & Academic Affiliation">Journal Publication & Academic Affiliation</option>
                                                            <option value="Other">Other</option>
                                                        </select>
                                                    </div>

                                                    <div className="form-row mb-3">
                                                        <div className="col-sm-6 ">
                                                            <label htmlFor="name" className="control-label">Name</label>
                                                            <input type="text" name="name" id="name" className="form-control" placeholder="Enter Name" />
                                                            <span className="text-danger"></span>
                                                        </div>
                                                        <div className="col-sm-6 ">
                                                            <label htmlFor="email" className="control-label">Email</label>
                                                            <input type="text" name="email" id="email" className="form-control" placeholder="Enter Email" />
                                                            <span className="text-danger"></span>
                                                        </div>
                                                    </div>

                                                    <div className="form-row mb-3">
                                                        <div className="col ">
                                                            <label htmlFor="mobile" className="control-label">Contact Number</label>
                                                            <input type="text" name="mobile" id="mobile" className="form-control" placeholder="Enter Phone" />
                                                            <span className="text-danger"></span>
                                                        </div>

                                                        <div className="col ">
                                                            <label htmlFor="company">Name of University / Institution / Company:</label>
                                                            <input type="text" name="company" id="company" className="form-control" placeholder="Name of University / Institution / Company" />
                                                            <span className="text-danger"></span>
                                                        </div>
                                                    </div>

                                                    <div className="form-group ">
                                                        <label htmlFor="message" className="control-label">Please place your question or enquiry in this box. Try and give as much detail as you can. This will help us direct it to the person most able to respond to you.</label>
                                                        <textarea name="message" id="message" className="form-control" placeholder="Enter Message"></textarea>
                                                        <span className="text-danger"></span>
                                                    </div>

                                                    <div className="form-group">
                                                        <button type="submit" className="btn btn-primary">Contact Us</button>
                                                    </div>
                                                </form>

                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactUs;
