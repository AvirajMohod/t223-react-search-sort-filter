import React from 'react'

export default function DisplayProduct(props) {
  let products = props.productsArray
  console.log(products);


  
  return (
    <div>
     <div className='row'>
      {products.map(product =>{return(
        <div key={product.id} className="card" style={{width:"18rem"}}>
           <img src="..." className="card-img-top" alt="..."/>
      <div className="card-body">
      <h5 className="card-title">Card title</h5>
      <p className='card-text'>{product.category}</p>
    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="https://facebook.com" className="btn btn-primary">Go somewhere</a>
  </div>
</div>
      )})}
     </div>
    </div>
  )
}


{/* <select class="form-select" aria-label="Default select example">
  <option selected>Open this select menu</option>
  <option value="1">One</option>
  <option value="2">Two</option>
  <option value="3">Three</option>
</select> */}