import cds from "@sap/cds";

type AppError = Error & {
  code?: string;
  status?: number;
  statusCode?: number;
};

export class BaseService extends cds.ApplicationService {
  protected log: ReturnType<typeof cds.log>;

  constructor(...args: ConstructorParameters<typeof cds.ApplicationService>) {
    super(...args);
  }

  init() {
    this.log = cds.log(this.name.toUpperCase());
    this.on("error", (error, request) => this.handleError(error, request));
    return super.init();
  }

  protected handleError(error: Error, request: cds.Event | cds.Request): void {
    const err = error as AppError;
    const status = Number(err.code ?? err.status ?? err.statusCode ?? 500);

    const logParts = [
      `[${this.name}]`,
      status,
      request?.event,
      err.stack ?? err.message,
    ].filter((value) => value !== undefined && value !== null && value !== "");

    const logMessage = logParts.join(" - ");

    if (status >= 500) {
      err.message =
        process.env.NODE_ENV === "development"
          ? logMessage
          : "An unexpected internal error occurred. Please contact support.";
      this.log.error(logMessage);

      return;
    }

    if (status >= 400) {
      this.log.error(logMessage);
      return;
    }

    this.log.warn(logMessage);
  }
}
