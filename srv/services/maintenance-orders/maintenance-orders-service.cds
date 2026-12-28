using {airline.db as db} from '../../../db/schema';

service MaintenanceOrdersService {

  action createMaintenanceOrder(externalId: String(50),
                                registrationNumber: String(30),
                                maintenanceType: db.MaintenanceTypes,
                                scheduledDate: Timestamp,
                                status: db.MaintenanceOrderStatuses) returns String;

}
