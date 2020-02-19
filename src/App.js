import React, { Component } from 'react';
import {Switch,Route} from 'react-router-dom'; 
import './styles/App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './component/Navbar';
import ProductList from './component/ProductList';
import Details from './component/Details';
import Cart from './component/Cart';
import About from './component/AboutUs';
import Contact from './component/ContactUs';
import Default from './component/Default';
import Modal from './component/modal';
import Footer from './component/Footer';

class App extends Component {
  render(){
    return (
      <React.Fragment>
        <Navbar />
        <Switch>
          <Route exact path="/" component={ProductList} />
          <Route path="/details" component={Details} />
          <Route path="/cart" component={Cart} />
          <Route path="/aboutus" component={About} />
          <Route path="/contactus" component={Contact} />
          <Route component={Default} />
        </Switch>
        <Modal />
        <Footer />
      </React.Fragment>
    );
  }
}

export default App;
