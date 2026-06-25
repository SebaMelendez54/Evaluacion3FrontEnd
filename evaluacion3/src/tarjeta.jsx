function TarjetaCafe({ cantidad }) {
  const nombreCafe = "Capuchino";
  const precio = 2690;

  const total = precio * cantidad;

  return (
    <div className="tarjeta">
      <img
        src="https://images.pexels.com/photos/434213/pexels-photo-434213.jpeg?cs=srgb&dl=aroma-aromatic-art-434213.jpg&fm=jpg"
        alt="Café"
        width="250"
      />

      <h2>{nombreCafe}</h2>

      <p>Precio: ${precio}</p>

      <p>Cantidad: {cantidad}</p>

      <p>
        <strong>Total a pagar: ${total}</strong>
      </p>
    </div>
  );
}

export default TarjetaCafe;