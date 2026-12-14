describe('seguimiento de entrenamientos', () => {
  it('muestra título, duración y categoría', () => {
    cy.visit('/')

    cy.contains('article', 'Carrera suave').within(() => {
      cy.contains('h2', 'Carrera suave')
      cy.contains('30 min')
      cy.contains('cardio')
    })
  })

  it('muestra los ejercicios al elegir un entrenamiento', () => {
    cy.visit('/')

    cy.contains('article', 'Carrera suave').contains('button', 'Ver detalle').click()
    cy.contains('Trote continuo')
    cy.contains('Caminata de recuperación')
    cy.contains('Estiramiento de gemelos')
  })

  it('muestra repeticiones y calorías en el detalle', () => {
    cy.visit('/')

    cy.contains('article', 'Fuerza de tren superior').contains('button', 'Ver detalle').click()
    cy.contains('3 x 12')
    cy.contains('3 x 10')
    cy.contains('220 kcal')
  })

  it('vuelve al listado', () => {
    cy.visit('/')

    cy.contains('article', 'Carrera suave').contains('button', 'Ver detalle').click()
    cy.contains('280 kcal')
    cy.contains('button', 'Volver').click()

    cy.contains('h2', 'Fuerza de tren superior')
    cy.contains('280 kcal').should('not.exist')
  })
})
