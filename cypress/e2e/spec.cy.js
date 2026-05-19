Cypress.on("uncaught:exception", () => {
  return false;
});

describe("RealBeans webshop", () => {
  const website = "https://r1041316-realbeans.myshopify.com";

  beforeEach(() => {
    cy.visit(website);

    cy.get("body").then(($body) => {
      if ($body.find('input[type="password"]').length > 0) {
        cy.get('input[type="password"]').type(Cypress.env("SHOPIFY_PASSWORD"));
        cy.get('button[type="submit"]').click();
      }
    });
  });

  it("toont de intro tekst en product list op de homepage", () => {
    cy.visit(website);

    cy.get("main").should("contain.text", "Since 1801");
    cy.get("main").should("contain.text", "RealBeans has roasted premium coffee in Antwerp");
    cy.get("main").should("contain.text", "Ethically sourced beans, crafted with care");

    cy.get("main").should("contain.text", "Products");
    cy.get("main").should("contain.text", "Blended coffee");
    cy.get("main").should("contain.text", "Roasted coffee beans");
  });

  it("toont de About pagina tekst", () => {
    cy.visit(website + "/pages/about");

    cy.get("main").should("contain.text", "From a small Antwerp grocery to a European coffee staple");
    cy.get("main").should("contain.text", "RealBeans honors tradition while innovating for the future");
    cy.get("main").should("contain.text", "Our beans are roasted in-house, shipped from Antwerp or Stockholm");
    cy.get("main").should("contain.text", "loved across the continent");
  });

  it("toont producten in de catalogus", () => {
    cy.visit(website + "/collections/all");

    cy.get("main").should("contain.text", "Products");
    cy.get("main").should("contain.text", "Blended coffee");
    cy.get("main").should("contain.text", "$55.00");
    cy.get("main").should("contain.text", "Roasted coffee beans");
    cy.get("main").should("contain.text", "$40.00");
  });

  it("sorteert producten op prijs van laag naar hoog", () => {
    cy.visit(website + "/collections/all?sort_by=price-ascending");

    cy.get("main").should("contain.text", "Roasted coffee beans");
    cy.get("main").should("contain.text", "Blended coffee");

    cy.get("main").then(($main) => {
      const tekst = $main.text();

      const positieRoasted = tekst.indexOf("Roasted coffee beans");
      const positieBlended = tekst.indexOf("Blended coffee");

      expect(positieRoasted).to.be.lessThan(positieBlended);
    });
  });

  it("toont details van Blended coffee 5kg", () => {
    cy.visit(website + "/products/blended-coffee-5kg");

    cy.location("pathname").should("include", "/products/blended-coffee-5kg");

    cy.get("main").should("contain.text", "Blended coffee 5kg");
    cy.get("main").should("contain.text", "$55.00");
    cy.get("main").should("contain.text", "Our best and sustainable real roasted beans.");

    cy.get("body").should("contain.text", "RealBeansBlendBag.png");
    cy.get("img").should("exist");
  });

  it("toont details van Roasted coffee beans 5kg", () => {
    cy.visit(website + "/products/roasted-coffee-beans-5kg");

    cy.location("pathname").should("include", "/products/roasted-coffee-beans-5kg");

    cy.get("main").should("contain.text", "Roasted coffee beans 5kg");
    cy.get("main").should("contain.text", "$40.00");
    cy.get("main").should("contain.text", "Our best and sustainable real roasted beans.");

    cy.get("body").should("contain.text", "RealBeansRoastedBag.png");
    cy.get("img").should("exist");
  });
});