using {airline.db as db} from '../../../db/schema';

@requires: 'authenticated-user'
service SeatsService {
  type SeatRangeInput {
    aircraftID     : String;
    cabinClass     : db.CabinClasses;
    seatInitNum    : Integer;
    seatFinalNum   : Integer;
    excludeNumbers : String;
  };

  action fillAircraft(input: SeatRangeInput) returns String;
}

annotate SeatsService.fillAircraft with @restrict: [{
  grant: 'EXECUTE',
  to   : ['FillAircraft']
}]
