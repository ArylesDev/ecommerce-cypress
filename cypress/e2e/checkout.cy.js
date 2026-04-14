describe("Page Checkout", () => {
  beforeEach(() => {
    // On prépare un panier avec des produits
    cy.visit("/checkout.html");
    cy.window().then((win) => {
      win.localStorage.setItem(
        "cart",
        JSON.stringify([
          { name: "Chaussures de sport", price: 59.99, quantity: 1 },
          { name: "T-shirt coton", price: 19.99, quantity: 2 },
        ]),
      );
    });
    cy.reload();
  });

  it("affiche le récapitulatif de commande", () => {
    cy.get('[data-testid="order-items"]').should(
      "contain",
      "Chaussures de sport",
    );
    cy.get('[data-testid="order-items"]').should("contain", "T-shirt coton");
    cy.get('[data-testid="order-total"]').should("contain", "99.97");
  });

  it("affiche les erreurs si le formulaire est vide", () => {
    cy.get('[data-testid="btn-submit"]').click();

    cy.get('[data-testid="error-firstname"]').should(
      "contain",
      "Le prénom est requis",
    );
    cy.get('[data-testid="error-lastname"]').should(
      "contain",
      "Le nom est requis",
    );
    cy.get('[data-testid="error-email"]').should("contain", "Email invalide");
    cy.get('[data-testid="error-address"]').should(
      "contain",
      "L'adresse est requise",
    );
  });

  it("affiche une erreur si email invalide", () => {
    cy.get('[data-testid="input-firstname"]').type("Jean");
    cy.get('[data-testid="input-lastname"]').type("Dupont");
    cy.get('[data-testid="input-email"]').type("emailsansarobase");
    cy.get('[data-testid="input-address"]').type("12 rue de la Paix");

    cy.get('[data-testid="btn-submit"]').click();

    cy.get('[data-testid="error-email"]').should("contain", "Email invalide");
  });

  it("valide et confirme la commande avec des données correctes", () => {
    cy.get('[data-testid="input-firstname"]').type("Jean");
    cy.get('[data-testid="input-lastname"]').type("Dupont");
    cy.get('[data-testid="input-email"]').type("jean@email.com");
    cy.get('[data-testid="input-address"]').type("12 rue de la Paix");

    cy.get('[data-testid="btn-submit"]').click();

    cy.get('[data-testid="order-success"]').should("be.visible");
  });

  it("vide le panier après confirmation de commande", () => {
    cy.get('[data-testid="input-firstname"]').type("Jean");
    cy.get('[data-testid="input-lastname"]').type("Dupont");
    cy.get('[data-testid="input-email"]').type("jean@email.com");
    cy.get('[data-testid="input-address"]').type("12 rue de la Paix");

    cy.get('[data-testid="btn-submit"]').click();

    // Après commande le localStorage doit être vide
    cy.window().then((win) => {
      const cart = win.localStorage.getItem("cart");
      expect(cart).to.be.null;
    });
  });

  it("retourne à l accueil après confirmation", () => {
    cy.get('[data-testid="input-firstname"]').type("Jean");
    cy.get('[data-testid="input-lastname"]').type("Dupont");
    cy.get('[data-testid="input-email"]').type("jean@email.com");
    cy.get('[data-testid="input-address"]').type("12 rue de la Paix");

    cy.get('[data-testid="btn-submit"]').click();

    cy.get('[data-testid="btn-back-home"]').click();
    cy.url().should("include", "index.html");
  });
});
