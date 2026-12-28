import { AircraftSeats, AircraftSeat } from "#cds-models/airline/db";

export class SeatsRepository {
  public async insertSeatsForAircraft(
    collection: Array<AircraftSeat>,
  ): Promise<void> {
    if (collection.length === 0) {
      return;
    }

    await INSERT.into(AircraftSeats).entries(collection);
  }
}
