export const invoice = {
    id: 1,
    name: 'Componentes PC',
    client: {
        name: 'Carincho',
        lastName: 'Diaz',
        address: {
            country: 'Mexico',
            city: 'Ciudad de México',
            street: 'Av. Reforma 123',
            number: 12
        }

    },
    company: {
        name: 'Tech Solutions S.A. de C.V.',
        fiscalNumber: 'TS123456789',
        address: {
            country: 'Mexico',
            city: 'Ciudad de México',
            street: 'Calle Tecnológica 456',
            number: 34
        }
    },
    items : [
        {
            id: 1,
            product:'CPU Intel i7',
            price: 1499.99,
            quantity: 1
        },
        {
            id: 2,
            product:'Corsair Keyborard Mecanico',
            price: 150,
            quantity: 2
        },
        {
            id: 3,
            product:'Monitor LG 24',
            price: 350,
            quantity: 1
        },


        ]
}