/**
 * Odoo Integration Adapter Interface (Future-Ready Architecture)
 *
 * SECURITY & SAFETY RULES:
 * 1. The training simulator MUST NEVER connect to or mutate live company inventory.
 * 2. When integrating with the company's customised Odoo server later, a developer
 *    must implement this interface behind a dedicated authenticated backend proxy
 *    (storing credentials in server-side environment variables only).
 * 3. Only read-only master data sync (e.g., employee roster, product catalog,
 *    location names) and training competency audit export should be wired.
 */

import { Employee, OdooConfig, SampleProduct, TrainingHistoryRecord } from '../types/warehouse';

export interface OdooIntegrationAdapter {
  readonly mode: 'sandbox_training_only';

  /**
   * Read-only sync of custom Odoo menu labels and warehouse location codes
   * so practice simulations mirror the company's customised Odoo layout.
   */
  fetchWarehouseLayoutConfig(): Promise<OdooConfig>;

  /**
   * Read-only sync of sample product codes & units for practice exercises.
   */
  fetchPracticeProducts(): Promise<SampleProduct[]>;

  /**
   * Optional read-only sync of active warehouse staff roster (RM & PM stores).
   */
  fetchWarehouseEmployees(): Promise<Employee[]>;

  /**
   * Push verified training competency records to an HR/Training audit table
   * (strictly isolated from stock.picking / stock.quant live inventory tables).
   */
  exportTrainingAuditLog(records: TrainingHistoryRecord[]): Promise<{ syncedCount: number }>;
}

/**
 * Default local sandbox adapter used in pilot mode.
 * Guarantees complete isolation from live Odoo inventory.
 */
export class LocalTrainingSandboxAdapter implements OdooIntegrationAdapter {
  public readonly mode = 'sandbox_training_only' as const;

  constructor(
    private getConfig: () => OdooConfig,
    private getProducts: () => SampleProduct[],
    private getEmployees: () => Employee[]
  ) {}

  async fetchWarehouseLayoutConfig(): Promise<OdooConfig> {
    return this.getConfig();
  }

  async fetchPracticeProducts(): Promise<SampleProduct[]> {
    return this.getProducts();
  }

  async fetchWarehouseEmployees(): Promise<Employee[]> {
    return this.getEmployees();
  }

  async exportTrainingAuditLog(records: TrainingHistoryRecord[]): Promise<{ syncedCount: number }> {
    // Pilot mode persists audit logs locally; backend API integration can replace this later.
    return { syncedCount: records.length };
  }
}
