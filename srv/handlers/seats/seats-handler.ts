import { AircraftSeat } from "#cds-models/airline/db";

import { AircraftsRepository } from "../../repositories/aircrafts-repository";
import { SeatsRepository } from "../../repositories/seats-repository";
import { SeatRangeInput } from "../../services/seats/seats-service";
export class SeatsHandler {
  private readonly aircraftsRepository = new AircraftsRepository();
  private readonly seatsRepository = new SeatsRepository();

  public async fillAircraft({
    aircraftID,
    cabinClass,
    seatInitNum,
    seatFinalNum,
    excludeNumbers,
  }: SeatRangeInput) {
    const PARSE_SYMBOL = ",";
    const excludingDigits: Record<string, boolean> = {};
    const aircraftSeats: Array<AircraftSeat> = new Array<AircraftSeat>();

    if (!(await this.aircraftsRepository.existsById(aircraftID)))
      throw new Error(`Aircraft with ID '${aircraftID}' not found.`);

    if (excludeNumbers.length > 0) {
      excludeNumbers.split(PARSE_SYMBOL).forEach((item) => {
        const cleaned = item.trim();
        if (excludingDigits[cleaned] !== undefined) return;
        excludingDigits[cleaned] = true;
      });
    }

    for (let seatNum = seatInitNum; seatNum <= seatFinalNum; seatNum++) {
      if (excludingDigits[seatNum]) continue;

      const aircraftSeat: AircraftSeat = {
        cabinClass,
        seatNumber: seatNum.toString(),
        aircraft_ID: aircraftID,
      };
      aircraftSeats.push(aircraftSeat);
    }

    await this.seatsRepository.insertSeatsForAircraft(aircraftSeats);
  }
}
