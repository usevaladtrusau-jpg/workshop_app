import ExtensionAPI from "sap/fe/templates/ListReport/ExtensionAPI";
import MessageToast from "sap/m/MessageToast";
import Context from "sap/ui/model/odata/v4/Context";

/**
 * Generated event handler.
 *
 * @param this reference to the 'this' that the event handler is bound to.
 * @param context the context of the page on which the event was fired. `undefined` for list report page.
 * @param selectedContexts the selected contexts of the table rows.
 */

export async function handleDeleteSeats(
  this: ExtensionAPI,
  context: Context | undefined,
  selectedContexts: Context[],
): Promise<void> {
  await Promise.all(selectedContexts.map((oCtx) => oCtx.delete()));
  MessageToast.show(`Deleted ${selectedContexts.length} seat(s).`);
}
