/*
 * Builder Pattern Implementation
 * This pattern is used to construct complex objects step by step.
 *
 */

class Computer {
  public cpu: string = " cpu - not defined";
  public ram: string = " ram - not defined";
  public storage: string = " storage - not defined";
  public gpu?: string = " gpu - not defined";

  displayConfiguration() {
    console.log(`Computer Configuration:
        CPU: ${this.cpu}
        RAM: ${this.ram}
        Storage: ${this.storage}
        GPU: ${this.gpu ?? "Have no GPU"}`);
  }
}

class ComputerBuilder {
  private computer: Computer;

  constructor() {
    this.computer = new Computer();
  }

  setCPU(cpu: string): ComputerBuilder {
    this.computer.cpu = cpu;
    return this;
  }

  setRAM(ram: string): ComputerBuilder {
    this.computer.ram = ram;
    return this;
  }

  setStorage(storage: string): ComputerBuilder {
    this.computer.storage = storage;
    return this;
  }

  setGPU(gpu: string): ComputerBuilder {
    this.computer.gpu = gpu;
    return this;
  }

  build() {
    return this.computer;
  }
}

function main() {
  const basicComputer = new ComputerBuilder()
    .setCPU("Intel i5")
    .setRAM("8GB")
    .setStorage("256GB SSD")
    .build();
  basicComputer.displayConfiguration();
}

main();
