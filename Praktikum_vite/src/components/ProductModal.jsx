function ProductModal({

  product,
  onClose,

}) {

  return (

    <div
      className="modal-overlay"
      onClick={onClose}
    >

      <div
        className="modal"
        onClick={(e)=>
          e.stopPropagation()
        }
      >

        <img
          src={product.image}
          alt={product.name}
        />

        <div className="modal-content">

          <span className="badge">
            {product.badge}
          </span>

          <h1>
            {product.name}
          </h1>

          <p>
            {product.description}
          </p>

          <h2>
            Rp {product.price}
          </h2>

          <button onClick={onClose}>
            Tutup
          </button>

        </div>

      </div>

    </div>

  );
}

export default ProductModal;