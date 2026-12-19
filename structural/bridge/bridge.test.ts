import { AdvancedRemote, Remote } from "./abstraction.remote";
import { TV } from "./implementor.tv";
import { Radio } from "./implementor.radio";

describe("Bridge Design Pattern", () => {
    describe.each([
        { deviceName: "TV", Device: TV },
        { deviceName: "Radio", Device: Radio },
    ])("$deviceName", ({ Device }) => {

        describe.each([
            { remoteName: "Remote", RemoteControl: Remote },
            { remoteName: "AdvancedRemote", RemoteControl: AdvancedRemote },
        ])("$remoteName", ({ RemoteControl }) => {
            let device: TV | Radio;
            let remote: Remote;

            beforeEach(() => {
                device = new Device();
                remote = new RemoteControl(device);
            });

            it("should power on the device", () => {
                remote.power();

                expect(device.isEnabled()).toBe(true);
            });

            it("should power off an enabled device", () => {
                remote.power();

                remote.power();

                expect(device.isEnabled()).toBe(false);
            });

            describe("when the device is powered on", () => {
                beforeEach(() => {
                    remote.power();
                });

                it("should increase volume by 10", () => {
                    remote.volumeUp();

                    expect(device.getVolume()).toBe(10);
                });

                it("should decrease volume by 10", () => {
                    remote.volumeUp();
                    remote.volumeUp();

                    remote.volumeDown();

                    expect(device.getVolume()).toBe(10);
                });

                it("should switch to the next channel", () => {
                    remote.channelUp();

                    expect(device.getChannel()).toBe(1);
                });

                it("should switch to the previous channel", () => {
                    remote.channelUp();
                    remote.channelUp();

                    remote.channelDown();

                    expect(device.getChannel()).toBe(1);
                });
            });
        });

        describe("AdvancedRemote specific functionality", () => {
            it("should mute the device regardless of its current volume", () => {
                const device = new Device();
                const remote = new AdvancedRemote(device);

                remote.power();
                remote.volumeUp();
                remote.volumeUp();

                expect(device.getVolume()).toBe(20);

                remote.mute();

                expect(device.getVolume()).toBe(0);
            });
        });
    });
});
