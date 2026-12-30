using {airline.db as db} from '../../../db/schema';

@requires: 'authenticated-user'
service MaintenanceOrdersService {

  action createMaintenanceOrder(externalId: String(50),
                                registrationNumber: String(30),
                                maintenanceType: db.MaintenanceTypes,
                                scheduledDate: Timestamp,
                                status: db.MaintenanceOrderStatuses) returns String;

}

annotate MaintenanceOrdersService.createMaintenanceOrder with @restrict: [{
  grant: 'EXECUTE',
  to   : ['CreateMaintenanceOrders']
}];
