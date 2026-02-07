import React from "react";

export const Team = (props) => {
    return (
        <div id="team" className="text-center">
            <div className="container">
                {/* Fixed: Replaced col-md-offset-2 with offset-md-2 */}
                <div className="row">
                    <div className="col-md-8 offset-md-2 section-title">
                        <h2>Meet the Team</h2>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit duis sed dapibus leonec.
                        </p>
                    </div>
                </div>

                {/* Fixed: Changed id="row" to className="row" and added spacing g-4 */}
                <div className="row g-4 justify-content-center">
                    {props.data
                        ? props.data.map((d, i) => (
                              <div
                                  key={`${d.name}-${i}`}
                                  className="col-12 col-sm-6 col-md-3 team"
                              >
                                  {/* BS5: 'thumbnail' is now 'card' or just custom styles */}
                                  <div className="thumbnail">
                                      <img
                                          src={d.img}
                                          alt={d.name}
                                          className="team-img img-fluid rounded-circle"
                                      />
                                      <div className="caption">
                                          <h4>{d.name}</h4>
                                          <p>{d.job}</p>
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
