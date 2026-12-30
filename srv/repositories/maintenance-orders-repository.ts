import { MaintenanceOrders, MaintenanceOrder } from "#cds-models/airline/db";

export class MaintenanceOrdersRepository {
  public async existsMaintenanceOrderByExternalId(
    externalId: string,
  ): Promise<boolean> {
    const record = await SELECT.one
      .from(MaintenanceOrders)
      .columns("ID")
      .where({ externalId });

    return Boolean(record);
  }

  public async insertMaintenanceOrder(
    maintenanceOrder: MaintenanceOrder,
  ): Promise<MaintenanceOrder> {
    await INSERT.into(MaintenanceOrders).entries(maintenanceOrder);

    const record = await SELECT.one
      .from(MaintenanceOrders)
      .where({ externalId: maintenanceOrder.externalId });

    if (!record) {
      throw new Error(
        `Maintenance Order '${maintenanceOrder.externalId}' was not found after insertion.`,
      );
    }

    return record;
  }
}
