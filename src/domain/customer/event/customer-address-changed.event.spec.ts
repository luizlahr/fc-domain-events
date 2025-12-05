import CustomerAddressChangedEvent from "./customer-address-changed.event";
import EnviaConsoleLogHandler from "./handler/envia-console-log.handler";
import EventDispatcher from "../../@shared/event/event-dispatcher";

describe("CustomerAddressChangedEvent tests", () => {
  it("should create CustomerAddressChangedEvent with correct data", () => {
    const eventData = {
      id: "123",
      nome: "John Doe",
      endereco: "Street 1, 123, 13330-250 São Paulo",
    };

    const event = new CustomerAddressChangedEvent(eventData);

    expect(event.dataTimeOccurred).toBeInstanceOf(Date);
    expect(event.eventData).toEqual(eventData);
  });

  it("should notify EnviaConsoleLogHandler when CustomerAddressChangedEvent is dispatched", () => {
    const eventDispatcher = new EventDispatcher();
    const handler = new EnviaConsoleLogHandler();
    const spyHandler = jest.spyOn(handler, "handle");
    const consoleSpy = jest.spyOn(console, "log").mockImplementation();

    eventDispatcher.register("CustomerAddressChangedEvent", handler);

    const event = new CustomerAddressChangedEvent({
      id: "123",
      nome: "John Doe",
      endereco: "Street 1, 123, 13330-250 São Paulo",
    });

    eventDispatcher.notify(event);

    expect(spyHandler).toHaveBeenCalled();
    expect(consoleSpy).toHaveBeenCalledWith(
      "Endereço do cliente: 123, John Doe alterado para: Street 1, 123, 13330-250 São Paulo"
    );

    consoleSpy.mockRestore();
  });
});

