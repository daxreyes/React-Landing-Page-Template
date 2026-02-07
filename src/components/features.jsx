export const Features = (props) => {
    return (
        <div id="features" className="text-center">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-10 section-title">
                        <h2>Features</h2>
                    </div>
                </div>
                <div className="row g-4">
                    {" "}
                    {/* g-4 adds spacing between items */}
                    {props.data
                        ? props.data.map((d, i) => (
                              <div
                                  key={`${d.title}-${i}`}
                                  className="col-6 col-md-3"
                              >
                                  <i className={d.icon}></i>
                                  <h3>{d.title}</h3>
                                  <p>{d.text}</p>
                              </div>
                          ))
                        : "Loading..."}
                </div>
            </div>
        </div>
    );
};
