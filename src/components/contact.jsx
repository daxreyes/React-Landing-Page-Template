import { useState } from "react";
import emailjs from "emailjs-com";
import React from "react";

const initialState = {
    name: "",
    email: "",
    message: "",
};

export const Contact = (props) => {
    const [{ name, email, message }, setState] = useState(initialState);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setState((prevState) => ({ ...prevState, [name]: value }));
    };

    const clearState = () => setState({ ...initialState });

    const handleSubmit = (e) => {
        e.preventDefault();

        /* Replace below with your own Service ID, Template ID and Public Key
      from your EmailJS account
    */
        emailjs
            .sendForm(
                "YOUR_SERVICE_ID",
                "YOUR_TEMPLATE_ID",
                e.target,
                "YOUR_PUBLIC_KEY",
            )
            .then(
                (result) => {
                    console.log(result.text);
                    clearState();
                },
                (error) => {
                    console.log(error.text);
                },
            );
    };

    return (
        <div>
            <div id="contact">
                <div className="container">
                    {/* Main Row: Keeps Form and Info side-by-side */}
                    <div className="row">
                        {/* Left Side: Form Section (8 Columns) */}
                        <div className="col-md-8">
                            <div className="section-title">
                                <h2>Get In Touch</h2>
                                <p>
                                    Please fill out the form below to send us an
                                    email and we will get back to you as soon as
                                    possible.
                                </p>
                            </div>
                            <form name="sentMessage" onSubmit={handleSubmit}>
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={name}
                                                className="form-control"
                                                placeholder="Name"
                                                required
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <div className="form-group">
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={email}
                                                className="form-control"
                                                placeholder="Email"
                                                required
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <div className="form-group">
                                        <textarea
                                            name="message"
                                            id="message"
                                            value={message}
                                            className="form-control"
                                            rows="4"
                                            placeholder="Message"
                                            required
                                            onChange={handleChange}
                                        ></textarea>
                                    </div>
                                </div>
                                <div id="success"></div>
                                <button
                                    type="submit"
                                    className="btn btn-custom btn-lg"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Right Side: Contact Info (3 Columns + 1 Column Offset) */}
                        <div className="col-md-3 offset-md-1 contact-info">
                            <div className="contact-item">
                                <h3>Contact Info</h3>
                                <p>
                                    <span>
                                        <i className="fas fa-map-marker-alt"></i>{" "}
                                        Address
                                    </span>
                                    <br />
                                    {props.data
                                        ? props.data.address
                                        : "loading"}
                                </p>
                            </div>
                            <div className="contact-item">
                                <p>
                                    <span>
                                        <i className="fas fa-phone"></i> Phone
                                    </span>{" "}
                                    <br />
                                    {props.data ? props.data.phone : "loading"}
                                </p>
                            </div>
                            <div className="contact-item">
                                <p>
                                    <span>
                                        <i className="fas fa-envelope"></i>{" "}
                                        Email
                                    </span>{" "}
                                    <br />
                                    {props.data ? props.data.email : "loading"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Section: Social Icons */}
                    <div className="row">
                        <div className="col-md-12">
                            <div className="social">
                                {/* - d-flex: enables flexbox
                            - justify-content-center: centers them horizontally
                            - list-unstyled: removes bullet points
                            - p-0: removes default padding
                          */}
                                <ul className="d-flex justify-content-center list-unstyled p-0">
                                    <li className="mx-3">
                                        <a
                                            href={
                                                props.data
                                                    ? props.data.facebook
                                                    : "/"
                                            }
                                        >
                                            <i className="fab fa-facebook-f"></i>
                                        </a>
                                    </li>
                                    <li className="mx-3">
                                        <a
                                            href={
                                                props.data
                                                    ? props.data.twitter
                                                    : "/"
                                            }
                                        >
                                            <i className="fab fa-twitter"></i>
                                        </a>
                                    </li>
                                    <li className="mx-3">
                                        <a
                                            href={
                                                props.data
                                                    ? props.data.youtube
                                                    : "/"
                                            }
                                        >
                                            <i className="fab fa-youtube"></i>
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Section */}
            <div id="footer">
                <div className="container text-center">
                    <p>
                        &copy; 2026 Issaaf Kattan React Land Page Template.
                        Design by{" "}
                        <a href="http://www.templatewire.com" rel="nofollow">
                            TemplateWire
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
};
