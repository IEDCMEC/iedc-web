import React from "react";
import { render, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Switch } from "react-router-dom";
import Contact from "./Contact";
import NotFound from "../Pages/NotFound";

test("contact requires a name, a valid email and a message", () => {
    const { getByLabelText, container } = render(<Contact />);
    const form = container.querySelector("form");
    expect(form.checkValidity()).toBe(false);
    getByLabelText("Name:").value = "Sam";
    getByLabelText("Message:").value = "Hello";
    getByLabelText("Email:").value = "invalid";
    expect(form.checkValidity()).toBe(false);
    getByLabelText("Email:").value = "sam@example.org";
    expect(form.checkValidity()).toBe(true);
});

test("the missing page links back to home", () => {
    const { getByText } = render(
        <MemoryRouter initialEntries={["/missing"]}>
            <Switch>
                <Route exact path="/" render={() => <div>Home</div>} />
                <Route component={NotFound} />
            </Switch>
        </MemoryRouter>
    );
    fireEvent.click(getByText("Back To Homepage"));
    expect(getByText("Home")).toBeTruthy();
});

test("contact renders dynamic copyright year", () => {
    const { getByText } = render(<Contact />);
    const year = new Date().getFullYear();
    expect(getByText(`Copyright © ${year} IEDC MEC`)).toBeTruthy();
});
