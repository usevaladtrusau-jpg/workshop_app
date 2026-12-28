import cds from "@sap/cds";

import { MaintenanceOrdersHandler } from "../../handlers/maintenance-orders/maintenance-orders-handler";
import { BaseService } from "../base-service";

import { MaintenanceOrderInput } from "./maintenance-orders-types";
import { MaintenanceOrdersValidation } from "./maintenance-orders-validation";

export class MaintenanceOrdersService extends BaseService {
  private readonly maintenanceOrdersHandler = new MaintenanceOrdersHandler();

  async init() {
    this.on("createMaintenanceOrder", this.onCreateMaintenanceOrder);

    await super.init();
  }

  async onCreateMaintenanceOrder(req: cds.Request<MaintenanceOrderInput>) {
    const { isValid, message } = MaintenanceOrdersValidation.validate(req.data);

    if (!isValid) {
      return req.reject(400, message);
    }

    try {
      return await this.maintenanceOrdersHandler.createMaintenanceOrder(
        req.data,
      );
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      return req.reject(500, message);
    }
  }
}
