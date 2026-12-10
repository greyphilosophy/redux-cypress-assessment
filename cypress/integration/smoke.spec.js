describe('Assessment starter', () => {
  it('renders the application and its bundled assets', () => {
    cy.visit('/');

    cy.contains('code', 'src/App.jsx').should('be.visible');
    cy.contains('a', 'Learn React').should('be.visible');
    cy.get('img[alt="logo"]')
      .should('be.visible')
      .and(($image) => {
        expect($image[0].naturalWidth).to.be.greaterThan(0);
      });
    cy.get('.App-header').should('have.css', 'display', 'flex');
  });
});
