import React from "react";
import { MemoryRouter } from "react-router-dom";
import { render } from "@testing-library/react";
import Announcements from "./Announcements";
import Home from "../Home";

jest.mock("../../announcement_data.json", () => []);
jest.mock("../Events/EventsShowcase", () => () => null);

test("keeps long announcement text readable without depending on an image", () => {
    const longTitle = "AnnouncementTitleWithoutSpaces".repeat(4);
    const longSummary = "AnnouncementSummaryWithoutSpaces".repeat(12);
    const { container, getByText } = render(
        <Announcements id="long-copy" title={longTitle} summary={longSummary} />,
    );

    expect(getByText(longTitle)).toBeTruthy();
    expect(getByText(longSummary)).toBeTruthy();
    expect(container.querySelector("img")).toBeNull();
});

test("shows an empty state when there are no announcements", () => {
    const { getByRole } = render(<MemoryRouter><Home /></MemoryRouter>);

    expect(getByRole("status").textContent).toContain("There are no announcements");
});
