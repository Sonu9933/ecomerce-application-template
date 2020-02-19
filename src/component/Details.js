import React, { Component } from 'react';
import {ProductConsumer} from '../context';
import {Link} from 'react-router-dom';
import {ButtonContainer} from '../component/style-component';
import Title from './Title';

export default class Details extends Component {
    render() {
        return (
            <ProductConsumer>
                {value =>{
                   const {id,company,img,info,price,title,inCart} = value.detailProduct;
                   return(
                       <div className="container py-5 text-lightblue">
                           {/*title */}
                           <div className="row">
                               <div className="col-10 mx-auto text-center text-slanted my-5">
                                   <Title name="" title={title}></Title>
                               </div>
                           </div>
                           {/*end title */}
                           {/*product info */}
                           <div className="row">
                               <div className="col-10 mx-auto col-md-6 my-3 text-capitalize">
                               <div id="myCarousel" className="carousel slide" data-ride="carousel">
                                    {/* Indicators 
                                    <ol className="carousel-indicators">
                                        <li data-target="#myCarousel" data-slide-to="0" className="active"></li>
                                        <li data-target="#myCarousel" data-slide-to="1"></li>
                                        <li data-target="#myCarousel" data-slide-to="2"></li>
                                    </ol>*/}

                                     {/* Wrapper for slides */}
                                    <div className="carousel-inner">
                                        <div className="item active">
                                            <img src={img} alt="Product" style={{width:"100%"}} />
                                        </div>

                                        <div className="item">
                                            <img src={img} alt="Product" style={{width:"100%"}} />
                                        </div>
                                        
                                        <div className="item">
                                            <img src={img} alt="Product" style={{width:"100%"}} />
                                        </div>
                                    </div>

                                    {/* Left and right controls */}
                                    <a className="left carousel-control carousel-control-overide" href="#myCarousel" data-slide="prev">
                                    <span className="glyphicon glyphicon-chevron-left"></span>
                                    <span className="sr-only">Previous</span>
                                    </a>
                                    <a className="right carousel-control carousel-control-overide" href="#myCarousel" data-slide="next">
                                    <span className="glyphicon glyphicon-chevron-right"></span>
                                    <span className="sr-only">Next</span>
                                    </a>
                                </div>
                                   {/*<img src={img} className="img-fluid img-thumbnail" alt="product" />*/}
                                </div>
                                {/*product text */}
                               <div className="col-10 mx-auto col-md-6 my-3 text-capitalize">
                                    <h2 className="text-blue">model : {title}</h2>
                                    <h4 className="text-blue text-uppercase mt-3 mb-2">
                                        made by :  <span className="text-uppercase">{company}</span>
                                    </h4>   
                                     <h4 className="text-blue">
                                         price :
                                         <strong>
                                            <span> $</span>{price}
                                         </strong>
                                     </h4>
                                     <h4 className="text-capitalize text-blue mb-0">
                                         some info about product :
                                     </h4>
                                     <p className="text-muted lead mt-2">
                                         {info}
                                     </p>
                                     {/*button */}
                                     <div>
                                         <Link to='/'>
                                             <ButtonContainer>
                                                 back to product
                                             </ButtonContainer>
                                         </Link>
                                         <ButtonContainer 
                                            cart
                                            disabled={inCart ? true : false}
                                            onClick={()=>{
                                                value.addToCart(id);
                                                value.openModal(id);
                                            }}
                                         >
                                             {inCart ? "inCart" : "add to cart"}
                                         </ButtonContainer>
                                     </div>
                                </div>
                           </div>
                       </div>     
                   )
                }}
            </ProductConsumer>
        )
    }
}
