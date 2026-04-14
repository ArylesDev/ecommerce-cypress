-describe("Page Produits", () => {
  // Avant chaque test, on visite la page d'accueil
  beforeEach(() => {
    cy.visit("/");
  });

  it("affiche bien le titre de la boutique", () => {
    cy.get("h1").should("contain", "ShopTest");
  });

  it("affiche 3 produits sur la page", () => {
    cy.get(".product-card").should("have.length", 3);
  });

  it("affiche le nom et le prix de chaque produit", () => {
    cy.get('[data-testid="product-name-1"]').should(
      "contain",
      "Chaussures de sport",
    );
    cy.get('[data-testid="product-price-1"]').should("contain", "59,99");

    cy.get('[data-testid="product-name-2"]').should("contain", "T-shirt coton");
    cy.get('[data-testid="product-price-2"]').should("contain", "19,99");
  });

  it("affiche une notification après ajout au panier", () => {
    cy.get('[data-testid="add-to-cart-1"]').click();
    cy.get('[data-testid="notification"]').should("be.visible");
    cy.get('[data-testid="notification"]').should(
      "contain",
      "Chaussures de sport",
    );
  });

  it("met à jour le compteur du panier après ajout", () => {
    cy.get("#cart-count").should("contain", "0");
    cy.get('[data-testid="add-to-cart-1"]').click();
    cy.get("#cart-count").should("contain", "1");
    cy.get('[data-testid="add-to-cart-2"]').click();
    cy.get("#cart-count").should("contain", "2");
  });
});
