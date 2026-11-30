import cds from "@sap/cds";

import { Aircrafts, AircraftSeats } from "#cds-models/airline/db";
import { AircraftSeat } from "#cds-models/airline/db";

export class SeatsRepository {
  public async checkIfAircraftExists(aircraftID: string): Promise<boolean> {
    if (!aircraftID) {
      return false;
    }

    const record = await cds.tx(async () => {
      return await SELECT.one
        .from(Aircrafts)
        .columns("ID")
        .where({ ID: aircraftID });
    });

    return Boolean(record);
  }

  public async insertSeatsForAircraft(
    collection: Array<AircraftSeat>,
  ): Promise<void> {
    if (collection.length === 0) {
      return;
    }

    await INSERT.into(AircraftSeats).entries(collection);
  }
}
