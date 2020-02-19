import styled from 'styled-components';

export const ButtonContainer = styled.button`
text-transform: capitalize;
font-size:1.4 rem;
background: transparent;
border:0.05rem solid var(--lightBlue); 
border-color : ${props=>props.cart ? "var(--mainGreen)" : "var(--darkBlue)"};
color: ${props=>props.cart ? "var(--mainGreen)" : "var(--darkBlue)"};
border-radius:0.5rem;
padding: 0.2rem 0.5rem;
cursor: pointer;
margin: 0.2rem 0.5rem 0.2rem 0;
transition:all 0.5s ease-in-out;
&:hover{
    background: ${props=>props.cart ? "var(--mainGreen)" : "var(--lightBlue)"};
    color: var(--mainBlue);
}
&:focus{
    outline:none;
}
`

export const NabWrapper = styled.nav`
//background: var(--mainBlue);
background: white;
.nav-link{
    //color: var(--mainWhite) !important;
    color : #2C6CE1 !important;
    font-size: 1.3 rem;
    text-transform: capitalize !important;
}
`

export const ProductWrapper = styled.div`
.card{
    border : 1px solid rgba(0,0,0,0.1) !important;
    border-color : transparent;
    transition : all 1s linear;
}
.card-footer{
    background : transparent;
    border-top : transparent;
    transition : all 1s linear;
}
&:hover{
    .card{
        //border:0.04rem solid rgba(0,0,0,0.2);
        box-shadow: 3px 3px 6px 0px rgba(0,0,0,0.2);
    }
    .card-footer{
        background:rgba(247,247,247)
    }
}
.img-container{
    position:relative;
    overflow: hidden;
}
.card-img-top{
    transition : all 1s linear;
}
.img-container:hover .card-img-top{
    transform : scale(1.2)
}
.cart-btn{
    position:absolute;
    bottom:0;
    right:0;
    padding:0.2rem 0.4rem;
    background: var(--lightBlue);
    border:none;
    color: var(--mainWhite);
    font-size: 2rem;
    border-radius: 0.5rem 0 0 0;
    transform: translate(100%, 100%);
    transition : all 1s linear;
}
.img-container:hover .cart-btn{
    transform: translate(0,0);
}
.cart-btn:hover{
   color: var(--mainBlue)
   cursor: pointer
}
`

export const ModalContainer = styled.div`
    position : fixed;
    top : 0;
    left : 0;
    right : 0;
    bottom : 0;
    background : rgba(0,0,0,0.3);
    display : flex;
    align-items : center;
    justify-content : center;
    #modal{
        background : var(--mainWhite)
    }
`