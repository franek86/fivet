describe("Register flow", () => {
  it("shloud register a user with STANDARD plan, verify otp and go to checkout", () => {
    cy.visit("/sign-up?plan=STANDARD");

    cy.location("search").should("eq", "?plan=STANDARD");

    //Singup fields - step 1
    cy.get('[data-testid="role-broker"]').click();
    cy.get('[data-testid="role"]').should("have.value", "BROKER");
    cy.get('[data-testid="next-button"]').click();

    // step - 2
    cy.get('[data-testid="fullName"]').type("broker test");
    cy.get('[data-testid="email"]').type("broker@mail.com");
    cy.get('[data-testid="password"]').type("12345678");
    cy.get('[data-testid="confirm-password"]').type("12345678");
    cy.get('[data-testid="next-button"]').click();

    //Lats step -3
    cy.get('[data-testid="company-name"]').type("MSC");
    cy.get('[data-testid="company-register-number"]').type("23213");
    cy.get('[data-testid="city"]').type("Zagreb");

    //open custom select dropdown
    cy.get('[data-testid="country-select"]').click();
    // search country
    cy.get('[data-testid="country-search"]').type("Croatia");
    // choose country
    cy.get('[data-testid="country-option-Croatia"]').click();
    // check country value
    cy.get('[data-testid="country-select"]').should("contain", "Croatia");

    cy.get('[data-testid="address"]').type("Address 1A");
    cy.get('[data-testid="zip-code"]').type("10000");

    //Submit
    cy.get('[data-testid="signup-button"]').click();

    // save data in test database
    cy.intercept("POST", "http://localhost:5000/auth/register").as("register");

    cy.wait("@register").its("response.statusCode").should("eq", 200);

    //Show otp input
    cy.get('[data-testid="otp-input"]').should("be.visible");
  });
});
