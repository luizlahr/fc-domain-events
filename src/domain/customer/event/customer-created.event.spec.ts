import CustomerCreatedEvent from "./customer-created.event";
import EnviaConsoleLog1Handler from "./handler/envia-console-log-1.handler";
import EnviaConsoleLog2Handler from "./handler/envia-console-log-2.handler";
import EventDispatcher from "../../@shared/event/event-dispatcher";

describe("CustomerCreatedEvent tests", () => {
  it("should create CustomerCreatedEvent with correct data", () => {
    const eventData = {
      id: "123",
      name: "John Doe",
    };

    const event = new CustomerCreatedEvent(eventData);

    expect(event.dataTimeOccurred).toBeInstanceOf(Date);
    expect(event.eventData).toEqual(eventData);
  });

  it("should notify EnviaConsoleLog1Handler when CustomerCreatedEvent is dispatched", () => {
    const eventDispatcher = new EventDispatcher();
    const handler1 = new EnviaConsoleLog1Handler();
    const handler2 = new EnviaConsoleLog2Handler();
    const spyHandler1 = jest.spyOn(handler1, "handle");
    const spyHandler2 = jest.spyOn(handler2, "handle");
    const consoleSpy = jest.spyOn(console, "log").mockImplementation();

    eventDispatcher.register("CustomerCreatedEvent", handler1);
    eventDispatcher.register("CustomerCreatedEvent", handler2);

    const event = new CustomerCreatedEvent({
      id: "123",
      name: "John Doe",
    });

    eventDispatcher.notify(event);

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
});

