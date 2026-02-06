import { useEffect, useState } from "react";

export const FormItemsView = ({ handler }) => {

    const [formItemState, setFormItemState] = useState({
        product: '',
        price: '',
        quantity: ''

    });
    const { product, price, quantity } = formItemState;

    useEffect(() => {
        // console.log('El precio cambio');

    }, [price]);

    useEffect(() => {
        // console.log('FormItemState cambio');

    }, [formItemState]);

    const onInputChange = ({ target: { name, value } }) => {

        // console.log(name);
        // console.log(value);

        setFormItemState({

            ...formItemState,
            [name]: value // Computed Property Names target.name es el nombre del input que se esta modificando
        });

    }

    const onInvoiceItemSubmit = (event) => {
        event.preventDefault();//Evita que el formulario se envie o no se actualice la pagina

        if (product.trim().length <= 1) return;
        if (price.trim().length <= 1) return;
        if (isNaN(price.trim())) return;
        if (quantity.trim().length < 1) {
            alert('La cantidad no puede ser 0');
            return;
        }
        if (isNaN(quantity.trim())) {
            console.log('La cantidad debe ser un numero');
            alert('La cantidad debe ser un numero');
            return;
        }

        handler(formItemState);

        setFormItemState({
            product: '',
            price: '',
            quantity: ''

        });
    }

    return (
        <>
            <form className="w-50" onSubmit={onInvoiceItemSubmit}>
                <input type="text" name="product" value={product}
                    placeholder="Producto" className="form-control m-3" onChange={onInputChange} />

                <input type="text" name="price" value={price}
                    placeholder="Precio" className="form-control m-3" onChange={onInputChange} />

                <input type="text" name="quantity" value={quantity}
                    placeholder="Cantidad" className="form-control m-3" onChange={event => onInputChange(event)} />
                <button className="btn btn-primary m-3" type="submit">
                    Agregar Producto
                </button>

            </form>

        </>

    )
}