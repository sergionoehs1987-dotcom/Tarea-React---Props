import style from  './Cart.module.css'


const Cart = ({ title, description, price, price_new, productImage }) => {
  return (
   <section className={style["product-card"]}>
      <div className={style["product-image"]}>
        <img
          src={productImage}
          alt="Producto"
        />
      </div>
      <div className={style["product-info"]}>
        <h3 className={style["product-name"]}>{title}</h3>
        <p className={style["product-description"]}>
          {description}
        </p>
        <div className={style["product-price"]}>
          <span className={style["price-old"]}>{price} </span>
          <span className={style["price-new"]}>{price_new} </span>
        </div>
        <button className={style["add-to-cart"]}>Añadir al carrito</button>
      </div>
    </section>



  );
};

export default Cart;

