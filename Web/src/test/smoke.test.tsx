import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { I18nextProvider } from "react-i18next";
import i18n from "../i18n";
import { useExperience } from "../store/experience";
import App from "../App";

test("renders home route", async () => {
  sessionStorage.clear();
  useExperience.getState().reset();
  render(
    <MemoryRouter initialEntries={["/en"]}>
      <I18nextProvider i18n={i18n}>
        <App />
      </I18nextProvider>
    </MemoryRouter>,
  );
  expect(await screen.findByText(/Skip 3D experience/i, {}, { timeout: 5000 })).toBeInTheDocument();
});
