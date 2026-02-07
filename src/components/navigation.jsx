import React, { useState, useEffect } from "react";

export const Navigation = () => {
    const [activeSection, setActiveSection] = useState("page-top");

    useEffect(() => {
        const sections = [
            "features",
            "about",
            "services",
            "portfolio",
            "testimonials",
            "team",
            "contact",
        ];
        const observerOptions = { rootMargin: "-20% 0px -70% 0px" };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) setActiveSection(entry.target.id);
            });
        }, observerOptions);

        sections.forEach((id) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <nav
            id="menu"
            className="navbar navbar-expand-lg navbar-light fixed-top"
        >
            <div className="container">
                <a className="navbar-brand page-scroll" href="#page-top">
                    React Landing Page
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarsMain"
                    aria-controls="navbarsMain"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarsMain">
                    <ul className="navbar-nav ms-auto">
                        {[
                            { id: "features", label: "Features" },
                            { id: "about", label: "About" },
                            { id: "services", label: "Services" },
                            { id: "portfolio", label: "Gallery" },
                            { id: "testimonials", label: "Testimonials" },
                            { id: "team", label: "Team" },
                            { id: "contact", label: "Contact" },
                        ].map((link) => (
                            <li className="nav-item" key={link.id}>
                                <a
                                    href={`#${link.id}`}
                                    className={`nav-link page-scroll ${activeSection === link.id ? "active" : ""}`}
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    );
};
