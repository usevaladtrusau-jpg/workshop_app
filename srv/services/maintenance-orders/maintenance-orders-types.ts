export type MaintenanceOrderInput = {
  externalId: string;
  registrationNumber: string;
  maintenanceType: "Preventive" | "Corrective" | "Inspection";
  scheduledDate?: string;
  status: "Scheduled" | "InProgress" | "Completed" | "Cancelled";
};
