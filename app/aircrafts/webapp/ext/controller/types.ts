type CabinClass = "Economy" | "PremiumEconomy" | "Business" | "First";

type InputIdsType = {
  cabinClass: string;
  initSeatNumber: string;
  finalSeatNumber: string;
  excludeSeatNumbers: string;
};

type SeatRangeInput = {
  aircraftID: string;
  cabinClass: CabinClass;
  seatInitNum: number;
  seatFinalNum: number;
  excludeNumbers: string;
};

export { CabinClass, InputIdsType, SeatRangeInput };
