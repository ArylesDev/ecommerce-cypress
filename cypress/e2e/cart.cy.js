describe("Page Panier", () => {
  // Avant chaque test on vide le panier et on va sur la page panier
  beforeEach(() => {
    cy.visit("/cart.html", {
      onBeforeLoad(win) {
        win.localStorage.clear();
      },
    });
  });
  it("affiche le panier vide par défaut", () => {
    cy.get('[data-testid="cart-empty"]').should("be.visible");
    cy.get('[data-testid="cart-content"]').should("not.be.visible");
  });

  it("affiche les produits ajoutés au panier", () => {
    // On simule un panier avec un produit dans le localStorage
    cy.window().then((win) => {
      win.localStorage.setItem(
        "cart",
        JSON.stringify([
          { name: "Chaussures de sport", price: 59.99, quantity: 1 },
        ]),
      );
    });

    cy.reload();

    cy.get('[data-testid="cart-content"]').should("be.visible");
    cy.get('[data-testid="cart-empty"]').should("not.be.visible");
    cy.get('[data-testid="cart-item-0"]').should(
      "contain",
      "Chaussures de sport",
    );
  });

  it("affiche le bon total du panier", () => {
    cy.window().then((win) => {
      win.localStorage.setItem(
        "cart",
        JSON.stringify([
          { name: "Chaussures de sport", price: 59.99, quantity: 2 },
          { name: "T-shirt coton", price: 19.99, quantity: 1 },
        ]),
      );
    });

    cy.reload();

    // Total = (59.99 x 2) + 19.99 = 139.97
    cy.get('[data-testid="cart-total"]').should("contain", "139.97");
  });

  it("supprime un produit du panier", () => {
    cy.window().then((win) => {
      win.localStorage.setItem(
        "cart",
        JSON.stringify([
          { name: "Chaussures de sport", price: 59.99, quantity: 1 },
          { name: "T-shirt coton", price: 19.99, quantity: 1 },
        ]),
      );
    });

    cy.reload();

    cy.get('[data-testid="remove-item-0"]').click();

    // Après suppression il ne doit rester qu'un produit
    cy.get('[data-testid="cart-item-0"]').should("contain", "T-shirt coton");
    cy.get('[data-testid="cart-item-1"]').should("not.exist");
  });

  it("redirige vers le checkout en cliquant sur Commander", () => {
    cy.window().then((win) => {
      win.localStorage.setItem(
        "cart",
        JSON.stringify([
          { name: "Chaussures de sport", price: 59.99, quantity: 1 },
        ]),
      );
    });

    cy.reload();

    cy.get('[data-testid="btn-checkout"]').click();
    cy.url().should("include", "checkout.html");
  });
});
