using {airline.db as db} from '../../../db/schema';

@requires: 'authenticated-user'
service SeatsService {

  action fillAircraft(aircraftID: String,
                      cabinClass: db.CabinClasses,
                      seatInitNum: Integer,
                      seatFinalNum: Integer,
                      excludeNumbers: String) returns String;
}

annotate SeatsService.fillAircraft with @restrict: [{
  grant: 'EXECUTE',
  to   : ['FillAircraft']
}]
