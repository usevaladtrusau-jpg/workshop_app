import cds from "@sap/cds";

import { SeatsHandler } from "../../handlers/seats/seats-handler";

export type CabinClass = "Economy" | "PremiumEconomy" | "Business" | "First";

export type SeatRangeInput = {
  aircraftID: string;
  cabinClass: CabinClass;
  seatInitNum: number;
  seatFinalNum: number;
  excludeNumbers: string;
};
export class SeatsService extends cds.ApplicationService {
  private readonly seatsHandler: SeatsHandler = new SeatsHandler();

  async init() {
    this.on("fillAircraft", this.onFillAircraftSeats);

    await super.init();
  }

  async onFillAircraftSeats(req: cds.Request) {
    const { input } = req.data;

    if (!input) {
      return req.reject(400, "input field is required");
    }

    try {
      return await this.seatsHandler.fillAircraft(input);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);

      return req.reject(500, `Failed to retrieve credential ${message}`);
    }
  }
}
