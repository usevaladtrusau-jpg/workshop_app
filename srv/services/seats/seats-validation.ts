import { SeatRangeInput } from "./seats-service";

type ValidationResult = { isValid: boolean; message: string };

export class SeatsValidation {
  public static validate({
    aircraftID,
    cabinClass,
    seatInitNum,
    seatFinalNum,
  }: SeatRangeInput): ValidationResult {
    const validationResult = {
      isValid: true,
      message: "",
    };

    if (!aircraftID) {
      return {
        isValid: false,
        message: "aircraftID field is required",
      };
    }

    if (!cabinClass) {
      return {
        isValid: false,
        message: "cabinClass field is required",
      };
    }

    if (!seatInitNum && seatInitNum !== 0) {
      return {
        isValid: false,
        message: "seatInitNum field is required",
      };
    }

    if (!seatFinalNum) {
      return {
        isValid: false,
        message: "seatFinalNum field is required",
      };
    }

    return validationResult;
  }
}
