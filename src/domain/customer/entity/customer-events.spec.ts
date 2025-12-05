import Customer from "./customer";
import Address from "../value-object/address";
import EventDispatcher from "../../@shared/event/event-dispatcher";
import CustomerCreatedEvent from "../event/customer-created.event";
import CustomerAddressChangedEvent from "../event/customer-address-changed.event";
import EnviaConsoleLog1Handler from "../event/handler/envia-console-log-1.handler";
import EnviaConsoleLog2Handler from "../event/handler/envia-console-log-2.handler";
import EnviaConsoleLogHandler from "../event/handler/envia-console-log.handler";

describe("Customer domain events tests", () => {
  it("should dispatch CustomerCreatedEvent when customer is created", () => {
    const eventDispatcher = new EventDispatcher();
    const handler1 = new EnviaConsoleLog1Handler();
    const handler2 = new EnviaConsoleLog2Handler();
    const spyHandler1 = jest.spyOn(handler1, "handle");
    const spyHandler2 = jest.spyOn(handler2, "handle");
    const consoleSpy = jest.spyOn(console, "log").mockImplementation();

    eventDispatcher.register("CustomerCreatedEvent", handler1);
    eventDispatcher.register("CustomerCreatedEvent", handler2);

    const customer = new Customer("123", "John Doe", eventDispatcher);

    expect(spyHandler1).toHaveBeenCalled();
    expect(spyHandler2).toHaveBeenCalled();
    expect(consoleSpy).toHaveBeenCalledWith(
      "Esse é o primeiro console.log do evento: CustomerCreated"
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "Esse é o segundo console.log do evento: CustomerCreated"
    );

    consoleSpy.mockRestore();
  });

  it("should dispatch CustomerAddressChangedEvent when address is changed", () => {
    const eventDispatcher = new EventDispatcher();
    const handler = new EnviaConsoleLogHandler();
    const spyHandler = jest.spyOn(handler, "handle");
    const consoleSpy = jest.spyOn(console, "log").mockImplementation();

    eventDispatcher.register("CustomerAddressChangedEvent", handler);

    const customer = new Customer("123", "John Doe", eventDispatcher);
    const address = new Address("Street 1", 123, "13330-250", "São Paulo");

    customer.changeAddress(address);

    expect(spyHandler).toHaveBeenCalled();
    expect(consoleSpy).toHaveBeenCalledWith(
      "Endereço do cliente: 123, John Doe alterado para: Street 1, 123, 13330-250 São Paulo"
    );

    consoleSpy.mockRestore();
  });

  it("should not dispatch events when EventDispatcher is not provided", () => {
    const customer = new Customer("123", "John Doe");
    const address = new Address("Street 1", 123, "13330-250", "São Paulo");

    // Não deve lançar erro mesmo sem EventDispatcher
    expect(() => {
      customer.changeAddress(address);
    }).not.toThrow();
  });
});

