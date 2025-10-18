/// <reference types="cypress" />
/// <reference types="@testing-library/cypress" />

describe('Prueba SM', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.wait(4000)
  })

  it(' Carga inicial de artículos', () => {
    cy.get('[aria-label="article-card"]').should('exist')
    cy.wait(2000)
    cy.get('[aria-label="article-card"]').should('have.length.greaterThan', 0)
    cy.wait(2000)
  })

  it('SearchBar correcto', () => {
    cy.get('[aria-label="article-card"]')
      .its('length')
      .then((initialCount) => {
        cy.wait(2000)
        cy.get('[aria-label="buscar"]').type('E2E')
        cy.wait(2000)
        cy.get('[aria-label="article-card"]').should('have.length.lessThan', initialCount)
        cy.wait(2000)
        cy.get('[aria-label="clear"]').click()
        cy.wait(2000)
        cy.get('[aria-label="article-card"]').should('have.length', initialCount)
        cy.wait(2000)
      })
  })
  it('SearchBar incorrecto', () => {
    cy.get('[aria-label="article-card"]')
      .its('length')
      .then((initialCount) => {
        cy.get('[aria-label="buscar"]').type('NOE2E')
        cy.wait(2000)
        cy.get('p').should('No hay artículos')
        cy.wait(2000)
        cy.get('[aria-label="clear"]').click()
        cy.wait(2000)
        cy.get('[aria-label="article-card"]').should('have.length', initialCount)
        cy.wait(2000)
      })
  })
  it('Paginas entre articulos', () => {
    cy.get('[data-testid="page-indicator"]')
      .invoke('text')
      .then((text) => {
        const matches = text.match(/\d+/g)
        expect(matches, 'El texto del indicador contiene números').to.not.be.null

        const [current, total] = matches!.map(Number)
        expect(current).to.eq(1)
        expect(total).to.be.greaterThan(0)
        if (total === 1) {
          cy.get('[aria-label="next"]').should('be.disabled')
          return
        }

        for (let i = 1; i < total; i++) {
          cy.get('[aria-label="next"]').click()
          cy.wait(2000)
        }
        cy.get('[data-testid="page-indicator"]').should('contain', `Página ${total}`)
        cy.wait(2000)
        cy.get('[aria-label="next"]').should('be.disabled')
        cy.wait(2000)
        for (let i = total; i > 1; i--) {
          cy.get('[aria-label="prev"]').click()
          cy.wait(2000)
        }
        cy.get('[data-testid="page-indicator"]').should('contain', 'Página 1')
        cy.wait(2000)
        cy.get('[aria-label="prev"]').should('not.be.disabled')
        cy.wait(2000)
      })
  })
})
