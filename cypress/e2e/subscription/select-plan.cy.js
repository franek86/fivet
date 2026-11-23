describe("select subscription plan", () => {
  it("should redirect to sign up with STANDARD plan", () => {
    cy.visit("/test-stripe");

    cy.get('[data-testid="STANDARD"]').click();

    cy.location("pathname").should("eq", "/sign-up");
    cy.location("search").should("eq", "?plan=STANDARD");
  });
});
