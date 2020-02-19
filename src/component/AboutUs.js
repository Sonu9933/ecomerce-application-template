import React, { Component } from 'react';

export default class Details extends Component {
    render() {
        return (
                       <div className="container py-5 text-lightblue">
                           {/*title
                           <div className="row">
                               <div className="col-10 mx-auto text-center text-slanted my-5">
                                    <h1>About us</h1>
                               </div>
                           </div>
                           end title */}
                           {/*Your info */}
                           <div className="row">
                               <div className="col-10 mx-auto col-md-6 my-3 text-capitalize">
                                   <img src="img/aboutus.jpg" className="img-fluid img-thumbnail" alt="product" />
                                </div>
                                {/*product text */}
                               <div className="col-10 mx-auto col-md-6 my-3 text-capitalize">
                                     <p className="text-muted lead">
                                     Lorem ipsum dolor amet offal butcher quinoa sustainable gastropub, echo park actually green juice sriracha paleo. Brooklyn sriracha semiotics, DIY coloring book mixtape craft beer sartorial hella blue bottle. Tote bag wolf authentic try-hard put a bird on it mumblecore. Unicorn lumbersexual master cleanse blog hella VHS, vaporware sartorial church-key cardigan single-origin coffee lo-fi organic asymmetrical. Taxidermy semiotics celiac stumptown scenester normcore, ethical helvetica photo booth gentrify.
                                     </p>
                                </div>
                           </div>
                       </div>     
                   )
                }
            }
