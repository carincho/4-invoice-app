import React, { useEffect, useState } from "react";
import { getInvoice, calculateTotal } from "./services/getInvoice";
import { InvoiceView } from "./components/InvoiceView";
import { ClientView } from "./components/ClientView";
import { CompanyView } from "./components/CompanyView";
import { ListItemsView } from "./components/ListItemsView";
import { TotalView } from "./components/TotalView";
import { FormItemsView } from "./components/FormItemsView";

//Para reestructurar con : se puede dar un alias al nombre original
// por la iteracio el tr son varias filas hay que ponerle un key unico

const invoiceInitial = { //Se requiere un estado inicial el esqueleto con valores default
    id: 0,
    name: '',
    client: {
        name: '',
        lastName: '',
        address: {
            country: '',
            city: '',
            street: '',
            number: 0
        }

    },
    company: {
        name: '',
        fiscalNumber: '',
        address: {
            country: '',
            city: '',
            street: '',
            number: 0
        }
    },
    items : []
};


export const InvoiceApp = () => {

    const [activeForm, setActiveForm] = useState(false);
    const [total, setTotal] = useState(0);
    //Los useState tienen que estar en el comienzo
    const [counter, setCounter] = useState(4);
    const [invoice, setInvoice] = useState(invoiceInitial);
    const [items, setItems] = useState([]); //items es el se itera en el componente y el initial hay que renombrarlo por que ya existe

     const { id, name, client, company } = invoice; 
//Con esto solo se ejecuta una vez para obtener los datos de la factura
    useEffect(() => {

        const data = getInvoice();
        console.log(data);
        setInvoice(data);
        setItems(data.items);

    }, [])// el [] es dependencia el useEffect es un evento y se va a ejecutar cuando se crea el componente

    //Se ejecuta cada vez que se cambia el precio

    

    // useEffect(() => {
    //     console.log('El counter cambio');

    // }, [counter]);
    
    useEffect(() => {
        // console.log('El item cambiaron');
        setTotal(calculateTotal(items))


    }, [items]);

    // const [productValue, setProductValue] = useState('');
    // const [priceValue, setPriceValue] = useState('');
    // const [quantityValue, setQuantityValue] = useState('');

    

    // const onPriceChange = ({ target }) => {

    //     setPriceValue(target.value);
    // }

    // const onQuantityChange = ({ target }) => {

    //     setQuantityValue(target.value);
    // }

    const handlerAddItems = ({product, price, quantity}) => {
       
        setItems([...items, {
            id: counter,
            product: product.trim(),
            price: +price.trim(),
            quantity: parseInt(quantity.trim(), 10)
        }]);// hay que poner el nombre del atributo como en el objeto original
       
        setCounter(counter + 1);
    }

    const onActiveForm = () => {

        setActiveForm(!activeForm);
    }

    const handlerDeleteItem = (id) => {

        setItems(items.filter(item => item.id !== id))

    }
    return (
        <>



            <div className="container">
                <div className="card my-4">
                    <div className="card-header">
                        Ejemplo Factura
                    </div>
                    <div className="card-body">

                        <InvoiceView id={id} name={name} />
                        <div className="row my-3">
                            <div className="col">

                                <ClientView title="Datos del Cliente" client={client} />

                            </div>
                            <div className="col">
                                <CompanyView title="Datos de la Empresas" company={company} />

                            </div>
                        </div>
                        <ListItemsView title="Listado de Productos" items={items} handlerDeleteItem={ id => handlerDeleteItem(id) } />
                        <TotalView total={total}></TotalView>
                        <button className="btn btn-secondary"
                        onClick={onActiveForm}>{!activeForm? 'Mostrar Item': 'Ocultar Item'}</button>
                        {!activeForm || <FormItemsView handler={handlerAddItems}/>}
                        {/* /* Otra forma de de decir si es 
                        falso no imprime nada de lo contrario muestra el formulario se llama operador ternario simplificado */}
                        
                       
                    </div>
                </div>
            </div>
        </>
    )
}