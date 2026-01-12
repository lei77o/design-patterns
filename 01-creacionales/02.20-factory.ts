/**
 * ! Factory Method:
 * El patrón Factory Method permite crear objetos sin especificar
 * la clase exacta del objeto que se creará.
 *
 * En lugar de eso, delegamos la creación de objetos a subclases o métodos
 * que encapsulan esta lógica.
 *
 * * Es útil cuando una clase no puede anticipar la clase
 * * de objetos que debe crear.
 *
 * https://refactoring.guru/es/design-patterns/factory-method
 */

/**
 * 	!Descripción:
  1.	Completen las clases SalesReport e InventoryReport para implementar 
      la interfaz Report, generando el contenido de cada reporte en el método generate.
	  
  2.	Implementen las clases SalesReportFactory e InventoryReportFactory 
      para crear instancias de SalesReport y InventoryReport, respectivamente.

	3.	Prueben el programa generando diferentes tipos de reportes usando
      el prompt para seleccionar el tipo de reporte.
 */

import { COLORS } from "../helpers";

interface Report {
  generate(): void;
}

class SalesReport implements Report {
  generate(): void {
    console.log("Generating Sales Report", COLORS.blue);
  }
}

class InventoryReport implements Report {
  generate(): void {
    console.log("Generating Inventory Report", COLORS.green);
  }
}

abstract class ReportFactory {
  protected abstract createReport(): Report;
  generateReport(): void {
    const report = this.createReport();
    report.generate();
  }
}

class SalesReportFactory extends ReportFactory {
  override createReport(): Report {
    return new SalesReport();
  }
}

class InventoryReportFactory extends ReportFactory {
  override createReport(): Report {
    return new InventoryReport();
  }
}

function main() {
  let factory: ReportFactory;
  const reportType = prompt(
    "What kind of report would you like? (sales/inventory)"
  )?.toLowerCase();

  if (reportType === "sales") {
    factory = new SalesReportFactory();
  } else if (reportType === "inventory") {
    factory = new InventoryReportFactory();
  } else {
    console.log("Sorry, we don't have that type of report.");
    return;
  }

  factory.generateReport();
}
