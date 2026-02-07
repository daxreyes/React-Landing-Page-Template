export const Services = (props) => {
    return (
        <div id="services" className="text-center">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-8 section-title">
                        <h2>Our Services</h2>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit...
                        </p>
                    </div>
                </div>
                <div className="row g-5">
                    {props.data
                        ? props.data.map((d, i) => (
                              <div key={`${d.name}-${i}`} className="col-md-4">
                                  <i className={d.icon}></i>
                                  <div className="service-desc">
                                      <h3>{d.name}</h3>
                                      <p>{d.text}</p>
                                  </div>
                              </div>
                          ))
                        : "loading"}
                </div>
            </div>
        </div>
    );
};
