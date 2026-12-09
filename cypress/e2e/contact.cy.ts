describe("ContactPage", () => {
  beforeEach(() => {
    cy.visit("http://localhost:3000/contact");
  });

  it("should display the contact form", () => {
    cy.contains("h2", "Get in touch", { matchCase: false }).should("be.visible");
    cy.get(`[data-test="contact-email-input"]`).should(`be.visible`);
    cy.get(`[data-test="contact-message-input"]`).should(`be.visible`);
    cy.contains(`button`, `send message`).should(`be.visible`);
  });

  it(`should validate form inputs`, () => {
    // submit without filling the form
    cy.contains(`button`, `send message`).click();
    cy.get(`[data-test="contact-email-input"]`).should(
      `have.attr`,
      `required`
    );
    cy.get(`[data-test="contact-message-input"]`).should(
      `have.attr`,
      `required`
    );

    // Fill message only
    cy.get(`[data-test="contact-message-input"]`).type(` hi hi hi`);
    cy.contains(`button`, `send message`).click();
    cy.get(`[data-test="contact-email-input"]`).should(
      `have.attr`,
      `required`
    );

    // Fill email only
    cy.get(`[data-test="contact-message-input"]`).clear();
    cy.get(`[data-test="contact-email-input"]`).type(`example@test.com`);
    cy.contains(`button`, `send message`).click();
    cy.get(`[data-test="contact-message-input"]`).should(
      `have.attr`,
      `required`
    );
  });

  it(`should copy email to clipboard when email icon is clicked`, () => {
    cy.window().then((win) => {
      cy.spy(win.navigator.clipboard, `writeText`).as(`copyText`);
    });

    // First find and click the email button
    cy.get(`[data-test="contact-email-copy-button"]`).click();
    // Then verify the clipboard function was called with the correct email
    cy.get(`@copyText`).should(`be.calledWith`, `alpranjal28@gmail.com`);
    // Check that the notification appears
    cy.contains(`Email copied to clipboard!`).should(`be.visible`);
  });
});
