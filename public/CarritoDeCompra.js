$(document).ready(function () {
  cerrarCarritoCompra();
  quitarProducto();
  vaciarCarrito();
  detallesDeCompra();
  actualizarTotalCarrito();
});

function cerrarCarritoCompra() {
  $("#btnCancelarCarrito").click(function () {
    vaciarCarrito();
  });
}

function recibirDatosProducto(producto) {
  try {
    const pedidoHTML = `
            <div class="pedido" data-subtotal="${parseFloat(producto.total)}">
                <div class="nombre">${producto.nombre}</div>
                <div class="detalle">
                    <div class="datos">
                        <div class="marca"><span>Marca: </span>${
                          producto.marca
                        }</div>
                        <div class="cantidad"><span>Cant: </span>${
                          producto.cantidad
                        }</div>
                        <div class="talla"><span>Talla: </span>${
                          producto.talla
                        }</div>
                        <div class="subtotal"><span>Sub.To: </span>${
                          producto.total
                        }</div>
                    </div>
                    <button type="submit" class="btn quitar" id="btnQuitar">Quitar</button>
                </div>
            </div>
        `;
    $("#contenedorCompras").append(pedidoHTML);
    actualizarTotalCarrito();
  } catch (error) {
    console.error("Error al recibir datos del producto:", error);
  }
}
function quitarProducto() {
  $(document).on("click", "#btnQuitar", function () {
    $(this).closest(".pedido").remove();
    actualizarTotalCarrito();
    console.log("Producto eliminado del carrito");
  });
}

function vaciarCarrito() {
  $("#contenedorCompras").empty();
  actualizarTotalCarrito();
  console.log("Carrito vaciado");
}
function actualizarTotalCarrito() {
  let totalCarrito = 0;
  $(".contenedor-compras .pedido").each(function () {
    let subtotal = parseFloat($(this).data("subtotal"));
    if (isNaN(subtotal)) {
      console.error(
        `Error al calcular el subtotal: '${subtotal}' no es un número válido`
      );
    } else {
      totalCarrito += subtotal;
    }
  });
  $("#totalCarrito").text(`${totalCarrito.toFixed(2)} .S`);
}

function detallesDeCompra() {
  $("#btnContinuarPedido").click(async function () {
    const productos = [];
    $(".contenedor-compras .pedido").each(function () {
      const producto = {
        nombre: $(this).find(".nombre").text().trim(),
        marca: $(this).find(".marca").text().replace("Marca: ", "").trim(),
        cantidad: $(this).find(".cantidad").text().replace("Cant: ", "").trim(),
        talla: $(this).find(".talla").text().replace("Talla: ", "").trim(),
        subtotal: $(this).data("subtotal"),
      };
      productos.push(producto);
    });

    if (productos.length > 0) {
      try {
        const response = await fetch("/guardar-carrito", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            productos,
          }),
        });

        if (!response.ok) {
          throw new Error("Error al enviar los datos al servidor");
        }

        $(window.parent.document)
          .find("#CarritoDeCompra")
          .removeClass("active");
        $(window.parent.document).find("#DetallesDeCompra").addClass("active");
      } catch (error) {
        console.error("Error al enviar el carrito al servidor:", error);
        alert(
          "Hubo un problema al continuar con la compra. Por favor, inténtelo de nuevo."
        );
      }
    } else {
      alert(
        "El carrito está vacío. Por favor, añade productos antes de continuar."
      );
    }
  });
}
