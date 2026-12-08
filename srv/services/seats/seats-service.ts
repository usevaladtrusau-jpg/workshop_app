import cds from "@sap/cds";

import { SeatsHandler } from "../../handlers/seats/seats-handler";
import { BaseService } from "../base-service";

import { SeatsValidation } from "./seats-validation";

export type CabinClass = "Economy" | "PremiumEconomy" | "Business" | "First";

export type SeatRangeInput = {
  aircraftID: string;
  cabinClass: CabinClass;
  seatInitNum: number;
  seatFinalNum: number;
  excludeNumbers: string;
};
export class SeatsService extends BaseService {
  private readonly seatsHandler: SeatsHandler = new SeatsHandler();

  async init() {
    this.on("fillAircraft", this.onFillAircraftSeats);

    await super.init();
  }

  async onFillAircraftSeats(req: cds.Request<SeatRangeInput>) {
    const { isValid, message } = SeatsValidation.validate(req.data);

    if (!isValid) {
      return req.reject(400, message);
    }

    try {
      return await this.seatsHandler.fillAircraft(req.data);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      return req.reject(500, message);
    }
  }
}
