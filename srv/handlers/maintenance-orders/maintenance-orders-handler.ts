import cds from "@sap/cds";

import { MaintenanceOrder } from "#cds-models/airline/db";

import { AircraftsRepository } from "../../repositories/aircrafts-repository";
import { MaintenanceOrdersRepository } from "../../repositories/maintenance-orders-repository";
import { MaintenanceOrderInput } from "../../services/maintenance-orders/maintenance-orders-types";

export class MaintenanceOrdersHandler {
  private readonly maintenanceOrdersRepository =
    new MaintenanceOrdersRepository();

  private readonly aircraftsRepository = new AircraftsRepository();

  public async createMaintenanceOrder({
    externalId,
    registrationNumber,
    maintenanceType,
    scheduledDate,
    status,
  }: MaintenanceOrderInput): Promise<MaintenanceOrder> {
    const orderExists =
      await this.maintenanceOrdersRepository.existsMaintenanceOrderByExternalId(
        externalId,
      );

    if (orderExists) {
      throw cds.error(409, `Maintenance Order '${externalId}' already exists.`);
    }

    const aircraftID =
      await this.aircraftsRepository.findIdByRegistrationNumber(
        registrationNumber,
      );

    if (!aircraftID) {
      throw cds.error(404, `Aircraft '${registrationNumber}' not found.`);
    }

    const maintenanceOrder: MaintenanceOrder = {
      externalId,
      aircraft_ID: aircraftID,
      maintenanceType,
      scheduledDate,
      status,
    };

    return this.maintenanceOrdersRepository.insertMaintenanceOrder(
      maintenanceOrder,
    );
  }
}
