describe('Testes no site automationintesting.online', () => {

    beforeEach(() => {
      cy.visit('https://automationintesting.online/');
    });
  
    it('Acessa a página inicial', () => {
      cy.contains('Automation Test Site').should('exist');
    });
  
    it('Navega para a página de Formulário', () => {
      cy.get('a[href="/forms"]').click();
      cy.url().should('include', '/forms');
    });
  
    it('Preenche e submete o formulário com dados válidos', () => {
      cy.visit('https://automationintesting.online/forms');
      cy.get('#firstName').type('Samuel');
      cy.get('#lastName').type('Lima');
      cy.get('#email').type('samuel@example.com');
      cy.get('form').submit();
      cy.contains('Form submitted successfully').should('exist');
    });
  
    it('Valida campo obrigatório no formulário', () => {
      cy.visit('https://automationintesting.online/forms');
      cy.get('#firstName').clear();
      cy.get('form').submit();
      cy.contains('Please fill out this field').should('exist');
    });
  
    it('Testa link da página About', () => {
      cy.get('a[href="/about"]').click();
      cy.url().should('include', '/about');
      cy.contains('About Automation Test Site').should('exist');
    });
  
    it('Verifica se o botão Submit está habilitado', () => {
      cy.visit('https://automationintesting.online/forms');
      cy.get('button[type="submit"]').should('be.enabled');
    });
  
    it('Verifica que a página inicial tem o header correto', () => {
      cy.get('header').should('contain.text', 'Automation Test Site');
    });
  
    it('Clica no botão e verifica o alerta', () => {
      cy.visit('https://automationintesting.online/alerts');
      cy.get('button').contains('Show Alert').click();
      cy.on('window:alert', (txt) => {
        expect(txt).to.contains('I am an alert box!');
      });
    });
  
    it('Testa navegação para página de autenticação', () => {
      cy.get('a[href="/login"]').click();
      cy.url().should('include', '/login');
    });
  
    it('Faz login com dados inválidos e verifica erro', () => {
      cy.visit('https://automationintesting.online/login');
      cy.get('#username').type('123');
      cy.get('#password').type('123');
      cy.get('form').submit();
      cy.contains('Invalid username or password').should('exist');
    });
  
  });