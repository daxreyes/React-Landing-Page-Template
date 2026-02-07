export const Testimonials = (props) => {
    return (
        <div id="testimonials">
            <div className="container">
                <div className="section-title text-center">
                    <h2>What our clients say</h2>
                </div>
                <div className="row g-4">
                    {props.data
                        ? props.data.map((d, i) => (
                              <div key={`${d.name}-${i}`} className="col-md-4">
                                  <div className="testimonial d-flex align-items-start">
                                      <div className="testimonial-image flex-shrink-0">
                                          <img
                                              src={d.img}
                                              className="img-fluid rounded-circle"
                                              alt=""
                                          />
                                      </div>
                                      <div className="testimonial-content ms-3">
                                          <p>"{d.text}"</p>
                                          <div className="testimonial-meta">
                                              {" "}
                                              - {d.name}{" "}
                                          </div>
                                      </div>
                                  </div>
                              </div>
                          ))
                        : "loading"}
                </div>
            </div>
        </div>
    );
};
