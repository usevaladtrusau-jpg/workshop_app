import { Aircrafts } from "#cds-models/airline/db";

export class AircraftsRepository {
  public async existsById(aircraftID: string): Promise<boolean> {
    if (!aircraftID) {
      return false;
    }

    const record = await SELECT.one
      .from(Aircrafts)
      .columns("ID")
      .where({ ID: aircraftID });

    return Boolean(record);
  }
  public async findIdByRegistrationNumber(
    registrationNumber: string,
  ): Promise<string | undefined> {
    const record = await SELECT.one
      .from(Aircrafts)
      .columns("ID")
      .where({ registrationNumber });

    return record?.ID;
  }
}
