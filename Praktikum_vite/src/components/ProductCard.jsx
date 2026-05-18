function ProductCard({

  item,
  onClick,

}) {

  return (

    <div
      className="card"
      onClick={onClick}
    >

      <div className="image-wrapper">

        <img
          src={item.image}
          alt={item.name}
        />

        <span className="badge">
          {item.badge}
        </span>

      </div>

      <div className="card-body">

        <h2>{item.name}</h2>

        <p>
          {item.description}
        </p>

        <div className="bottom-row">

          <h3>
            Rp {item.price}
          </h3>

          <button>
            Detail
          </button>

        </div>

      </div>

    </div>

  );
}

export default ProductCard;