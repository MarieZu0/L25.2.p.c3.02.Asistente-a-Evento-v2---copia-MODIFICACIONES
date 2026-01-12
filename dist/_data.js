const asistentes_data = [
    {
        nombre: "Ana Pérez",
        telefono: "0414-2000001",
        correo: "ana.perez@example.com",
        tipo: "estudiante",
        estado: "asistente",
        observacion: "Llegó puntual y se registró en la entrada"
    },
    {
        nombre: "Luis Gómez",
        telefono: "0414-2000002",
        correo: "luis.gomez@example.com",
        tipo: "docente",
        estado: "asistente",
        observacion: "Participa como ponente invitado"
    },
    {
        nombre: "María Rojas",
        telefono: "0414-2000003",
        correo: "maria.rojas@example.com",
        tipo: "familiar",
        estado: "asistente",
        observacion: "Acompaña a estudiante de primer semestre"
    },
    {
        nombre: "Carlos Díaz",
        telefono: "0414-2000004",
        correo: "carlos.diaz@example.com",
        tipo: "estudiante",
        estado: "invitado",
        observacion: "Pendiente por confirmar asistencia"
    },
    {
        nombre: "José Martínez",
        telefono: "0414-2000005",
        correo: "jose.martinez@example.com",
        tipo: "otro",
        estado: "confirmado",
        observacion: "Confirmó vía WhatsApp"
    },
    {
        nombre: "Laura Sánchez",
        telefono: "0414-2000006",
        correo: "laura.sanchez@example.com",
        tipo: "estudiante",
        estado: "asistente",
        observacion: "Apoya en logística del evento"
    },
    {
        nombre: "Pedro López",
        telefono: "0414-2000007",
        correo: "pedro.lopez@example.com",
        tipo: "docente",
        estado: "asistente",
        observacion: "Responsable de mesa de registro"
    },
    {
        nombre: "Andrea Torres",
        telefono: "0414-2000008",
        correo: "andrea.torres@example.com",
        tipo: "familiar",
        estado: "asistente",
        observacion: "Indicó que llega 10 minutos tarde"
    },
    {
        nombre: "Miguel Ruiz",
        telefono: "0414-2000009",
        correo: "miguel.ruiz@example.com",
        tipo: "estudiante",
        estado: "confirmado",
        observacion: "Solicitó información sobre transporte"
    },
    {
        nombre: "Sofía Herrera",
        telefono: "0414-2000010",
        correo: "sofia.herrera@example.com",
        tipo: "estudiante",
        estado: "asistente",
        observacion: "Registrada previamente en la app"
    },
    {
        nombre: "Diego Castro",
        telefono: "0414-2000011",
        correo: "diego.castro@example.com",
        tipo: "otro",
        estado: "invitado",
        observacion: "Invitado por coordinación académica"
    },
    {
        nombre: "Valeria León",
        telefono: "0414-2000012",
        correo: "valeria.leon@example.com",
        tipo: "estudiante",
        estado: "asistente",
        observacion: "Interesada en actividades de cierre"
    },
    {
        nombre: "Javier Silva",
        telefono: "0414-2000013",
        correo: "javier.silva@example.com",
        tipo: "docente",
        estado: "asistente",
        observacion: "Encargado de charla principal"
    },
    {
        nombre: "Carolina Mora",
        telefono: "0414-2000014",
        correo: "carolina.mora@example.com",
        tipo: "familiar",
        estado: "asistente",
        observacion: "Madre de estudiante invitado"
    },
    {
        nombre: "Daniel Flores",
        telefono: "0414-2000015",
        correo: "daniel.flores@example.com",
        tipo: "estudiante",
        estado: "asistente",
        observacion: "Forma parte del equipo de apoyo"
    },
    {
        nombre: "Ricardo Peña",
        telefono: "0414-2000016",
        correo: "ricardo.pena@example.com",
        tipo: "otro",
        estado: "confirmado",
        observacion: "Proveedor invitado confirmado"
    },
    {
        nombre: "Paula Medina",
        telefono: "0414-2000017",
        correo: "paula.medina@example.com",
        tipo: "estudiante",
        estado: "asistente",
        observacion: "Llega en grupo con compañeros"
    },
    {
        nombre: "Fernando Ortiz",
        telefono: "0414-2000018",
        correo: "fernando.ortiz@example.com",
        tipo: "estudiante",
        estado: "invitado",
        observacion: "A la espera de confirmar horario"
    },
    {
        nombre: "Natalia Gil",
        telefono: "0414-2000019",
        correo: "natalia.gil@example.com",
        tipo: "docente",
        estado: "asistente",
        observacion: "Se retira antes del cierre"
    },
    {
        nombre: "Oscar Romero",
        telefono: "0414-2000020",
        correo: "oscar.romero@example.com",
        tipo: "estudiante",
        estado: "asistente",
        observacion: "Registrado como voluntario"
    },
    {
        nombre: "Gabriela Pineda",
        telefono: "0414-2000021",
        correo: "gabriela.pineda@example.com",
        tipo: "familiar",
        estado: "confirmado",
        observacion: "Confirmó asistencia con antelación"
    },
    {
        nombre: "Héctor Bravo",
        telefono: "0414-2000022",
        correo: "hector.bravo@example.com",
        tipo: "estudiante",
        estado: "asistente",
        observacion: "Interesado en sesión de preguntas"
    },
    {
        nombre: "Isabel Núñez",
        telefono: "0414-2000023",
        correo: "isabel.nunez@example.com",
        tipo: "estudiante",
        estado: "asistente",
        observacion: "Solicita constancia de asistencia"
    },
    {
        nombre: "Marcos Vera",
        telefono: "0414-2000024",
        correo: "marcos.vera@example.com",
        tipo: "otro",
        estado: "asistente",
        observacion: "Representante de institución aliada"
    },
    {
        nombre: "Elisa Fuentes",
        telefono: "0414-2000025",
        correo: "elisa.fuentes@example.com",
        tipo: "estudiante",
        estado: "asistente",
        observacion: "Quiere información sobre próximos eventos"
    },
    {
        nombre: "Tomás Acosta",
        telefono: "0414-2000026",
        correo: "tomas.acosta@example.com",
        tipo: "docente",
        estado: "invitado",
        observacion: "Pendiente por confirmar por correo"
    },
    {
        nombre: "Patricia Lara",
        telefono: "0414-2000027",
        correo: "patricia.lara@example.com",
        tipo: "familiar",
        estado: "asistente",
        observacion: "Indicó que llega con un acompañante"
    },
    {
        nombre: "Sergio Molina",
        telefono: "0414-2000028",
        correo: "sergio.molina@example.com",
        tipo: "estudiante",
        estado: "asistente",
        observacion: "Confirmó el mismo día del evento"
    },
    {
        nombre: "Lucía Ramos",
        telefono: "0414-2000029",
        correo: "lucia.ramos@example.com",
        tipo: "estudiante",
        estado: "confirmado",
        observacion: "Espera confirmación de transporte"
    },
    {
        nombre: "Andrés Colmenares",
        telefono: "0414-2000030",
        correo: "andres.colmenares@example.com",
        tipo: "otro",
        estado: "asistente",
        observacion: "Invitado institucional de cierre"
    }
];
const resultados_finales = [
    {
        totalAsistentes: 21,
        existeAsistentes: true,
        totalRegistrados: 30,
        cntInvitadosSinConfirmar: 4,
        porcentajeSinConfirmar: (4 / 30) * 100,
        cntPorTipo: {
            "estudiante": 15,
            "docente": 5,
            "familiar": 5,
            "otro": 5
        },
        tasaAsistentePorTipo: {
            "estudiante": 11,
            "docente": 4,
            "familiar": 4,
            "otro": 2
        },
        nombresAsistentes: [
            "Ana Pérez", "Luis Gómez", "María Rojas", "Laura Sánchez", "Pedro López",
            "Andrea Torres", "Sofía Herrera", "Valeria León", "Javier Silva", "Carolina Mora",
            "Daniel Flores", "Paula Medina", "Natalia Gil", "Oscar Romero",
            "Héctor Bravo", "Isabel Núñez", "Marcos Vera", "Elisa Fuentes",
            "Patricia Lara", "Sergio Molina", "Andrés Colmenares"
        ]
    }
];
export { asistentes_data, resultados_finales };
