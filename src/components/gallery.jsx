import { Image } from "./image";
import React from "react";

export const Gallery = (props) => {
    return (
        <div id="portfolio" className="text-center">
            <div className="container">
                <div className="section-title">
                    <h2>Gallery</h2>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit
                        duis sed dapibus leonec.
                    </p>
                </div>

                {/* 1. Ensure the 'row' is the immediate parent of the 'col' elements.
          2. 'g-4' adds the gutter (spacing) between items.
        */}
                <div className="row g-0">
                    {props.data
                        ? props.data.map((d, i) => (
                              <div
                                  key={`${d.title}-${i}`}
                                  /* col-md-4 ensures 3 items per row on medium screens and up (12/4 = 3).
                    col-sm-6 ensures 2 items per row on tablets.
                    col-12 ensures 1 item per row on mobile.
                  */
                                  className="col-12 col-sm-6 col-md-4"
                              >
                                  <Image
                                      title={d.title}
                                      largeImage={d.largeImage}
                                      smallImage={d.smallImage}
                                  />
                              </div>
                          ))
                        : "Loading..."}
                </div>
            </div>
        </div>
    );
};
