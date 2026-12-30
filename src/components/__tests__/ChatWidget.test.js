import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import appStore from "../../utils/appStore";
import ChatWidget from "../ChatWidget";

const respond = (body, ok = true) =>
  Promise.resolve({ ok, json: () => Promise.resolve(body) });

const openChat = () => {
  render(
    <MemoryRouter>
      <Provider store={appStore}>
        <ChatWidget />
      </Provider>
    </MemoryRouter>,
  );
  fireEvent.click(screen.getByRole("button", { name: /open food assistant/i }));
};

const send = (text) => {
  fireEvent.change(screen.getByLabelText("Message"), { target: { value: text } });
  fireEvent.click(screen.getByRole("button", { name: /send message/i }));
};

afterEach(() => delete global.fetch);

it("shows the reply with a dish that can be added to the cart", async () => {
  global.fetch = jest.fn(() => respond({ reply: "A classic.", dishes: ["101-1"] }));
  openChat();
  send("Cheap pizza");

  expect(await screen.findByText("A classic.")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /add margherita pizza/i }));
  expect(await screen.findByText(/1 item, ₹199/)).toBeInTheDocument();

  send("And a drink?");
  await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(2));
  const body = JSON.parse(global.fetch.mock.calls[1][1].body);
  expect(body.messages.map((m) => m.text)).toEqual([
    "Cheap pizza",
    "A classic.",
    "And a drink?",
  ]);
  expect(body.cart).toEqual([{ ref: "101-1", quantity: 1 }]);
  await waitFor(() => expect(screen.getAllByText("A classic.")).toHaveLength(2));
});

it("shows an error and retries the same message once", async () => {
  global.fetch = jest
    .fn()
    .mockImplementationOnce(() => respond({ error: "The assistant is busy." }, false))
    .mockImplementationOnce(() => respond({ reply: "Hello", dishes: [] }));
  openChat();
  send("Hi");

  expect(await screen.findByText("The assistant is busy.")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Retry" }));
  expect(await screen.findByText("Hello")).toBeInTheDocument();
  expect(screen.getAllByText("Hi")).toHaveLength(1);
  expect(screen.queryByText("The assistant is busy.")).not.toBeInTheDocument();
});
