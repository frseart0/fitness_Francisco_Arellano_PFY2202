# Descripción de la actividad

En esta octava semana realizarás una actividad sumativa llamada "Desarrollando componentes frontend con calidad en el código". Durante esta actividad, aplicarás pruebas unitarias en el frontend de tu proyecto para garantizar un porcentaje mínimo de cobertura, asegurando que los componentes funcionen correctamente. Además, implementarás herramientas de linting para verificar la consistencia del código según los estándares de desarrollo, y ejecutarás pruebas end-to-end (E2E) para confirmar el correcto funcionamiento del sitio web en su totalidad.
# Instrucciones Específicas

1. Crea una aplicación para seguimiento de entrenamientos, utilizando HTML, JavaScript, CSS y React, donde los usuarios puedan registrar y seguir sus planes de ejercicio. La aplicación debe:
    - Usar una API REST mock para listar los entrenamientos disponibles, incluyendo información como el título, la duración y la categoría (cardio, fuerza, etc.).
    - Utilizar una API GraphQL mock para obtener detalles adicionales de cada entrenamiento, como los ejercicios específicos, las repeticiones y las calorías quemadas.
    - En la interfaz se deben listar los entrenamientos y permitir que los usuarios puedan ver detalles individuales de cada uno.
2. Deberás agregar pruebas unitarias y considerar lo siguiente:
    - Deberás utilizar Jest y React Testing Library para configurar tus pruebas unitarias.
    - Deberás configurar y utilizar MSW para crear respuestas mock de todas las integraciones que tengas con el backend.
    - Deberás obtener una cobertura total del código de al menos el 70% en los siguientes 3 aspectos:
          - Sentencias ejecutadas (Stmts)
          - Funciones ejecutadas (Funcs)
          - Líneas de código ejecutadas (Lines)
    - Deberás usar Cypress para configurar pruebas E2E.
          - Deberás crear al menos 4 pruebas E2E que simulen acciones que el usuario ejecutaría en frontend.
3. Para la entrega del proyecto, deberás disponibilizar en un repositorio de GitHub con el nombre fitness-nombre-apellido-siglaCurso y compartir la url del repositorio con tu docente.